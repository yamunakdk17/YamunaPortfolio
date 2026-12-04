import { handle, json, readJson } from '@/lib/http';
import { assertAdmin } from '@/features/auth/server/session';
import { savePdfUpload } from '@/lib/uploads';

export const POST = handle(async (request) => {
  await assertAdmin();
  const body = (await readJson(request)) as { data?: unknown };
  return json({ url: await savePdfUpload(String(body?.data || '')) }, 201);
});
