import { revalidatePath } from 'next/cache';
import { handle, json, readJson } from '@/lib/http';
import { assertAdmin } from '@/features/auth/server/session';
import { readCvUrl, saveCvUrl } from '@/features/portfolio/server/repository';
import { removeUploadIfUnused, savePdfUpload } from '@/lib/uploads';

export const GET = handle(async () => {
  await assertAdmin();
  return json({ url: await readCvUrl() });
});

export const POST = handle(async (request) => {
  await assertAdmin();
  const body = (await readJson(request)) as { data?: unknown };
  const previousUrl = await readCvUrl();
  const url = await savePdfUpload(String(body?.data || ''));
  await saveCvUrl(url);
  if (previousUrl && previousUrl !== url) await removeUploadIfUnused(previousUrl);
  revalidatePath('/', 'layout');
  return json({ ok: true, url }, 201);
});

export const DELETE = handle(async () => {
  await assertAdmin();
  const previousUrl = await readCvUrl();
  await saveCvUrl('');
  if (previousUrl) await removeUploadIfUnused(previousUrl);
  revalidatePath('/', 'layout');
  return json({ ok: true });
});
