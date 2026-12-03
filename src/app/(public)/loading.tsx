import { Skeleton } from '@/components/ui/skeleton';

export default function PublicLoading() {
  return (
    <div className="section portfolio-loading" role="status" aria-label="Loading portfolio content">
      <Skeleton className="h-3 w-28" />
      <Skeleton className="mt-5 h-10 w-2/3 max-w-xl" />
      <Skeleton className="mt-4 h-5 w-full max-w-lg" />
      <div className="portfolio-loading-grid">
        {[0, 1, 2, 3].map((item) => (
          <article className="glass portfolio-loading-card" key={item}>
            <Skeleton className="h-40 w-full" />
            <Skeleton className="mt-5 h-5 w-2/3" />
            <Skeleton className="mt-3 h-4 w-full" />
            <Skeleton className="mt-2 h-4 w-4/5" />
          </article>
        ))}
      </div>
      <span className="sr-only">Loading saved portfolio content…</span>
    </div>
  );
}
