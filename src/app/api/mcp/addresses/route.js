import { NextResponse } from 'next/server';
import { requireAuth } from '@/lib/auth/session';
import { food } from '@/lib/mcp/food';
import { logger } from '@/lib/logger';

export async function GET() {
  const tag = 'api.mcp.addresses';
  try {
    const token = await requireAuth();
    const data = await food.getAddresses(token);
    logger.info(tag, `OK — ${data.length} addresses`);
    return NextResponse.json(data);
  } catch (e) {
    const msg = e instanceof Error ? e.message : 'error';
    logger.error(tag, msg);
    return NextResponse.json(
      { error: msg },
      { status: msg === 'UNAUTHENTICATED' ? 401 : 500 }
    );
  }
}