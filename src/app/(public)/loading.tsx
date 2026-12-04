import { Skeleton } from '@/components/ui/skeleton';

export default function PublicLoading() {
  return (
    <div
      className="pt-[clamp(3.5rem,7vw,6rem)] [&_[data-slot=skeleton]]:animate-[portfolio-skeleton_1.5s_ease-in-out_infinite] [&_[data-slot=skeleton]]:rounded-md [&_[data-slot=skeleton]]:bg-[linear-gradient(100deg,#201d26_18%,#2a2631_38%,#201d26_62%)] [&_[data-slot=skeleton]]:[background-size:200%_100%]"
      role="status"
      aria-label="Loading portfolio content">
      <Skeleton className="h-3 w-28" />
      <Skeleton className="mt-5 h-10 w-2/3 max-w-xl" />
      <Skeleton className="mt-4 h-5 w-full max-w-lg" />
      <div className="mt-8 grid grid-cols-1 gap-[18px] md:grid-cols-2">
        {[0, 1, 2, 3].map((item) => (
          <article
            className="min-w-0 rounded-[28px] border border-[color:var(--line)] bg-[color:var(--card)] p-5"
            key={item}>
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
