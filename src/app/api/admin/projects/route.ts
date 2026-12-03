import { revalidatePath } from 'next/cache';
import { handle, HttpError, json, readJson } from '@/lib/http';
import { assertAdmin } from '@/features/auth/server/session';
import { projectSchema } from '@/features/projects/schemas';
import { createProject, listProjects } from '@/features/projects/server/repository';

export const GET = handle(async () => {
  await assertAdmin();
  return json(await listProjects());
});

export const POST = handle(async (request) => {
  await assertAdmin();
  const parsed = projectSchema.safeParse(await readJson(request));
  if (!parsed.success) throw new HttpError(400, parsed.error.issues[0].message);
  const project = await createProject(parsed.data);
  revalidatePath('/', 'layout');
  return json(project, 201);
});
