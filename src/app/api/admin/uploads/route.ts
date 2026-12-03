import { handle, json, readJson } from '@/lib/http';
import { assertAdmin } from '@/features/auth/server/session';
import { saveImageUpload } from '@/lib/uploads';

export const POST = handle(async (request) => {
  await assertAdmin();
  const body = (await readJson(request)) as { data?: unknown };
  return json({ url: await saveImageUpload(String(body?.data || '')) }, 201);
});
