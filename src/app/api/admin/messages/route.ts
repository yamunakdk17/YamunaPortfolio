import { handle, json } from '@/lib/http';
import { assertAdmin } from '@/features/auth/server/session';
import { listMessages } from '@/features/contact/server/repository';

export const GET = handle(async () => {
  await assertAdmin();
  return json(await listMessages());
});
