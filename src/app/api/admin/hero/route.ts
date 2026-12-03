import { revalidatePath } from 'next/cache';
import { handle, HttpError, json, readJson } from '@/lib/http';
import { assertAdmin } from '@/features/auth/server/session';
import { heroProfileSchema } from '@/features/portfolio/schemas';
import {
  readHeroProfile,
  saveHeroProfile,
} from '@/features/portfolio/server/repository';

export const GET = handle(async () => {
  await assertAdmin();
  return json(await readHeroProfile());
});

export const PUT = handle(async (request) => {
  await assertAdmin();
  const parsed = heroProfileSchema.safeParse(await readJson(request));
  if (!parsed.success) {
    throw new HttpError(400, parsed.error.issues[0].message);
  }

  const saved = await saveHeroProfile(parsed.data);
  revalidatePath('/', 'layout');
  return json(saved);
});
