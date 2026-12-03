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
    <main className="flex min-h-screen items-center justify-center bg-[#0b0a0e] px-4 py-10 text-white">
      <div className="w-full max-w-md rounded-2xl border border-white/10 bg-[#15131a] p-6 shadow-xl sm:p-8">
        {/* Error Icon */}
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-red-500/20 bg-red-500/10">
          <span className="text-3xl font-bold text-red-400">!</span>
        </div>

        {/* Heading */}
        <h1 className="mb-3 text-center text-2xl font-bold tracking-tight text-white sm:text-3xl">
          Something went wrong
        </h1>

        {/* Description */}
        <p className="mb-6 text-center text-sm leading-6 text-gray-300">
          An unexpected error occurred while loading this page. Please try again.
        </p>

        {/* Development Error */}
        {isDevelopment && (
          <div className="mb-6 rounded-xl border border-red-500/20 bg-red-500/5 p-4">
            <p className="mb-2 text-sm font-semibold text-red-400">
              Development Error Details
            </p>

            <p className="break-words text-sm leading-6 text-gray-200">
              {error.message || 'Unknown error occurred'}
            </p>
          </div>
        )}

        {/* Error ID */}
        {error.digest && (
          <p className="mb-6 text-center text-xs text-gray-400">
            Error ID: {error.digest}
          </p>
        )}

        {/* Actions */}
        <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
          <button
            type="button"
            onClick={reset}
            className="rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 focus:ring-offset-[#15131a]">
            Try Again
          </button>

          <Link
            href="/"
            className="rounded-lg border border-white/15 px-6 py-3 text-center text-sm font-semibold text-gray-200 transition-colors hover:border-white/30 hover:bg-white/5 hover:text-white focus:outline-none focus:ring-2 focus:ring-white/30">
            Back to Home
          </Link>
        </div>
      </div>
    </main>
  );
}
