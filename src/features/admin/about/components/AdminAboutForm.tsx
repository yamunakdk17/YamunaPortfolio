'use client';

import { useRouter } from 'next/navigation';
import { useState, type FormEvent } from 'react';
import { saveAdminAbout } from '../api';
import type { About } from '../types';

export default function AdminAboutForm({ initial }: { initial: About }) {
  const router = useRouter();
  const [about, setAbout] = useState<About>(initial);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState('');

  const save = async (event: FormEvent) => {
    event.preventDefault();
    setBusy(true);
    setNotice('');
    const payload: About = {
      ...about,
      title: about.title.trim(),
      description: about.description.trim(),
      additionalDescription: about.additionalDescription.trim(),
      highlights: about.highlights.map((item) => item.trim()).filter(Boolean),
    };
    try {
      if (!payload.title || !payload.description) throw new Error('Title and description are required.');
      const saved = await saveAdminAbout(payload);
      setAbout(saved);
      setNotice('About section updated successfully.');
      router.refresh();
    } catch (error) {
      setNotice(error instanceof Error ? error.message : 'Could not update About content.');
    } finally {
      setBusy(false);
    }
  };

  const setHighlights = (highlights: string[]) => setAbout((previous) => ({ ...previous, highlights }));

  return (
    <section className="my-5 rounded-lg border border-border bg-card p-6 text-card-foreground max-sm:p-4">
      <form className="grid gap-4 [&>label]:grid [&>label]:gap-2 [&>label]:text-sm [&_input]:w-full [&_input]:rounded-md [&_input]:border [&_input]:border-input [&_input]:bg-background [&_input]:px-3 [&_input]:py-2 [&_textarea]:w-full [&_textarea]:resize-y [&_textarea]:rounded-md [&_textarea]:border [&_textarea]:border-input [&_textarea]:bg-background [&_textarea]:p-3" onSubmit={save}>
        <label>
          Title
          <input value={about.title} onChange={(event) => setAbout((p) => ({ ...p, title: event.target.value }))} required />
        </label>
        <label>
          Description
          <textarea rows={6} value={about.description} onChange={(event) => setAbout((p) => ({ ...p, description: event.target.value }))} required />
        </label>
        <label>
          Additional description
          <textarea
            rows={5}
            value={about.additionalDescription}
            onChange={(event) => setAbout((p) => ({ ...p, additionalDescription: event.target.value }))}
          />
        </label>
        <div className="grid gap-3">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h3 className="font-semibold">Highlights</h3>
            </div>
            <button type="button" className="rounded-md border border-border px-3 py-1.5 text-sm hover:bg-muted" onClick={() => setHighlights([...about.highlights, ''])}>
              + Add highlight
            </button>
          </div>
          {about.highlights.map((highlight, index) => (
            <div className="mt-2 flex items-center gap-2 max-sm:flex-col max-sm:items-stretch" key={index}>
              <input
                value={highlight}
                onChange={(event) => setHighlights(about.highlights.map((item, i) => (i === index ? event.target.value : item)))}
              />
              <button
                type="button"
                className="rounded-md border border-border px-3 py-1.5 text-sm hover:bg-muted"
                onClick={() => setHighlights(about.highlights.filter((_, i) => i !== index))}>
                Remove
              </button>
            </div>
          ))}
        </div>
        <button className="inline-flex min-h-10 items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground disabled:opacity-50" type="submit" disabled={busy}>
          {busy ? 'Saving…' : 'Save About'}
        </button>
      </form>
      {notice ? (
        <p className="text-sm text-emerald-700 dark:text-emerald-400" role="status">
          {notice}
        </p>
      ) : null}
    </section>
  );
}
