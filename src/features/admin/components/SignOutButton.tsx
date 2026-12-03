'use client';

import { logoutAdmin } from '@/features/auth/api';
import { useState } from 'react';
import { LogOut } from 'lucide-react';

export default function SignOutButton() {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const logout = async () => {
    setBusy(true);
    setError('');
    try {
      await logoutAdmin();
      window.location.replace('/admin/login');
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : 'Could not sign out.');
      setBusy(false);
    }
  };

  return (
    <div className="grid gap-1.5">
      <button data-slot="signout-button" className="inline-flex min-h-10 items-center justify-center gap-2 rounded-md border border-border bg-background px-4 py-2 text-sm font-medium text-foreground transition hover:bg-muted disabled:cursor-not-allowed disabled:opacity-50" type="button" disabled={busy} onClick={logout}>
        <LogOut size={16} aria-hidden="true" />
        <span data-slot="signout-label">{busy ? 'Signing out...' : 'Sign out'}</span>
      </button>
      {error ? <span className="text-xs text-destructive" role="alert">{error}</span> : null}
    </div>
  );
}
