import { NextResponse } from 'next/server';
import { requireAuth } from '@/lib/auth/session';
import { food } from '@/lib/mcp/food';
import { logger } from '@/lib/logger';

export async function GET(req) {
  const tag = 'api.mcp.search';
  try {
    const token = await requireAuth();
    const { searchParams } = new URL(req.url);
    const query     = searchParams.get('query');
    const addressId = searchParams.get('addressId');
    const vegOnly   = searchParams.get('vegFilter') === '1';
    logger.info(tag, { query, addressId, vegOnly });
    const data = await food.searchMenu(token, query, addressId, vegOnly);
    logger.info(tag, 'OK');
    return NextResponse.json(data);
  } catch (e) {
    const msg = e instanceof Error ? e.message : 'error';
    logger.error(tag, msg);
    return NextResponse.json({ error: msg }, { status: msg === 'UNAUTHENTICATED' ? 401 : 500 });
  }
}
