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
    <section className="rcard glass admin-content">
      {error ? (
        <p className="admin-error" role="alert">
          {error}
        </p>
      ) : null}
      <div className="admin-message-filters">
        <label className="admin-search-field"><Search size={16} aria-hidden="true" /><Input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search name, email, subject, or message" aria-label="Search messages" /></label>
        <select aria-label="Filter messages by read status" value={status} onChange={(event) => setStatus(event.target.value as typeof status)}>
          <option value="all">All messages</option><option value="unread">Unread</option><option value="read">Read</option>
        </select>
      </div>
      {visibleMessages.length ? (
        visibleMessages.map((message) => (
          <article className="admin-message" key={message.id}>
            <div className="admin-collection-item-title">
              <strong>{message.subject || 'Portfolio message'}</strong>
              <span className={message.is_read ? 'admin-status published' : 'admin-status draft'}>
                {message.is_read ? 'Read' : 'Unread'}
              </span>
              <span
                className={`admin-status ${message.notification_status === 'sent' ? 'published' : 'draft'}`}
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
            <p>
              {message.name} · <a href={`mailto:${message.email}`}>{message.email}</a>
            </p>
            <p>{message.message}</p>
            <small>{formatPortfolioDate(message.createdAt, true)}</small>
            <div className="secrow">
              <button
                className="btn btn-out mini"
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
                className="btn btn-out mini danger-action"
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
