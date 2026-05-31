import { NextResponse } from 'next/server';
import { requireAuth } from '@/lib/auth/session';
import { food } from '@/lib/mcp/food';
import { withCache } from '@/lib/redis';
import { logger } from '@/lib/logger';

const COMBO_KW = ['combo', 'value meal', 'thali', 'full meal', 'family pack'];

export async function GET(req) {
  const tag = 'api.mcp.menu';
  try {
    const token = await requireAuth();
    const { searchParams } = new URL(req.url);
    const restaurantId = searchParams.get('restaurantId');
    const addressId    = searchParams.get('addressId');
    logger.info(tag, { restaurantId, addressId });

    const menu = await withCache(`menu:${restaurantId}:${addressId}`, 600,
      () => food.getMenu(token, restaurantId, addressId));

    const comboItem    = menu.items.find(i =>
      COMBO_KW.some(kw => i.category.toLowerCase().includes(kw)));
    const cheapestItem = [...menu.items].sort((a, b) => a.price - b.price)[0];
    const chosen       = comboItem ?? cheapestItem;

    logger.info(tag, `OK — ${menu.items.length} items, chosen="${chosen.name}"`);
    return NextResponse.json({ item: chosen, isCombo: !!comboItem, allItems: menu.items });
  } catch (e) {
    const msg = e instanceof Error ? e.message : 'error';
    logger.error(tag, msg);
    return NextResponse.json({ error: msg }, { status: msg === 'UNAUTHENTICATED' ? 401 : 500 });
  }
}
