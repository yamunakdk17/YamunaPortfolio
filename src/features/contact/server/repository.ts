import { randomUUID } from 'node:crypto';
import { getDb, type Row } from '@/lib/db/mysql';
import { readJsonStore, writeJsonStore } from '@/lib/db/json-store';
import { HttpError } from '@/lib/http';
import type { ContactMessage } from '../types';
import type { ContactInput } from '../schemas';

export type NotificationStatus = NonNullable<ContactMessage['notification_status']>;

const fromRow = (row: Row): ContactMessage => ({
  id: row.id,
  name: row.name,
  email: row.email,
  subject: row.subject,
  message: row.message,
  is_read: !!row.is_read,
  createdAt: new Date(row.created_at).toISOString(),
  notification_status: (row.notification_status || 'not_configured') as NotificationStatus,
  notification_error: row.notification_error ? String(row.notification_error) : null,
  submission_id: row.submission_id ? String(row.submission_id) : null,
});

export async function listMessages(): Promise<ContactMessage[]> {
  const db = await getDb();
  if (db.kind === 'mysql') {
    const [rows] = await db.pool.query<Row[]>('SELECT * FROM contact_messages ORDER BY created_at DESC');
    return rows.map(fromRow);
  }
  return (await readJsonStore()).messages || [];
}

export async function addMessage(input: ContactInput): Promise<ContactMessage & { duplicate?: boolean }> {
  const { submissionId } = input;
  const fields = {
    name: input.name,
    email: input.email,
    subject: input.subject,
    message: input.message,
  };
  const submissionKey = submissionId || randomUUID();
  const db = await getDb();

  if (db.kind === 'mysql') {
    const [existing] = await db.pool.query<Row[]>(
      'SELECT * FROM contact_messages WHERE submission_id = ? LIMIT 1',
      [submissionKey],
    );
    if (existing.length) return { ...fromRow(existing[0]), duplicate: true };
  } else {
    const store = await readJsonStore();
    const existing = (store.messages || []).find((item) => item.submission_id === submissionKey);
    if (existing) return { ...existing, duplicate: true };
  }

  const message: ContactMessage = {
    id: randomUUID(),
    ...fields,
    is_read: false,
    createdAt: new Date().toISOString(),
    submission_id: submissionKey,
    notification_status: 'pending',
    notification_error: null,
  };
  if (db.kind === 'mysql') {
    try {
      await db.pool.query(
        `INSERT INTO contact_messages
         (id, name, email, subject, message, is_read, submission_id, created_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, CURRENT_TIMESTAMP)`,
        [message.id, message.name, message.email, message.subject, message.message, 0, submissionKey],
      );
    } catch (error) {
      if ((error as { code?: string }).code !== 'ER_DUP_ENTRY') throw error;
      const [duplicate] = await db.pool.query<Row[]>(
        'SELECT * FROM contact_messages WHERE submission_id = ? LIMIT 1',
        [submissionKey],
      );
      if (!duplicate.length) throw error;
      return { ...fromRow(duplicate[0]), duplicate: true };
    }
    const [rows] = await db.pool.query<Row[]>('SELECT * FROM contact_messages WHERE id = ? LIMIT 1', [message.id]);
    return fromRow(rows[0]);
  }
  const store = await readJsonStore();
  store.messages = [...(store.messages || []), message];
  await writeJsonStore(store);
  return message;
}

export async function setMessageNotificationStatus(
  id: string,
  status: NotificationStatus,
  errorMessage: string | null = null,
): Promise<void> {
  const db = await getDb();
  if (db.kind === 'mysql') {
    const [result] = await db.pool.query<import('mysql2').ResultSetHeader>(
      'UPDATE contact_messages SET notification_status = ?, notification_error = ? WHERE id = ?',
      [status, errorMessage?.slice(0, 500) || null, id],
    );
    if (!result.affectedRows) throw new HttpError(404, 'Message not found.');
    return;
  }
  const store = await readJsonStore();
  const message = (store.messages || []).find((item) => item.id === id);
  if (!message) throw new HttpError(404, 'Message not found.');
  message.notification_status = status;
  message.notification_error = errorMessage?.slice(0, 500) || null;
  await writeJsonStore(store);
}

export async function setMessageRead(id: string, isRead: boolean): Promise<void> {
  const db = await getDb();
  if (db.kind === 'mysql') {
    const [result] = await db.pool.query<import('mysql2').ResultSetHeader>(
      'UPDATE contact_messages SET is_read = ? WHERE id = ?',
      [isRead ? 1 : 0, id],
    );
    if (!result.affectedRows) {
      const [existing] = await db.pool.query<Row[]>('SELECT id FROM contact_messages WHERE id = ? LIMIT 1', [id]);
      if (!existing.length) throw new HttpError(404, 'Message not found.');
    }
    return;
  }
  const store = await readJsonStore();
  const message = (store.messages || []).find((item) => item.id === id);
  if (!message) throw new HttpError(404, 'Message not found.');
  message.is_read = isRead;
  await writeJsonStore(store);
}

export async function deleteMessage(id: string): Promise<void> {
  const db = await getDb();
  if (db.kind === 'mysql') {
    const [result] = await db.pool.query<import('mysql2').ResultSetHeader>(
      'DELETE FROM contact_messages WHERE id = ?',
      [id],
    );
    if (!result.affectedRows) throw new HttpError(404, 'Message not found.');
    return;
  }
  const store = await readJsonStore();
  const before = (store.messages || []).length;
  store.messages = (store.messages || []).filter((item) => item.id !== id);
  if (store.messages.length === before) throw new HttpError(404, 'Message not found.');
  await writeJsonStore(store);
}
