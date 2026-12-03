import { handle, HttpError, json, readJson } from '@/lib/http';
import { assertAdmin } from '@/features/auth/server/session';
import { messageReadSchema } from '@/features/contact/schemas';
import { deleteMessage, setMessageRead } from '@/features/contact/server/repository';

type Context = { params: Promise<{ id: string }> };

export const PUT = handle<Context>(async (request, { params }) => {
  await assertAdmin();
  const parsed = messageReadSchema.safeParse(await readJson(request));
  if (!parsed.success) throw new HttpError(400, 'Read status must be true or false.');
  await setMessageRead((await params).id, parsed.data.is_read);
  return json({ ok: true });
});

export const DELETE = handle<Context>(async (_request, { params }) => {
  await assertAdmin();
  await deleteMessage((await params).id);
  return json({ ok: true });
});
