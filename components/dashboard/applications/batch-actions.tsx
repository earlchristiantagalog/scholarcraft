"use client";

import { motion, AnimatePresence } from "framer-motion";
import {
  UserPlus, ArrowRight, Mail, Download, XCircle, X,
} from "lucide-react";

interface BatchActionBarProps {
  selectedCount: number;
  onClearSelection: () => void;
}

export function BatchActionBar({ selectedCount, onClearSelection }: BatchActionBarProps) {
  if (selectedCount === 0) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.95 }}
        className="fixed bottom-8 left-1/2 z-40 -translate-x-1/2"
      >
        <div className="flex items-center gap-4 rounded-2xl border border-emerald-500/40 bg-slate-900 px-5 py-3 shadow-2xl shadow-slate-950/80">
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold text-white">
              Selected {selectedCount} Applicant{selectedCount > 1 ? "s" : ""}
            </span>
            <button
              onClick={onClearSelection}
              className="rounded-lg p-1 text-slate-400 transition-colors hover:bg-slate-800 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="h-6 w-px bg-slate-700" />

          <div className="flex items-center gap-2">
            <button className="flex items-center gap-1.5 rounded-lg bg-slate-800 px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:bg-slate-700 hover:text-white">
              <UserPlus className="h-3.5 w-3.5" />
              Assign to Reviewer
            </button>
            <button className="flex items-center gap-1.5 rounded-lg bg-slate-800 px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:bg-slate-700 hover:text-white">
              <ArrowRight className="h-3.5 w-3.5" />
              Batch Change Status
            </button>
            <button className="flex items-center gap-1.5 rounded-lg bg-slate-800 px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:bg-slate-700 hover:text-white">
              <Mail className="h-3.5 w-3.5" />
              Send Email
            </button>
            <button className="flex items-center gap-1.5 rounded-lg bg-slate-800 px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:bg-slate-700 hover:text-white">
              <Download className="h-3.5 w-3.5" />
              Export
            </button>
            <button className="flex items-center gap-1.5 rounded-lg border border-rose-500/30 bg-rose-500/10 px-3 py-1.5 text-xs font-medium text-rose-400 transition-colors hover:bg-rose-500/20">
              <XCircle className="h-3.5 w-3.5" />
              Mark Ineligible
            </button>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
