import { NextResponse } from 'next/server';
import { requireAuth } from '@/lib/auth/session';
import { food } from '@/lib/mcp/food';
import { logger } from '@/lib/logger';

export async function POST(req) {
  const tag = 'api.mcp.exact-price';
  const token = await requireAuth().catch(() => null);
  if (!token) {
    logger.error(tag, 'UNAUTHENTICATED');
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { restaurantId, itemId, couponCode } = await req.json();
  logger.info(tag, { restaurantId, itemId, couponCode });

  let existingCart = null;
  try { existingCart = await food.getCart(token); } catch { }

  try {
    await food.updateCart(token, restaurantId, itemId, 1);
    if (couponCode) await food.applyCoupon(token, couponCode);
    const cart = await food.getCart(token);
    logger.info(tag, 'OK');
    return NextResponse.json(cart);
  } finally {
    await food.flushCart(token).catch(() => {});
    if (existingCart?.items?.length) {
      for (const item of existingCart.items) {
        await food.updateCart(token, existingCart.restaurantId, item.itemId, item.quantity)
          .catch(() => {});
      }
    }
  }
}
