import { handle, json } from '@/lib/http';
import { endAdminSession } from '@/features/auth/server/session';

export const POST = handle(async () => {
  await endAdminSession();
  return json({ ok: true });
});
