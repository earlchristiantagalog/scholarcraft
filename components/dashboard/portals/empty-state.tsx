"use client";

import { motion } from "framer-motion";
import { Globe, Plus } from "lucide-react";

interface EmptyStateProps {
  onCreatePortal: () => void;
}

export function EmptyState({ onCreatePortal }: EmptyStateProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-800 bg-slate-900/30 px-6 py-20"
    >
      <div className="flex h-20 w-20 items-center justify-center rounded-full bg-slate-800/50">
        <Globe className="h-10 w-10 text-slate-600" />
      </div>
      <h3 className="mt-6 text-lg font-semibold text-white">
        No active scholarship portals yet
      </h3>
      <p className="mt-2 max-w-sm text-center text-sm text-slate-400">
        Launch your first custom portal in under 3 minutes using our pre-built
        templates.
      </p>
      <button
        onClick={onCreatePortal}
        className="mt-6 inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-emerald-500/20 transition-all hover:bg-emerald-600 hover:shadow-xl"
      >
        <Plus className="h-4 w-4" />
        Create First Portal
      </button>
    </motion.div>
  );
}
