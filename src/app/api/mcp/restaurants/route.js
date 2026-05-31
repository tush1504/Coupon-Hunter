import { NextResponse } from 'next/server';
import { requireAuth } from '@/lib/auth/session';
import { food } from '@/lib/mcp/food';
import { withCache } from '@/lib/redis';
import { logger } from '@/lib/logger';

export async function GET(req) {
  const tag = 'api.mcp.restaurants';
  try {
    const token = await requireAuth();
    const { searchParams } = new URL(req.url);
    const addressId = searchParams.get('addressId');
    const minRating = parseFloat(searchParams.get('minRating') ?? '3.8');
    logger.info(tag, { addressId, minRating });

    const all = await withCache(
      `restaurants:${addressId}`,
      300,
      () => food.searchRestaurants(token, addressId)
    );

    const filtered = all
      .filter((r) => r.availabilityStatus === 'OPEN' && r.rating >= minRating)
      .slice(0, 25);

    logger.info(tag, `OK — ${filtered.length}/${all.length} restaurants`);
    return NextResponse.json(filtered);
  } catch (e) {
    const msg = e instanceof Error ? e.message : 'error';
    logger.error(tag, msg);
    return NextResponse.json(
      { error: msg },
      { status: msg === 'UNAUTHENTICATED' ? 401 : 500 }
    );
  }
}