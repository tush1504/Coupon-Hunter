import crypto from 'crypto';

export const generateCodeVerifier = () =>
  crypto.randomBytes(32).toString('base64url');

export const generateCodeChallenge = (v) =>
  crypto.createHash('sha256').update(v).digest('base64url');

export function buildAuthUrl(challenge, state) {
  const params = new URLSearchParams({
    response_type: 'code',
    client_id: process.env.SWIGGY_CLIENT_ID,
    redirect_uri: process.env.SWIGGY_REDIRECT_URI,
    scope: 'mcp:tools',
    code_challenge: challenge,
    code_challenge_method: 'S256',
    state,
  });
  return `${process.env.SWIGGY_MCP_BASE_URL}/auth/authorize?${params}`;
}

export async function exchangeCodeForToken(code, verifier) {
  const res = await fetch(`${process.env.SWIGGY_MCP_BASE_URL}/auth/token`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'authorization_code',
      code,
      redirect_uri: process.env.SWIGGY_REDIRECT_URI,
      client_id: process.env.SWIGGY_CLIENT_ID,
      client_secret: process.env.SWIGGY_CLIENT_SECRET,
      code_verifier: verifier,
    }),
  });
  if (!res.ok) throw new Error(`Token exchange failed: ${res.status}`);
  return res.json();
}
