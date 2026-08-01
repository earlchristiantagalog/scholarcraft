"use client";

import { motion } from "framer-motion";
import { SearchX, RotateCcw } from "lucide-react";

export function EmptyState({ onReset }: { onReset: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="col-span-full flex flex-col items-center justify-center py-20 text-center"
    >
      <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-muted">
        <SearchX className="h-10 w-10 text-muted-foreground/50" />
      </div>
      <h3 className="mt-6 text-xl font-bold text-foreground">
        No templates found
      </h3>
      <p className="mt-2 max-w-sm text-sm text-muted-foreground">
        We couldn&apos;t find any templates matching your current filters.
        Try adjusting your search or filter criteria.
      </p>
      <button
        onClick={onReset}
        className="mt-6 inline-flex items-center gap-2 rounded-xl border border-border bg-card px-5 py-2.5 text-sm font-semibold text-foreground shadow-sm transition-all hover:bg-muted hover:shadow-md"
      >
        <RotateCcw className="h-4 w-4" />
        Reset Filters
      </button>
    </motion.div>
  );
}
