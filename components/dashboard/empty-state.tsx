"use client";

import { motion } from "framer-motion";
import { Plus, Rocket } from "lucide-react";

export function EmptyState({ onCreatePortal }: { onCreatePortal: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-700 bg-slate-900/50 py-20 text-center"
    >
      <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-primary/10">
        <Rocket className="h-10 w-10 text-primary" />
      </div>
      <h3 className="mt-6 text-xl font-bold text-white">
        Launch your first scholarship portal
      </h3>
      <p className="mt-2 max-w-sm text-sm text-slate-400">
        Create a branded application portal in under 3 minutes. Choose from
        templates or start from scratch.
      </p>
      <button
        onClick={onCreatePortal}
        className="mt-6 inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-primary/20 transition-all hover:bg-primary-dark hover:shadow-xl"
      >
        <Plus className="h-4 w-4" />
        Create Your First Portal
      </button>
    </motion.div>
  );
}
