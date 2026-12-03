import { JWTPayload, jwtVerify, SignJWT } from 'jose';
import { randomUUID, createHash } from 'node:crypto';

interface CreateJWTPayload extends JWTPayload {
  userId: number,
  tokenUse: 'access' | 'refresh'
}

interface AccessTokenResult {
  accessToken: string
};

interface RefreshTokenResult {
  refreshToken: string,
  refreshTokenHash: string
}

export async function createJWT(payload: { userId: number, tokenUse: 'access' }): Promise<AccessTokenResult>;
export async function createJWT(payload: { userId: number, tokenUse: 'refresh' }): Promise<RefreshTokenResult>;

export async function createJWT(payload: CreateJWTPayload): Promise<AccessTokenResult | RefreshTokenResult> {
  const config = useRuntimeConfig();
  const secret = new TextEncoder().encode(config.jwtSecret);

  let result;

  const expirationTime = payload.tokenUse === 'access' ? '15m' : '7d';

  const jwt = await new SignJWT({ tokenUse: payload.tokenUse })
    .setProtectedHeader({ alg: 'HS256' })
    .setSubject(String(payload.userId))
    .setIssuer('issue-tracker')
    .setAudience('issue-tracker')
    .setIssuedAt()
    .setExpirationTime(expirationTime)
    .setJti(randomUUID())
    .sign(secret);

  if(payload.tokenUse === 'refresh') {
    result = {
      refreshToken: jwt,
      refreshTokenHash: createHash('sha256').update(jwt).digest('hex')
    }
  
  } else result = { accessToken: jwt }

  return result;
}

export async function verifyJWT(token: string): Promise<JWTPayload | null> {
  const config = useRuntimeConfig();
  const secret = new TextEncoder().encode(config.jwtSecret);

  try {
    const { payload } = await jwtVerify(
      token,
      secret,
      {
        audience: 'issue-tracker',
        issuer: 'issue-tracker'
      }
    );

    return payload;

  } catch (error) {
    return null;
  }
}