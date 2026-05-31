import { NextResponse } from 'next/server';
import { requireAuth } from '@/lib/auth/session';
import { food } from '@/lib/mcp/food';
import { withCache } from '@/lib/redis';
import { pickBestCoupon } from '@/lib/utils/price';
import { logger } from '@/lib/logger';

export async function GET(req) {
  const tag = 'api.mcp.coupons';
  try {
    const token = await requireAuth();
    const { searchParams } = new URL(req.url);
    const restaurantId = searchParams.get('restaurantId');
    const addressId    = searchParams.get('addressId');
    logger.info(tag, { restaurantId, addressId });

    const coupons = await withCache(`coupons:${restaurantId}:${addressId}`, 300,
      () => food.getCoupons(token, restaurantId, addressId));

    const best = pickBestCoupon(coupons);
    logger.info(tag, `OK — ${coupons.length} coupons, best=${best?.code}`);
    return NextResponse.json({ all: coupons, best });
  } catch (e) {
    const msg = e instanceof Error ? e.message : 'error';
    logger.error(tag, msg);
    return NextResponse.json({ error: msg }, { status: msg === 'UNAUTHENTICATED' ? 401 : 500 });
  }
}
