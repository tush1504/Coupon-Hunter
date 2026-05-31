import { NextResponse } from 'next/server';
import { requireAuth } from '@/lib/auth/session';
import { food } from '@/lib/mcp/food';
import { logger } from '@/lib/logger';

export async function POST() {
  const tag = 'api.mcp.cart.flush';
  try {
    const token = await requireAuth();
    await food.flushCart(token);
    logger.info(tag, 'OK');
    return NextResponse.json({ ok: true });
  } catch (e) {
    const msg = e instanceof Error ? e.message : 'error';
    logger.error(tag, msg);
    return NextResponse.json({ error: 'Failed to flush cart' }, { status: 500 });
  }
}
