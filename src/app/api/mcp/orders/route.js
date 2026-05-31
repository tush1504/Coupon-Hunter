import { NextResponse } from 'next/server';
import { requireAuth } from '@/lib/auth/session';
import { food } from '@/lib/mcp/food';
import { logger } from '@/lib/logger';

export async function GET() {
  const tag = 'api.mcp.orders';
  try {
    const token = await requireAuth();
    const orders = await food.getOrders(token);

    const pastDishes = orders
      .slice(0, 10)
      .flatMap((o) =>
        o.items.map((i) => ({
          name: i.name,
          price: i.price,
          restaurantName: o.restaurantName,
        }))
      );

    logger.info(tag, `OK — ${pastDishes.length} past dishes`);
    return NextResponse.json(pastDishes);
  } catch (e) {
    const msg = e instanceof Error ? e.message : 'error';
    logger.error(tag, msg);
    return NextResponse.json(
      { error: msg },
      { status: msg === 'UNAUTHENTICATED' ? 401 : 500 }
    );
  }
}