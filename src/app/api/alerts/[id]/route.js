import { NextResponse } from 'next/server';
import { requireAuth } from '@/lib/auth/session';
import { deleteAlert, updateAlert } from '@/lib/db/queries';
import { decodeJwt } from 'jose';
import { logger } from '@/lib/logger';

const userId = (token) => decodeJwt(token).sub;

export async function DELETE(req, { params }) {
  const tag = 'api.alerts[].DELETE';
  try {
    const token = await requireAuth();
    const { id } = await params;
    await deleteAlert(parseInt(id), userId(token));
    logger.info(tag, `Deleted alert ${id}`);
    return NextResponse.json({ ok: true });
  } catch (e) {
    const msg = e instanceof Error ? e.message : 'error';
    logger.error(tag, msg);
    return NextResponse.json({ error: 'Failed' }, { status: 500 });
  }
}

export async function PATCH(req, { params }) {
  const tag = 'api.alerts[].PATCH';
  try {
    await requireAuth();
    const { id } = await params;
    await updateAlert(parseInt(id), await req.json());
    logger.info(tag, `Updated alert ${id}`);
    return NextResponse.json({ ok: true });
  } catch (e) {
    const msg = e instanceof Error ? e.message : 'error';
    logger.error(tag, msg);
    return NextResponse.json({ error: 'Failed' }, { status: 500 });
  }
}
