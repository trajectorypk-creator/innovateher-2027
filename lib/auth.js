import { SignJWT, jwtVerify } from 'jose';

const SECRET = new TextEncoder().encode(
  process.env.JWT_SECRET || 'dev-only-insecure-secret-change-me'
);

export const COOKIE_NAME = 'iher_admin';
export const COOKIE_MAX_AGE = 60 * 60 * 12; // 12 hours

export async function signAdminToken(payload) {
  return new SignJWT(payload)
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('12h')
    .sign(SECRET);
}

export async function verifyAdminToken(token) {
  try {
    const { payload } = await jwtVerify(token, SECRET);
    return payload;
  } catch {
    return null;
  }
}

/** Read + verify the admin session from a Next.js request. */
export async function getAdmin(req) {
  const token = req.cookies?.get?.(COOKIE_NAME)?.value;
  if (!token) return null;
  return verifyAdminToken(token);
}
