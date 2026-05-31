import { NextResponse } from 'next/server';
import { requireAuth } from '@/lib/auth/session';
import { getAlertsByUserId, createAlert } from '@/lib/db/queries';
import { decodeJwt } from 'jose';
import { logger } from '@/lib/logger';

const userId = (token) => decodeJwt(token).sub;

const tokenExpiry = (token) => {
  const exp = decodeJwt(token).exp;
  return exp ? new Date(exp * 1000) : undefined;
};

export async function GET() {
  const tag = 'api.alerts.GET';
  try {
    const token = await requireAuth();
    const data = await getAlertsByUserId(userId(token));
    logger.info(tag, `OK — ${data.length} alerts`);
    return NextResponse.json(data);
  } catch (e) {
    const msg = e instanceof Error ? e.message : 'error';
    logger.error(tag, msg);
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
}

export async function POST(req) {
  const tag = 'api.alerts.POST';
  try {
    const token = await requireAuth();
    const body  = await req.json();
    logger.info(tag, { alertType: body.alertType, channel: body.channel });
    const alert = await createAlert({
      userId:         userId(token),
      accessToken:    token,
      tokenExpiresAt: tokenExpiry(token),
      addressId:      body.addressId,
      alertType:      body.alertType,
      condition:      body.condition,
      channel:        body.channel,
      channelTarget:  body.channelTarget,
    });
    logger.info(tag, `Created alert ${alert.id}`);
    return NextResponse.json(alert, { status: 201 });
  } catch (e) {
    const msg = e instanceof Error ? e.message : 'error';
    logger.error(tag, msg);
    return NextResponse.json({ error: 'Failed' }, { status: 500 });
  }
}
