"use client";

export function ApplicationsSkeleton() {
  return (
    <div className="space-y-3">
      {Array.from({ length: 8 }).map((_, i) => (
        <div
          key={i}
          className="flex items-center gap-4 rounded-xl border border-slate-800/50 bg-slate-900/40 px-4 py-3"
        >
          <div className="h-4 w-4 animate-pulse rounded bg-slate-800/50" />
          <div className="h-9 w-9 animate-pulse rounded-full bg-slate-800/50" />
          <div className="flex-1 space-y-2">
            <div className="h-4 w-40 animate-pulse rounded bg-slate-800/50" />
            <div className="h-3 w-56 animate-pulse rounded bg-slate-800/50" />
          </div>
          <div className="h-6 w-24 animate-pulse rounded-full bg-slate-800/50" />
          <div className="h-6 w-16 animate-pulse rounded-full bg-slate-800/50" />
          <div className="h-8 w-8 animate-pulse rounded-full bg-slate-800/50" />
          <div className="h-4 w-16 animate-pulse rounded bg-slate-800/50" />
          <div className="h-6 w-20 animate-pulse rounded-full bg-slate-800/50" />
        </div>
      ))}
    </div>
  );
}

export function EmptyFilterState({ onClear }: { onClear: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-800 bg-slate-900/30 px-6 py-20">
      <div className="flex h-20 w-20 items-center justify-center rounded-full bg-slate-800/50">
        <svg className="h-10 w-10 text-slate-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.35-4.35" />
          <path d="m9 9 2 2" />
          <path d="m13 11-2 2" />
        </svg>
      </div>
      <h3 className="mt-6 text-lg font-semibold text-white">
        No applications match your selected filters
      </h3>
      <p className="mt-2 max-w-sm text-center text-sm text-slate-400">
        Try adjusting your search criteria or clearing some filters to see more results.
      </p>
      <button
        onClick={onClear}
        className="mt-6 inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-emerald-500/20 transition-all hover:bg-emerald-600"
      >
        Clear All Filters
      </button>
    </div>
  );
}
