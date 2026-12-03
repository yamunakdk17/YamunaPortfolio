import { randomBytes, scryptSync, timingSafeEqual } from 'node:crypto';
import { cookies } from 'next/headers';
import { SignJWT, jwtVerify } from 'jose';
import { getDb, type Row } from '@/lib/db/mysql';
import { authSecret, isMysqlConfigured } from '@/lib/env';
import { HttpError } from '@/lib/http';

export const SESSION_COOKIE = 'admin_session';
const SESSION_TTL_SECONDS = 12 * 60 * 60;

function same(a: string, b: string): boolean {
  const left = Buffer.from(a);
  const right = Buffer.from(b);
  return left.length === right.length && timingSafeEqual(left, right);
}

function hashPassword(password: string): string {
  const salt = randomBytes(16);
  const hash = scryptSync(password, salt, 64);
  return `scrypt$${salt.toString('hex')}$${hash.toString('hex')}`;
}

function matchesPassword(password: string, stored: string): boolean {
  const [algorithm, saltHex, expectedHex] = stored.split('$');
  if (algorithm !== 'scrypt' || !saltHex || !expectedHex) return false;
  try {
    const actual = scryptSync(password, Buffer.from(saltHex, 'hex'), 64);
    return same(actual.toString('hex'), expectedHex);
  } catch {
    return false;
  }
}

export async function verifyAdminCredentials(email: string, password: string): Promise<boolean> {
  const expectedEmail = process.env.ADMIN_EMAIL || '';
  const expectedPassword = process.env.ADMIN_PASSWORD || '';
  if (!email.trim() || !password) return false;

  const db = await getDb();
  if (db.kind !== 'mysql') return false;

  const normalizedEmail = email.trim().toLowerCase();
  const [rows] = await db.pool.query<Row[]>('SELECT id, name, email, password_hash, role FROM users WHERE email = ? LIMIT 1', [normalizedEmail]);
  if (rows.length) {
    const user = rows[0];
    if (String(user.role) !== 'admin') return false;
    const stored = String(user.password_hash || '');
    if (matchesPassword(password, stored)) return true;

    // Upgrade the legacy environment-only credential once when it still matches.
    if (
      !stored.startsWith('scrypt$')
      && expectedEmail
      && expectedPassword
      && same(normalizedEmail, expectedEmail.trim().toLowerCase())
      && same(password, expectedPassword)
    ) {
      await db.pool.query('UPDATE users SET password_hash = ? WHERE id = ?', [hashPassword(password), user.id]);
      return true;
    }
    return false;
  }

  const bootstrapMatches = Boolean(
    expectedEmail
    && expectedPassword
    && same(normalizedEmail, expectedEmail.trim().toLowerCase())
    && same(password, expectedPassword),
  );
  if (!bootstrapMatches) return false;

  const [[count]] = await db.pool.query<Row[]>('SELECT COUNT(*) AS count FROM users WHERE role = ?', ['admin']);
  if (Number(count.count) !== 0) return false;

  await db.pool.query(
    'INSERT INTO users (name, email, password_hash, role) VALUES (?, ?, ?, ?)',
    [normalizedEmail.split('@')[0] || 'Portfolio admin', normalizedEmail, hashPassword(password), 'admin'],
  );
  return true;
}

export const isAdminConfigured = () =>
  Boolean(isMysqlConfigured() && (process.env.AUTH_SECRET || '').length >= 32);

export async function startAdminSession(): Promise<void> {
  const token = await new SignJWT({ role: 'admin' })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime(`${SESSION_TTL_SECONDS}s`)
    .sign(authSecret());
  (await cookies()).set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: SESSION_TTL_SECONDS,
  });
}

export async function endAdminSession(): Promise<void> {
  (await cookies()).delete(SESSION_COOKIE);
}

export async function isAdminSignedIn(): Promise<boolean> {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!token) return false;
  try {
    const { payload } = await jwtVerify(token, authSecret());
    return payload.role === 'admin';
  } catch {
    return false;
  }
}

/** Throws 401 unless the request carries a valid admin session cookie. */
export async function assertAdmin(): Promise<void> {
  if (!(await isAdminSignedIn())) throw new HttpError(401, 'Please sign in again.');
}
