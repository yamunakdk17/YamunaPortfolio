'use client';

import { useRouter } from 'next/navigation';
import { useState, type FormEvent } from 'react';
import { ArrowIcon } from '@/components/ui/Icons';
import { saveAdminExperience } from '@/features/admin/experience/api';
import { saveAdminEducation } from '@/features/admin/education/api';
import { saveAdminAchievements } from '@/features/admin/achievements/api';
import type { TimelineEntry, Achievement } from '@/features/portfolio/types';
import { uploadImage } from '@/features/projects/api';
import { fileToDataUrl } from '@/lib/api/client';

type Item = { id: string; published: boolean; [key: string]: string | boolean };
type FieldDef = { key: string; label: string; textarea?: boolean; required?: boolean; inputType?: 'text' | 'url' };

const FIELDS: Record<'experience' | 'education' | 'achievements', { fields: FieldDef[]; imageLabel?: string }> = {
  experience: {
    fields: [
      { key: 'when', label: 'When' },
      { key: 'title', label: 'Title', required: true },
      { key: 'org', label: 'Organization' },
      { key: 'note', label: 'Note', textarea: true },
    ],
  },
  education: {
    fields: [
      { key: 'when', label: 'When' },
      { key: 'title', label: 'Title', required: true },
      { key: 'org', label: 'Organization' },
      { key: 'note', label: 'Note', textarea: true },
    ],
  },
  achievements: {
    fields: [
      { key: 'title', label: 'Title', required: true },
      { key: 'issuer', label: 'Issuer' },
      { key: 'when', label: 'Date' },
      { key: 'url', label: 'Certificate URL', inputType: 'url' },
      { key: 'description', label: 'Description', textarea: true },
    ],
    imageLabel: 'Certificate image',
  },
};

type Props = {
  type: keyof typeof FIELDS;
  title: string;
  description: string;
  items: { id: string; published: boolean }[];
};

const emptyItem = (type: Props['type']): Item => ({
  id: '',
  published: true,
  ...Object.fromEntries(FIELDS[type].fields.map((field) => [field.key, ''])),
  ...(FIELDS[type].imageLabel ? { image: '' } : {}),
});

