import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4 py-10 text-foreground">
      <div className="w-full max-w-md rounded-2xl border border-border bg-card p-6 text-center shadow-xl sm:p-8">
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-blue-500/20 bg-blue-500/10">
          <span className="text-2xl font-bold text-blue-400">404</span>
        </div>

        <h1 className="mb-3 text-2xl font-bold sm:text-3xl">Page not found</h1>
        <p className="mb-8 text-sm leading-6 text-muted-foreground">
          The page you are looking for does not exist, may have been moved, or is
          currently unavailable.
        </p>

        <Link href="/" className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90">
          Back to Portfolio
        </Link>
      </div>
    </main>
  );
}
