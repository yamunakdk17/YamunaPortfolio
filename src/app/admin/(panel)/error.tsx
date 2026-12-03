'use client';

export default function AdminError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <section className="grid justify-items-start gap-3 rounded-lg border border-border bg-card p-6 text-card-foreground" role="alert">
      <h1 className="m-0 text-2xl font-bold">Admin page could not be loaded</h1>
      <p className="m-0 text-muted-foreground">Try again. If the problem continues, check the database and server configuration.</p>
      {error.digest ? <small className="text-muted-foreground">Error ID: {error.digest}</small> : null}
      <button className="inline-flex min-h-10 items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground" type="button" onClick={reset}>Try again</button>
    </section>
  );
}
