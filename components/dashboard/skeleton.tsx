"use client";

export function KPISkeleton() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {[1, 2, 3, 4].map((i) => (
        <div
          key={i}
          className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6"
        >
          <div className="mb-4 h-10 w-10 animate-pulse rounded-xl bg-slate-800" />
          <div className="mb-2 h-8 w-20 animate-pulse rounded bg-slate-800" />
          <div className="mb-3 h-3 w-32 animate-pulse rounded bg-slate-800" />
          <div className="h-3 w-24 animate-pulse rounded bg-slate-800" />
        </div>
      ))}
    </div>
  );
}

export function TableSkeleton() {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/80 overflow-hidden">
      <div className="border-b border-slate-800 px-6 py-4">
        <div className="h-4 w-48 animate-pulse rounded bg-slate-800" />
      </div>
      <div className="p-6 space-y-4">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="flex items-center gap-6">
            <div className="h-4 w-48 animate-pulse rounded bg-slate-800" />
            <div className="h-4 w-24 animate-pulse rounded bg-slate-800" />
            <div className="h-4 w-32 animate-pulse rounded bg-slate-800" />
            <div className="h-4 w-20 animate-pulse rounded bg-slate-800" />
          </div>
        ))}
      </div>
    </div>
  );
}
