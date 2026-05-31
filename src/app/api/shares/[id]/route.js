import { NextResponse } from 'next/server';
import { getSharedDeal } from '@/lib/db/queries';
import { logger } from '@/lib/logger';

export async function GET(req, { params }) {
  const tag = 'api.shares[].GET';
  const { id } = await params;
  const deal = await getSharedDeal(id);
  if (!deal) {
    logger.warn(tag, `Deal ${id} not found or expired`);
    return NextResponse.json({ error: 'expired' }, { status: 404 });
  }
  logger.info(tag, `OK — deal ${id}`);
  return NextResponse.json(deal);
}
