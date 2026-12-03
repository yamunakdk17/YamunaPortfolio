import { revalidatePath } from 'next/cache';
import { handle, HttpError, json, readJson } from '@/lib/http';
import { assertAdmin } from '@/features/auth/server/session';
import { projectSchema } from '@/features/projects/schemas';
import { deleteProject, updateProject } from '@/features/projects/server/repository';

type Context = { params: Promise<{ id: string }> };

export const PUT = handle<Context>(async (request, { params }) => {
  await assertAdmin();
  const parsed = projectSchema.safeParse(await readJson(request));
  if (!parsed.success) throw new HttpError(400, parsed.error.issues[0].message);
  const project = await updateProject((await params).id, parsed.data);
  revalidatePath('/', 'layout');
  return json(project);
});

export const DELETE = handle<Context>(async (_request, { params }) => {
  await assertAdmin();
  await deleteProject((await params).id);
  revalidatePath('/', 'layout');
  return json({ ok: true });
});
