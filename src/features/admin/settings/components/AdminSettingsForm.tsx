'use client';

import { useRouter } from 'next/navigation';
import { useState, type FormEvent } from 'react';
import { fileToDataUrl } from '@/lib/api/client';
import { removeAdminCv, uploadAdminCv } from '../api';

export default function AdminSettingsForm({ cvUrl }: { cvUrl: string }) {
  const router = useRouter();
  const [url, setUrl] = useState(cvUrl);
  const [file, setFile] = useState<File | null>(null);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState('');
  const [removing, setRemoving] = useState(false);

  const upload = async (event: FormEvent) => {
    event.preventDefault();
    if (!file) {
      setNotice('Please choose a PDF CV first.');
      return;
    }
    if (file.type !== 'application/pdf') {
      setNotice('Please upload a PDF file only.');
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setNotice('CV must be smaller than 10 MB.');
      return;
    }
    setBusy(true);
    setNotice('');
    try {
      const result = await uploadAdminCv(await fileToDataUrl(file));
      setUrl(result.url || '');
      setFile(null);
      setNotice('CV uploaded successfully.');
      router.refresh();
    } catch (error) {
      setNotice(error instanceof Error ? error.message : 'Could not upload the CV.');
    } finally {
      setBusy(false);
    }
  };

  const remove = async () => {
    setRemoving(true);
    setNotice('');
    try {
      await removeAdminCv();
      setUrl('');
      setFile(null);
      setNotice('CV removed successfully.');
      router.refresh();
    } catch (error) {
      setNotice(error instanceof Error ? error.message : 'Could not remove the CV.');
    } finally {
      setRemoving(false);
    }
  };

  return (
    <section className="rcard glass admin-content">
      <form className="admin-form" onSubmit={upload}>
        <label>
          CV PDF
          <input type="file" accept="application/pdf,.pdf" onChange={(event) => setFile(event.target.files?.[0] ?? null)} />
        </label>
        {file ? (
          <p>
            Selected: <strong>{file.name}</strong>
          </p>
        ) : null}
        {url ? (
          <div className="admin-project">
            <div>
              <b>Current CV</b>
              <small>{url}</small>
            </div>
            <a className="btn btn-out mini" href={url} target="_blank" rel="noopener noreferrer">
              View CV
            </a>
            <button className="btn btn-out mini danger-action" type="button" onClick={remove} disabled={busy || removing}>
              {removing ? 'Removing...' : 'Remove CV'}
            </button>
          </div>
        ) : (
          <p>No CV uploaded yet.</p>
        )}
        <button className="btn btn-grad" type="submit" disabled={busy || removing || !file}>
          {busy ? 'Uploading…' : 'Upload CV'}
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
