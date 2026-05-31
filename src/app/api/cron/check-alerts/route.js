import { NextResponse } from 'next/server';
import { getAllActiveAlerts } from '@/lib/db/queries';
import { scheduleAlertCheck } from '@/lib/queue';
import { logger } from '@/lib/logger';

export const dynamic = 'force-dynamic';

export async function GET(req) {
  const tag = 'api.cron.check-alerts';
  if (req.headers.get('Authorization') !== `Bearer ${process.env.CRON_SECRET}`) {
    logger.warn(tag, 'Unauthorized cron attempt');
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const active = await getAllActiveAlerts();
  await Promise.all(active.map(a => scheduleAlertCheck(a.id)));
  logger.info(tag, `Queued ${active.length} alert checks`);
  return NextResponse.json({ queued: active.length });
}
