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
    <section className="rcard glass admin-content">
      <form className="admin-form" onSubmit={save}>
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
        <div className="admin-form-group">
          <div className="admin-section-head">
            <div>
              <h3>Highlights</h3>
            </div>
            <button type="button" className="btn btn-out mini" onClick={() => setHighlights([...about.highlights, ''])}>
              + Add highlight
            </button>
          </div>
          {about.highlights.map((highlight, index) => (
            <div className="admin-inline-field" key={index}>
              <input
                value={highlight}
                onChange={(event) => setHighlights(about.highlights.map((item, i) => (i === index ? event.target.value : item)))}
              />
              <button
                type="button"
                className="btn btn-out mini"
                onClick={() => setHighlights(about.highlights.filter((_, i) => i !== index))}>
                Remove
              </button>
            </div>
          ))}
        </div>
        <button className="btn btn-grad" type="submit" disabled={busy}>
          {busy ? 'Saving…' : 'Save About'}
        </button>
      </form>
      {notice ? (
        <p className="admin-notice" role="status">
          {notice}
        </p>
      ) : null}
    </section>
  );
}
