'use client';

import { useRouter } from 'next/navigation';
import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { removeMessage, setMessageRead } from '../api';
import type { ContactMessage } from '../types';
import { formatPortfolioDate } from '@/lib/utils';

export default function AdminMessagesTable({ initial }: { initial: ContactMessage[] }) {
  const router = useRouter();
  const [messages, setMessages] = useState(initial);
  const [busyId, setBusyId] = useState('');
  const [error, setError] = useState('');
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState<'all' | 'read' | 'unread'>('all');
  const visibleMessages = useMemo(() => messages.filter((message) => {
    const matchesStatus = status === 'all' || (status === 'read' ? message.is_read : !message.is_read);
    const text = `${message.name} ${message.email} ${message.subject} ${message.message}`.toLowerCase();
    return matchesStatus && text.includes(query.trim().toLowerCase());
  }), [messages, query, status]);

  const run = async (id: string, action: () => Promise<unknown>, apply: (list: ContactMessage[]) => ContactMessage[]) => {
    setBusyId(id);
    setError('');
    try {
      await action();
      setMessages(apply);
      router.refresh();
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : 'Could not update the message.');
    } finally {
      setBusyId('');
    }
  };

  return (
    <section className="my-5 rounded-lg border border-border bg-card p-6 text-card-foreground max-sm:p-4">
      {error ? (
        <p className="text-sm text-destructive" role="alert">
          {error}
        </p>
      ) : null}
      <div className="mb-[18px] flex items-center gap-2.5 max-sm:items-stretch max-sm:flex-col">
        <label className="relative flex flex-1 items-center [&>svg]:absolute [&>svg]:left-3 [&>svg]:text-muted-foreground"><Search size={16} aria-hidden="true" /><Input className="pl-9" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search name, email, subject, or message" aria-label="Search messages" /></label>
        <select className="min-h-10 rounded-md border border-input bg-background px-3 py-2 text-foreground" aria-label="Filter messages by read status" value={status} onChange={(event) => setStatus(event.target.value as typeof status)}>
          <option value="all">All messages</option><option value="unread">Unread</option><option value="read">Read</option>
        </select>
      </div>
      {visibleMessages.length ? (
        visibleMessages.map((message) => (
          <article className="[overflow-wrap:anywhere] border-t border-border py-4" key={message.id}>
            <div className="flex flex-wrap items-center gap-2.5">
              <strong>{message.subject || 'Portfolio message'}</strong>
              <span className={`inline-flex rounded-full border border-border bg-muted px-2 py-0.5 text-xs ${message.is_read ? 'text-foreground' : 'text-muted-foreground'}`}>
                {message.is_read ? 'Read' : 'Unread'}
              </span>
              <span
                className={`inline-flex rounded-full border border-border bg-muted px-2 py-0.5 text-xs ${message.notification_status === 'sent' ? 'text-foreground' : 'text-muted-foreground'}`}
                title={message.notification_error || undefined}>
                Email: {message.notification_status === 'sent'
                  ? 'Sent'
                  : message.notification_status === 'failed'
                    ? 'Failed'
                    : message.notification_status === 'pending'
                      ? 'Pending'
                      : 'Not configured'}
              </span>
            </div>
            <p className="text-sm text-muted-foreground">
              {message.name} · <a href={`mailto:${message.email}`}>{message.email}</a>
            </p>
            <p className="text-sm">{message.message}</p>
            <small className="text-xs text-muted-foreground">{formatPortfolioDate(message.createdAt, true)}</small>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <button
                className="rounded-md border border-border px-3 py-1.5 text-sm hover:bg-muted disabled:opacity-50"
                type="button"
                disabled={busyId === message.id}
                onClick={() =>
                  run(
                    message.id,
                    () => setMessageRead(message.id, !message.is_read),
                    (list) => list.map((item) => (item.id === message.id ? { ...item, is_read: !item.is_read } : item)),
                  )
                }>
                Mark {message.is_read ? 'unread' : 'read'}
              </button>
              <button
                className="rounded-md border border-border px-3 py-1.5 text-sm text-destructive hover:bg-muted disabled:opacity-50"
                type="button"
                disabled={busyId === message.id}
                onClick={() => {
                  if (!window.confirm('Delete this message?')) return;
                  run(message.id, () => removeMessage(message.id), (list) => list.filter((item) => item.id !== message.id));
                }}>
                Delete
              </button>
            </div>
          </article>
        ))
      ) : (
        <p>{messages.length ? 'No messages match your search.' : 'No messages yet.'}</p>
      )}
    </section>
  );
}
