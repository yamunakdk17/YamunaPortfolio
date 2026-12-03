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
    <section className="my-5 rounded-lg border border-border bg-card p-6 text-card-foreground max-sm:p-4">
      <form className="grid max-w-[680px] gap-4 [&>label]:grid [&>label]:gap-2 [&>label]:text-sm [&_input[type=file]]:w-full [&_input[type=file]]:rounded-md [&_input[type=file]]:border [&_input[type=file]]:border-input [&_input[type=file]]:bg-background [&_input[type=file]]:p-2" onSubmit={upload}>
        <label>
          CV PDF
          <input type="file" accept="application/pdf,.pdf" onChange={(event) => setFile(event.target.files?.[0] ?? null)} />
        </label>
        {file ? (
          <p className="text-sm text-muted-foreground">
            Selected: <strong>{file.name}</strong>
          </p>
        ) : null}
        {url ? (
          <div className="flex flex-wrap items-center gap-2.5 border-t border-border py-3">
            <div className="grid min-w-0 flex-1 gap-1">
              <b>Current CV</b>
              <small className="break-all text-muted-foreground">{url}</small>
            </div>
            <a className="rounded-md border border-border px-3 py-1.5 text-sm hover:bg-muted" href={url} target="_blank" rel="noopener noreferrer">
              View CV
            </a>
            <button className="rounded-md border border-border px-3 py-1.5 text-sm text-destructive hover:bg-muted disabled:opacity-50" type="button" onClick={remove} disabled={busy || removing}>
              {removing ? 'Removing...' : 'Remove CV'}
            </button>
          </div>
        ) : (
          <p>No CV uploaded yet.</p>
        )}
        <button className="inline-flex min-h-10 items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground disabled:cursor-not-allowed disabled:opacity-50" type="submit" disabled={busy || removing || !file}>
          {busy ? 'Uploading…' : 'Upload CV'}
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
