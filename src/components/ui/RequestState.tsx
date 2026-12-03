import type { ReactNode } from 'react';

export function LoadingState({ label = 'Loading...' }: { label?: string }) {
  return (
    <p className="my-[22px] text-[color:var(--muted)]" role="status">
      {label}
    </p>
  );
}

export function EmptyState({ children = 'Nothing to show yet.' }: { children?: ReactNode }) {
  return <p className="my-[22px] text-[color:var(--muted)]">{children}</p>;
}

export function ErrorState({ message = 'Something went wrong.', onRetry }: { message?: string; onRetry?: () => void }) {
  return (
    <div className="my-[22px] flex flex-wrap items-center gap-3 text-red-400" role="alert">
      <p className="m-0">{message}</p>
      {onRetry ? (
        <button className="rounded-full border border-[color:var(--line-strong)] px-3.5 py-1.5 text-sm text-[color:var(--text)] transition hover:border-[color:var(--g2)]" type="button" onClick={onRetry}>
          Try again
        </button>
      ) : null}
    </div>
  );
}
