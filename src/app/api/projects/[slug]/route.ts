import { handle, HttpError, json } from '@/lib/http';
import { getPublishedProjectBySlug } from '@/features/projects/server/repository';

export const dynamic = 'force-dynamic';

export const GET = handle<{ params: Promise<{ slug: string }> }>(async (_request, { params }) => {
  const project = await getPublishedProjectBySlug((await params).slug);
  if (!project) throw new HttpError(404, 'Project not found.');
  return json(project);
});
