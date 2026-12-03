'use client';

import Link from 'next/link';

type ErrorPageProps = {
  error: Error & {
    digest?: string;
  };
  reset: () => void;
};

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  const isDevelopment = process.env.NODE_ENV === 'development';

  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4 py-10 text-foreground">
      <div className="w-full max-w-md rounded-2xl border border-border bg-card p-6 shadow-xl sm:p-8">
        {/* Error Icon */}
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-red-500/20 bg-red-500/10">
          <span className="text-3xl font-bold text-red-400">!</span>
        </div>

        {/* Heading */}
        <h1 className="mb-3 text-center text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Something went wrong
        </h1>

        {/* Description */}
        <p className="mb-6 text-center text-sm leading-6 text-muted-foreground">
          An unexpected error occurred while loading this page. Please try again.
        </p>

        {/* Development Error */}
        {isDevelopment && (
          <div className="mb-6 rounded-xl border border-destructive/20 bg-destructive/5 p-4">
            <p className="mb-2 text-sm font-semibold text-destructive">
              Development Error Details
            </p>

            <p className="break-words text-sm leading-6 text-foreground">
              {error.message || 'Unknown error occurred'}
            </p>
          </div>
        )}

        {/* Error ID */}
        {error.digest && (
          <p className="mb-6 text-center text-xs text-muted-foreground">
            Error ID: {error.digest}
          </p>
        )}

        {/* Actions */}
        <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
          <button
            type="button"
            onClick={reset}
            className="rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:ring-offset-card">
            Try Again
          </button>

          <Link
            href="/"
            className="rounded-lg border border-border px-6 py-3 text-center text-sm font-semibold text-foreground transition-colors hover:bg-muted focus:outline-none focus:ring-2 focus:ring-ring">
            Back to Home
          </Link>
        </div>
      </div>
    </main>
  );
}
