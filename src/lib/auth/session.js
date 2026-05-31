import { getIronSession } from 'iron-session';
import { cookies } from 'next/headers';
import { logger } from '@/lib/logger';

const sessionOptions = {
  password: process.env.SESSION_SECRET,
  cookieName: 'swiggy_coupon_hunt_session',
  cookieOptions: {
    secure: process.env.NODE_ENV === 'production',
    httpOnly: true,
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 5,
  },
};

export async function getSession() {
  const cookieStore = await cookies();
  const session = getIronSession(cookieStore, sessionOptions);
  logger.debug('session', 'getSession');
  return session;
}

export async function requireAuth() {
  const session = await getSession();
  if (!session.accessToken) {
    logger.warn('session', 'requireAuth — no accessToken');
    throw new Error('UNAUTHENTICATED');
  }
  if (session.tokenExpiresAt && Date.now() > session.tokenExpiresAt) {
    logger.warn('session', 'requireAuth — token expired');
    throw new Error('TOKEN_EXPIRED');
  }
  return session.accessToken;
}

export async function getAuthOptional() {
  try { return await requireAuth(); }
  catch { return null; }
}
