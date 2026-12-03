'use client';

import { useState, type FormEvent } from 'react';
import { Eye, EyeOff } from 'lucide-react';

import { loginAdmin } from '../api';

export default function LoginForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [notice, setNotice] = useState('');
  const [busy, setBusy] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const login = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (busy) return;

    setBusy(true);
    setNotice('');

    try {
      await loginAdmin({
        email: email.trim(),
        password,
      });

      window.location.replace('/admin');
    } catch (error) {
      setNotice(error instanceof Error ? error.message : 'Unable to sign in.');
      setBusy(false);
    }
  };

  return (
    <>
      <form className="rcard glass admin-form" onSubmit={login}>
        <h2>Sign in</h2>

        <label>
          Admin email
          <input
            type="email"
            name="email"
            autoComplete="username"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            disabled={busy}
          />
        </label>

        <label>
          Password
          <div className="relative">
            <input
              type={showPassword ? 'text' : 'password'}
              name="password"
              autoComplete="current-password"
              required
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              disabled={busy}
              className="w-full pr-10"
            />

            <button
              type="button"
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              onClick={() => setShowPassword((current) => !current)}
              disabled={busy}
              className="absolute top-1/2 right-3 -translate-y-1/2">
              {showPassword ? (
                <EyeOff className="h-5 w-5" />
              ) : (
                <Eye className="h-5 w-5" />
              )}
            </button>
          </div>
        </label>

        <button type="submit" className="btn btn-grad" disabled={busy}>
          {busy ? 'Signing in...' : 'Sign in'}
        </button>
      </form>

      {notice ? (
        <p role="alert" aria-live="polite">
          {notice}
        </p>
      ) : null}
    </>
  );
}
