import { mkdir, readFile, rename, writeFile } from 'node:fs/promises';
import { randomUUID } from 'node:crypto';
import { join } from 'node:path';
import type { StoredProject } from '@/features/projects/types';
import type { About, Achievement, HeroProfile, StackGroup, TimelineEntry } from '@/features/portfolio/types';
import type { ContactMessage } from '@/features/contact/types';

export interface JsonStore {
  projects: StoredProject[];
  about: About;
  stack: StackGroup[];
  experience: TimelineEntry[];
  education: TimelineEntry[];
  achievements: Achievement[];
  heroProfile?: HeroProfile;
  messages: ContactMessage[];
  siteSettings?: { cvUrl?: string };
}

const dataDir = join(process.cwd(), 'data');
const dbPath = join(dataDir, 'portfolio.json');
const seedPath = join(dataDir, 'portfolio.seed.json');

export async function readJsonStore(): Promise<JsonStore> {
  await mkdir(dataDir, { recursive: true });
  try {
    return JSON.parse(await readFile(dbPath, 'utf8')) as JsonStore;
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== 'ENOENT') throw error;
    const seeded = JSON.parse(await readFile(seedPath, 'utf8')) as JsonStore;
    await writeJsonStore(seeded);
    return seeded;
  }
}

export async function writeJsonStore(store: JsonStore) {
  const temporaryPath = `${dbPath}.${randomUUID()}.tmp`;
  await writeFile(temporaryPath, JSON.stringify(store, null, 2), 'utf8');
  await rename(temporaryPath, dbPath);
}
