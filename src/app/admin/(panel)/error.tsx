'use client';

export default function AdminError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <section className="rcard admin-error-page" role="alert">
      <h1>Admin page could not be loaded</h1>
      <p>Try again. If the problem continues, check the database and server configuration.</p>
      {error.digest ? <small>Error ID: {error.digest}</small> : null}
      <button className="btn btn-grad" type="button" onClick={reset}>Try again</button>
    </section>
  );
}
