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
      <form className="my-2 grid w-full max-w-[520px] gap-4 rounded-lg border border-border bg-card p-7 text-card-foreground shadow-sm max-sm:p-5 [&>label]:grid [&>label]:gap-2 [&>label]:text-sm [&_input]:h-10 [&_input]:w-full [&_input]:rounded-md [&_input]:border [&_input]:border-input [&_input]:bg-background [&_input]:px-3 [&_input]:text-foreground [&_input]:outline-none [&_input:focus]:border-ring [&_input]:py-2" onSubmit={login}>
        <h2 className="text-xl font-semibold">Sign in</h2>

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
              className="absolute top-1/2 right-3 -translate-y-1/2 text-muted-foreground">
              {showPassword ? (
                <EyeOff className="h-5 w-5" />
              ) : (
                <Eye className="h-5 w-5" />
              )}
            </button>
          </div>
        </label>

        <button type="submit" className="inline-flex min-h-10 items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground disabled:cursor-not-allowed disabled:opacity-50" disabled={busy}>
          {busy ? 'Signing in...' : 'Sign in'}
        </button>
      </form>

      {notice ? (
        <p className="w-full max-w-[520px] text-sm text-destructive" role="alert" aria-live="polite">
          {notice}
        </p>
      ) : null}
    </>
  );
}
