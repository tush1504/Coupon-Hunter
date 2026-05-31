import { NextResponse } from 'next/server';
import { buildShareLink } from '@/lib/utils/share';
import { logger } from '@/lib/logger';

export async function POST(req) {
  const tag = 'api.shares.POST';
  try {
    const body = await req.json();
    const url  = await buildShareLink(body);
    logger.info(tag, `Created share link`);
    return NextResponse.json({ url });
  } catch (e) {
    const msg = e instanceof Error ? e.message : 'error';
    logger.error(tag, msg);
    return NextResponse.json({ error: 'Failed' }, { status: 500 });
  }
}
