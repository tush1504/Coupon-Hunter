import { Worker } from 'bullmq';
import { Redis } from 'ioredis';
import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import { eq } from 'drizzle-orm';
import { alerts } from '../src/lib/db/schema.js';
import { food } from '../src/lib/mcp/food.js';
import { pickBestCoupon, calcEffectivePrice } from '../src/lib/utils/price.js';
import { sendEmailAlert } from '../src/lib/notifications/email.js';
import { sendTelegramAlert } from '../src/lib/notifications/telegram.js';
import { logger } from '../src/lib/logger.js';

const db = drizzle(postgres(process.env.DATABASE_URL), { schema: { alerts } });
const connection = new Redis(process.env.REDIS_URL, { maxRetriesPerRequest: null });

const worker = new Worker('deal-alerts', async (job) => {
  const { alertId } = job.data;
  const tag = `worker.alert.${alertId}`;
  const [alert] = await db.select().from(alerts).where(eq(alerts.id, alertId));
  if (!alert || !alert.isActive) {
    logger.warn(tag, 'Alert not found or inactive, skipping');
    return;
  }

  if (alert.tokenExpiresAt && new Date() > alert.tokenExpiresAt) {
    logger.warn(tag, 'Token expired, deactivating alert');
    await db.update(alerts).set({ isActive: false }).where(eq(alerts.id, alertId));
    return;
  }

  logger.info(tag, `Checking alert type=${alert.alertType} addressId=${alert.addressId}`);
  const restaurants = await food.searchRestaurants(alert.accessToken, alert.addressId);
  const condition = alert.condition;

  for (const restaurant of restaurants.slice(0, 15)) {
    const [menuResult, couponsResult] = await Promise.allSettled([
      food.getMenu(alert.accessToken, restaurant.id, alert.addressId),
      food.getCoupons(alert.accessToken, restaurant.id, alert.addressId),
    ]);
    if (menuResult.status === 'rejected' || couponsResult.status === 'rejected') {
      logger.warn(tag, `Skipping restaurant ${restaurant.id} — menu/coupon fetch failed`);
      continue;
    }

    const cheapest   = [...menuResult.value.items].sort((a, b) => a.price - b.price)[0];
    const bestCoupon = pickBestCoupon(couponsResult.value);
    const effective  = calcEffectivePrice(cheapest.price, bestCoupon?.discount ?? 0);
    const discPct    = bestCoupon ? (bestCoupon.discount / cheapest.price) * 100 : 0;

    const matches =
      (alert.alertType === 'budget'     && condition.maxBudget    && effective  <= condition.maxBudget) ||
      (alert.alertType === 'threshold'  && condition.discountPct  && discPct    >= condition.discountPct) ||
      (alert.alertType === 'restaurant' && condition.restaurantId === restaurant.id);

    if (!matches) {
      logger.debug(tag, `No match at ${restaurant.name} — ₹${effective} / ${discPct.toFixed(1)}%`);
      continue;
    }

    logger.info(tag, `Match at ${restaurant.name} — ₹${effective} / ${bestCoupon?.code}`);

    const payload = {
      restaurantName: restaurant.name,
      dishName:       cheapest.name,
      effectivePrice: effective,
      couponCode:     bestCoupon?.code ?? null,
      discount:       bestCoupon?.discount ?? 0,
    };

    if (alert.channel === 'email')
      await sendEmailAlert(alert.channelTarget, payload);
    else if (alert.channel === 'telegram')
      await sendTelegramAlert(alert.channelTarget, payload);

    await db.update(alerts).set({ lastFiredAt: new Date() }).where(eq(alerts.id, alertId));
    break;
  }
}, { connection });

worker.on('failed', (job, err) => logger.error(`worker.alert.${job?.id}`, 'Job failed', err.message));
logger.info('worker.alert', 'Alert worker running...');
