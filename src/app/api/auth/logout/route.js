import { NextResponse } from 'next/server';
import { getSession } from '@/lib/auth/session';
import { logger } from '@/lib/logger';

export async function POST() {
  const tag = 'api.auth.logout';
  const session = await getSession();
  session.destroy();
  logger.info(tag, 'Session destroyed');
  return NextResponse.json({ ok: true });
}