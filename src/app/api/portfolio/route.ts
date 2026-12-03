import { handle, json } from '@/lib/http';
import { getPortfolioContent } from '@/features/portfolio/server/service';
import { listProjects } from '@/features/projects/server/repository';

export const dynamic = 'force-dynamic';

export const GET = handle(async () => {
  const [content, projects] = await Promise.all([getPortfolioContent(), listProjects({ publishedOnly: true })]);
  return json({ ...content, projects });
});
