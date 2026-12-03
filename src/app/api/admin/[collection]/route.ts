import { revalidatePath } from 'next/cache';
import { handle, HttpError, json, readJson } from '@/lib/http';
import { assertAdmin } from '@/features/auth/server/session';
import { aboutSchema, collectionSchemas, stackSchema } from '@/features/portfolio/schemas';
import { readAbout, readCollection, replaceCollection, saveAbout } from '@/features/portfolio/server/repository';
import type { CollectionName } from '@/features/portfolio/types';

type Context = { params: Promise<{ collection: string }> };
const isCollection = (name: string): name is CollectionName =>
  Object.prototype.hasOwnProperty.call(collectionSchemas, name);

export const GET = handle<Context>(async (_request, { params }) => {
  await assertAdmin();
  const name = (await params).collection;
  if (name === 'about') return json(await readAbout());
  if (!isCollection(name)) throw new HttpError(404, 'Route not found.');
  return json(await readCollection(name));
});

export const PUT = handle<Context>(async (request, { params }) => {
  await assertAdmin();
  const name = (await params).collection;
  const body = await readJson(request);

  if (name === 'about') {
    const parsed = aboutSchema.safeParse(body);
    if (!parsed.success) throw new HttpError(400, parsed.error.issues[0].message);
    const saved = await saveAbout(parsed.data);
    revalidatePath('/', 'layout');
    return json(saved);
  }
  if (!isCollection(name)) throw new HttpError(404, 'Route not found');

  const schema = name === 'stack' ? stackSchema : collectionSchemas[name];
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    throw new HttpError(
      400,
      name === 'stack'
        ? 'Each stack group needs a name, valid side, and unique tool items.'
        : parsed.error.issues[0].message,
    );
  }
  const saved = await replaceCollection(name, parsed.data as never);
  revalidatePath('/', 'layout');
  return json(saved);
});
