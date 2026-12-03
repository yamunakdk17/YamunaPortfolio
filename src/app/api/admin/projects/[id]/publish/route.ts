import { revalidatePath } from 'next/cache';
import { handle, HttpError, json, readJson } from '@/lib/http';
import { assertAdmin } from '@/features/auth/server/session';
import { publishSchema } from '@/features/projects/schemas';
import { setProjectPublished } from '@/features/projects/server/repository';

export const PATCH = handle<{ params: Promise<{ id: string }> }>(async (request, { params }) => {
  await assertAdmin();
  const parsed = publishSchema.safeParse(await readJson(request));
  if (!parsed.success) throw new HttpError(400, 'Published status must be true or false.');
  const project = await setProjectPublished((await params).id, parsed.data.published);
  revalidatePath('/', 'layout');
  return json(project);
});