export default function AdminCollectionEditor({ type, title, description, items: initial }: Props) {
  const router = useRouter();
  const config = FIELDS[type];
  const [items, setItems] = useState<Item[]>(() => initial.map((entry) => ({ ...entry })));
  const [editingId, setEditingId] = useState('');
  const [form, setForm] = useState<Item>(emptyItem(type));
  const [error, setError] = useState('');
  const [requestError, setRequestError] = useState('');
  const [notice, setNotice] = useState('');
  const [busy, setBusy] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [search, setSearch] = useState('');
  const visibleItems = items.filter((item) => Object.values(item).some((value) => String(value).toLowerCase().includes(search.trim().toLowerCase())));

  const resetForm = () => {
    setEditingId('');
    setForm(emptyItem(type));
    setError('');
  };

  const persist = async (next: Item[]) => {
    setBusy(true);
    setNotice('');
    setError('');
    setRequestError('');
    try {
      const saved = type === 'experience'
        ? await saveAdminExperience(next as unknown as TimelineEntry[])
        : type === 'education'
          ? await saveAdminEducation(next as unknown as TimelineEntry[])
          : await saveAdminAchievements(next as unknown as Achievement[]);
      setItems(saved as unknown as Item[]);
      setNotice(`${title} updated successfully.`);
      router.refresh();
      return true;
    } catch (requestError) {
      setRequestError(requestError instanceof Error ? requestError.message : `Could not update ${title}.`);
      return false;
    } finally {
      setBusy(false);
    }
  };

  const edit = (item: Item) => {
    setEditingId(item.id);
    setForm({ ...item });
    setError('');
    window.setTimeout(() => {
      document.getElementById(`admin-editor-${type}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 0);
  };

  const onImage = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const input = event.target;
    const file = input.files?.[0];
    if (!file) return;
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
      setError('Upload a JPG, PNG, or WEBP image.');
      return;
    }
    if (file.size > 8 * 1024 * 1024) {
      setError('Image must be smaller than 8 MB.');
      return;
    }
    setUploading(true);
    setError('');
    try {
      const result = await uploadImage(await fileToDataUrl(file));
      setForm((value) => ({ ...value, image: result.url || '' }));
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : 'Could not upload the image.');
    } finally {
      setUploading(false);
      input.value = '';
    }
  };

  const save = async (event: FormEvent) => {
    event.preventDefault();
    const missing = config.fields.find((field) => field.required && !String(form[field.key] ?? '').trim());
    if (missing) {
      setError(`${missing.label} is required.`);
      return;
    }
    const next: Item = { ...form };
    config.fields.forEach((field) => {
      next[field.key] = String(form[field.key] ?? '').trim();
    });
    const nextItems = editingId
      ? items.map((item) => (item.id === editingId ? { ...item, ...next, id: editingId } : item))
      : [...items, next];
    if (await persist(nextItems)) resetForm();
  };

  const remove = async (item: Item) => {
    if (!window.confirm(`Delete "${String(item.title)}"?`)) return;
    if (await persist(items.filter((entry) => entry.id !== item.id)) && editingId === item.id) resetForm();
  };

  return (
    <>
      <section className="rcard glass admin-content">
        {requestError ? <p className="admin-error" role="alert">{requestError}</p> : null}
        <div className="admin-section-head">
          <div>
            <span className="chip">Content</span>
            <h2>{title}</h2>
            <p>{description}</p>
          </div>
          <strong>{items.length}</strong>
        </div>

        <form id={`admin-editor-${type}`} className="admin-form" onSubmit={save}>
          <h3>{editingId ? `Edit ${title}` : `Add ${title}`}</h3>

          {config.fields.map((field) => (
            <label key={field.key}>
              {field.label}
              {field.textarea ? (
                <textarea
                  rows={5}
                  required={field.required}
                  value={String(form[field.key] ?? '')}
                  onChange={(event) => setForm((value) => ({ ...value, [field.key]: event.target.value }))}
                />
              ) : (
                <input
                  required={field.required}
                  type={field.inputType || 'text'}
                  value={String(form[field.key] ?? '')}
                  onChange={(event) => setForm((value) => ({ ...value, [field.key]: event.target.value }))}
                />
              )}
            </label>
          ))}

          {config.imageLabel ? (
            <div className="grid gap-2">
              <label htmlFor={`image-${type}`}>
                {config.imageLabel}
                <input
                  id={`image-${type}`}
                  type="file"
                  accept="image/jpeg,image/png,image/webp,.jpg,.jpeg,.png,.webp"
                  onChange={onImage}
                  disabled={uploading}
                />
              </label>
              {uploading ? <small>Uploading image...</small> : null}
              {form.image ? (
                <>
                  <span className="admin-collection-image-preview">
                    {/* eslint-disable-next-line @next/next/no-img-element -- runtime-uploaded sources */}
                    <img src={String(form.image)} alt="Uploaded image preview" />
                  </span>
                  <button
                    className="btn btn-out mini danger-action"
                    type="button"
                    onClick={() => setForm((value) => ({ ...value, image: '' }))}
                    disabled={uploading || busy}>
                    Remove image
                  </button>
                </>
              ) : null}
            </div>
          ) : null}

          <label className="tgl">
            <input
              type="checkbox"
              checked={form.published}
              onChange={(event) => setForm((value) => ({ ...value, published: event.target.checked }))}
            />
            Published
          </label>

          {error ? (
            <p className="admin-error" role="alert">
              {error}
            </p>
          ) : null}

          <div className="secrow">
            <button className="btn btn-grad" type="submit" disabled={busy || uploading}>
              {busy ? 'Saving…' : editingId ? 'Save changes' : `Add ${title}`} <ArrowIcon />
            </button>
            {editingId ? (
              <button className="btn btn-out" type="button" onClick={resetForm} disabled={busy}>
                Cancel
              </button>
            ) : null}
          </div>
        </form>

        <div className="admin-collection-list">
          {items.length ? <label className="admin-collection-search">Search {title.toLowerCase()}<input value={search} onChange={(event) => setSearch(event.target.value)} placeholder={`Search ${title.toLowerCase()}...`} /></label> : null}
          {visibleItems.length ? (
            visibleItems.map((item) => (
              <article className="admin-collection-item" key={item.id}>
                <div className="admin-collection-item-content">
                  <div className="admin-collection-item-title">
                    <strong>{String(item.title)}</strong>
                    <span className={item.published ? 'admin-status published' : 'admin-status draft'}>
                      {item.published ? 'Published' : 'Draft'}
                    </span>
                  </div>
                  {item.description || item.note ? <p>{String(item.description || item.note)}</p> : null}
                  {type === 'achievements' && item.image ? (
                    // eslint-disable-next-line @next/next/no-img-element -- runtime-uploaded sources
                    <img className="admin-collection-list-image" src={String(item.image)} alt="" />
                  ) : null}
                </div>
                <div className="secrow">
                  <button className="btn btn-out mini" type="button" disabled={busy} onClick={() => edit(item)}>
                    Edit
                  </button>
                  <button className="btn btn-out mini" type="button" disabled={busy} onClick={() => remove(item)}>
                    Delete
                  </button>
                </div>
              </article>
            ))
          ) : (
            <p>{items.length ? `No ${title.toLowerCase()} match your search.` : `No ${title.toLowerCase()} added yet.`}</p>
          )}
        </div>
      </section>
      {notice ? (
        <p className="admin-notice" role="status">
          {notice}
        </p>
      ) : null}
    </>
  );
}
