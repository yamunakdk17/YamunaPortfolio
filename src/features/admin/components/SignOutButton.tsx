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
    <div className="admin-signout">
      <button className="btn btn-out" type="button" disabled={busy} onClick={logout}>
        <LogOut size={16} aria-hidden="true" />
        <span>{busy ? 'Signing out...' : 'Sign out'}</span>
      </button>
      {error ? <span role="alert">{error}</span> : null}
    </div>
  );
}
