import { NextResponse } from 'next/server';

import {
  generateCodeVerifier,
  generateCodeChallenge,
  buildAuthUrl,
} from '@/lib/auth/pkce';

import { getSession } from '@/lib/auth/session';
import { logger } from '@/lib/logger';
import crypto from 'crypto';

export async function GET() {
  const tag = 'api.auth.login';
  const session = await getSession();

  const verifier = generateCodeVerifier();

  session.codeVerifier = verifier;
  session.state = crypto.randomBytes(16).toString('hex');

  await session.save();

  const url = buildAuthUrl(generateCodeChallenge(verifier), session.state);
  logger.info(tag, `Redirecting to Swiggy auth`);
  return NextResponse.redirect(url);
}