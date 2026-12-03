'use client';

import { useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import { ArrowIcon } from '@/components/ui/Icons';
import { submitContact } from '../api';
import { contactSchema } from '../schemas';

const EMPTY = { name: '', email: '', subject: '', message: '' };

export default function ContactForm() {
  const [form, setForm] = useState(EMPTY);
  const [note, setNote] = useState('');
  const [sending, setSending] = useState(false);
  const [website, setWebsite] = useState('');
  const submitLock = useRef(false);
  const submissionId = useRef<string | null>(null);
  const set = (key: keyof typeof EMPTY) => (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    submissionId.current = null;
    setForm((current) => ({ ...current, [key]: event.target.value }));
  };

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (submitLock.current) return;
    submissionId.current ||= window.crypto.randomUUID();
    const parsed = contactSchema.safeParse({ ...form, website, submissionId: submissionId.current });
    if (!parsed.success) {
      setNote('Enter your name, a valid email, a subject, and a message.');
      return;
    }
    setSending(true);
    submitLock.current = true;
    setNote('');
    try {
      const result = await submitContact(parsed.data);
      setNote(result.notificationSent
        ? result.message
        : `${result.message} Please use the email link if your message is time-sensitive.`);
      if (result.notificationStatus !== 'failed') {
        setForm(EMPTY);
        submissionId.current = null;
      }
    } catch (error) {
      setNote(error instanceof Error ? error.message : 'We could not send your message. Please try again.');
    } finally {
      setSending(false);
      submitLock.current = false;
    }
  };

  return (
    <form className="form glass" id="form" noValidate onSubmit={submit}>
      <label className="contact-honeypot" aria-hidden="true">
        Website
        <input name="website" tabIndex={-1} autoComplete="off" value={website} onChange={(event) => setWebsite(event.target.value)} />
      </label>
      <div className="field">
        <label htmlFor="f-name">Your name</label>
        <input id="f-name" autoComplete="name" required value={form.name} onChange={set('name')} />
      </div>
      <div className="field">
        <label htmlFor="f-email">Your email</label>
        <input id="f-email" type="email" autoComplete="email" required value={form.email} onChange={set('email')} />
      </div>
      <div className="field">
        <label htmlFor="f-subject">Subject</label>
        <input id="f-subject" value={form.subject} onChange={set('subject')} required />
      </div>
      <div className="field">
        <label htmlFor="f-msg">Message</label>
        <textarea id="f-msg" value={form.message} onChange={set('message')} required minLength={5} />
      </div>
      <button className="btn btn-grad" type="submit" disabled={sending}>
        {sending ? 'Sending…' : 'Send message'} <ArrowIcon />
      </button>
      <p className="note" id="note" aria-live="polite">
        {note}
      </p>
    </form>
  );
}
