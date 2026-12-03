import { handle, HttpError, json, readJson } from '@/lib/http';
import { loginSchema } from '@/features/auth/schemas';
import { isAdminConfigured, startAdminSession, verifyAdminCredentials } from '@/features/auth/server/session';
import { consumeRateLimit } from '@/lib/rate-limit';

export const POST = handle(async (request) => {
  const ip = request.headers.get('x-real-ip') || request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
  const rate = consumeRateLimit(`login:${ip}`, 10, 15 * 60 * 1000);
  if (!rate.allowed) throw new HttpError(429, `Too many sign-in attempts. Try again in ${rate.retryAfterSeconds} seconds.`);

  const parsed = loginSchema.safeParse(await readJson(request));
  if (!parsed.success) throw new HttpError(400, 'Email and password are required.');
  if (!isAdminConfigured()) {
    throw new HttpError(503, 'Admin authentication is not configured. Set MySQL credentials and a 32-character AUTH_SECRET; ADMIN_EMAIL and ADMIN_PASSWORD are needed to create the first admin account.');
  }
  if (!(await verifyAdminCredentials(parsed.data.email, parsed.data.password))) {
    throw new HttpError(401, 'Invalid credentials.');
  }
  await startAdminSession();
  return json({ ok: true });
});
