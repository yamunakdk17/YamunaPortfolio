import { handle, json } from '@/lib/http';
import { listProjects } from '@/features/projects/server/repository';

export const dynamic = 'force-dynamic';

export const GET = handle(async () => json(await listProjects({ publishedOnly: true })));
