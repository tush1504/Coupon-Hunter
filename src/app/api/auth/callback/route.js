import { NextResponse } from 'next/server';

import { exchangeCodeForToken } from '@/lib/auth/pkce';
import { getSession } from '@/lib/auth/session';
import { logger } from '@/lib/logger';

export async function GET(req) {
  const tag = 'api.auth.callback';
  const { searchParams } = new URL(req.url);

  const code = searchParams.get('code');
  const state = searchParams.get('state');

  const session = await getSession();

  if (!code || state !== session.state) {
    logger.warn(tag, 'State mismatch or missing code');
    return NextResponse.redirect(
      new URL('/?error=auth_failed', req.url)
    );
  }

  try {
    const { access_token, expires_in } =
      await exchangeCodeForToken(code, session.codeVerifier);

    session.accessToken = access_token;
    session.tokenExpiresAt = Date.now() + expires_in * 1000;
    session.codeVerifier = undefined;
    session.state = undefined;

    await session.save();

    logger.info(tag, 'Auth successful, redirecting to /dashboard');
    return NextResponse.redirect(new URL('/dashboard', req.url));
  } catch (e) {
    const msg = e instanceof Error ? e.message : 'error';
    logger.error(tag, msg);
    return NextResponse.redirect(
      new URL('/?error=token_failed', req.url)
    );
  }
}