"use client";

export function PortalSkeleton() {
  return (
    <div className="rounded-2xl border border-slate-800/80 bg-slate-900/80 p-5">
      <div className="flex items-start justify-between">
        <div className="flex gap-2">
          <div className="h-6 w-20 animate-pulse rounded-full bg-slate-800/50" />
          <div className="h-6 w-16 animate-pulse rounded-full bg-slate-800/50" />
        </div>
        <div className="h-8 w-8 animate-pulse rounded-lg bg-slate-800/50" />
      </div>
      <div className="mt-4 space-y-2">
        <div className="h-5 w-3/4 animate-pulse rounded bg-slate-800/50" />
        <div className="h-3 w-1/2 animate-pulse rounded bg-slate-800/50" />
      </div>
      <div className="mt-5 space-y-3">
        <div>
          <div className="mb-1.5 flex justify-between">
            <div className="h-3 w-24 animate-pulse rounded bg-slate-800/50" />
            <div className="h-3 w-20 animate-pulse rounded bg-slate-800/50" />
          </div>
          <div className="h-1.5 animate-pulse rounded-full bg-slate-800/50" />
        </div>
        <div>
          <div className="mb-1.5 flex justify-between">
            <div className="h-3 w-32 animate-pulse rounded bg-slate-800/50" />
            <div className="h-3 w-12 animate-pulse rounded bg-slate-800/50" />
          </div>
          <div className="h-1.5 animate-pulse rounded-full bg-slate-800/50" />
        </div>
      </div>
      <div className="mt-5 flex items-center justify-between border-t border-slate-800/80 pt-3">
        <div className="h-3 w-40 animate-pulse rounded bg-slate-800/50" />
        <div className="flex gap-2">
          <div className="h-7 w-28 animate-pulse rounded-lg bg-slate-800/50" />
          <div className="h-7 w-28 animate-pulse rounded-lg bg-slate-800/50" />
        </div>
      </div>
    </div>
  );
}

export function PortalSkeletonGrid() {
  return (
    <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
      {Array.from({ length: 6 }).map((_, i) => (
        <PortalSkeleton key={i} />
      ))}
    </div>
  );
}
