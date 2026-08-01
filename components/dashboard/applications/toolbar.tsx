"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search, ChevronDown, Eye, EyeOff, Table, LayoutGrid,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { PORTAL_OPTIONS } from "./app-data";

interface ToolbarProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  portalFilter: string;
  onPortalChange: (p: string) => void;
  gpaFilter: string;
  onGpaChange: (g: string) => void;
  scoreFilter: string;
  onScoreChange: (s: string) => void;
  blindMode: boolean;
  onBlindModeToggle: () => void;
  viewMode: "table" | "kanban";
  onViewModeChange: (m: "table" | "kanban") => void;
}

export function Toolbar({
  searchQuery,
  onSearchChange,
  portalFilter,
  onPortalChange,
  gpaFilter,
  onGpaChange,
  scoreFilter,
  onScoreChange,
  blindMode,
  onBlindModeToggle,
  viewMode,
  onViewModeChange,
}: ToolbarProps) {
  const [portalOpen, setPortalOpen] = useState(false);
  const [gpaOpen, setGpaOpen] = useState(false);
  const [scoreOpen, setScoreOpen] = useState(false);

  const gpaOptions = [
    { value: "", label: "Any GPA" },
    { value: "3.5", label: "GPA ≥ 3.5" },
    { value: "3.7", label: "GPA ≥ 3.7" },
    { value: "3.9", label: "GPA ≥ 3.9" },
  ];

  const scoreOptions = [
    { value: "", label: "Any Score" },
    { value: "60", label: "Score ≥ 60%" },
    { value: "80", label: "Score ≥ 80%" },
    { value: "90", label: "Score ≥ 90%" },
  ];

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
          <input
            type="text"
            placeholder="Search by student name, email, university, or application ID..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full rounded-xl border border-slate-800 bg-slate-900/50 py-2.5 pl-10 pr-4 text-sm text-white placeholder-slate-500 outline-none transition-colors focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/20"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Portal Filter */}
          <div className="relative">
            <button
              onClick={() => { setPortalOpen(!portalOpen); setGpaOpen(false); setScoreOpen(false); }}
              className="flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900/50 px-3 py-2.5 text-sm text-slate-300 transition-colors hover:border-slate-700 hover:bg-slate-800"
            >
              {portalFilter || "All Portals"}
              <ChevronDown className="h-4 w-4 text-slate-500" />
            </button>
            <AnimatePresence>
              {portalOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  className="absolute left-0 top-full z-20 mt-2 w-64 overflow-hidden rounded-xl border border-slate-800 bg-[#0F172A] shadow-2xl"
                >
                  <div className="p-1.5">
                    <button
                      onClick={() => { onPortalChange(""); setPortalOpen(false); }}
                      className={cn(
                        "flex w-full items-center rounded-lg px-3 py-2 text-sm transition-colors",
                        !portalFilter ? "bg-emerald-500/10 text-emerald-400" : "text-slate-300 hover:bg-slate-800 hover:text-white"
                      )}
                    >
                      All Portals
                    </button>
                    {PORTAL_OPTIONS.map((p) => (
                      <button
                        key={p}
                        onClick={() => { onPortalChange(p); setPortalOpen(false); }}
                        className={cn(
                          "flex w-full items-center rounded-lg px-3 py-2 text-sm transition-colors",
                          portalFilter === p ? "bg-emerald-500/10 text-emerald-400" : "text-slate-300 hover:bg-slate-800 hover:text-white"
                        )}
                      >
                        {p}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* GPA Filter */}
          <div className="relative">
            <button
              onClick={() => { setGpaOpen(!gpaOpen); setPortalOpen(false); setScoreOpen(false); }}
              className="flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900/50 px-3 py-2.5 text-sm text-slate-300 transition-colors hover:border-slate-700 hover:bg-slate-800"
            >
              {gpaOptions.find((o) => o.value === gpaFilter)?.label || "Any GPA"}
              <ChevronDown className="h-4 w-4 text-slate-500" />
            </button>
            <AnimatePresence>
              {gpaOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  className="absolute left-0 top-full z-20 mt-2 w-44 overflow-hidden rounded-xl border border-slate-800 bg-[#0F172A] shadow-2xl"
                >
                  <div className="p-1.5">
                    {gpaOptions.map((opt) => (
                      <button
                        key={opt.value}
                        onClick={() => { onGpaChange(opt.value); setGpaOpen(false); }}
                        className={cn(
                          "flex w-full items-center rounded-lg px-3 py-2 text-sm transition-colors",
                          gpaFilter === opt.value ? "bg-emerald-500/10 text-emerald-400" : "text-slate-300 hover:bg-slate-800 hover:text-white"
                        )}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Score Filter */}
          <div className="relative">
            <button
              onClick={() => { setScoreOpen(!scoreOpen); setPortalOpen(false); setGpaOpen(false); }}
              className="flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900/50 px-3 py-2.5 text-sm text-slate-300 transition-colors hover:border-slate-700 hover:bg-slate-800"
            >
              {scoreOptions.find((o) => o.value === scoreFilter)?.label || "Any Score"}
              <ChevronDown className="h-4 w-4 text-slate-500" />
            </button>
            <AnimatePresence>
              {scoreOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  className="absolute left-0 top-full z-20 mt-2 w-44 overflow-hidden rounded-xl border border-slate-800 bg-[#0F172A] shadow-2xl"
                >
                  <div className="p-1.5">
                    {scoreOptions.map((opt) => (
                      <button
                        key={opt.value}
                        onClick={() => { onScoreChange(opt.value); setScoreOpen(false); }}
                        className={cn(
                          "flex w-full items-center rounded-lg px-3 py-2 text-sm transition-colors",
                          scoreFilter === opt.value ? "bg-emerald-500/10 text-emerald-400" : "text-slate-300 hover:bg-slate-800 hover:text-white"
                        )}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <button
          onClick={onBlindModeToggle}
          className={cn(
            "flex items-center gap-2 rounded-xl border px-4 py-2 text-sm font-medium transition-all",
            blindMode
              ? "border-purple-500/50 bg-purple-500/10 text-purple-400"
              : "border-slate-800 bg-slate-900/50 text-slate-400 hover:border-slate-700"
          )}
        >
          {blindMode ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          Blind Review Mode
        </button>

        <div className="flex items-center gap-1 rounded-xl border border-slate-800 bg-slate-900/50 p-1">
          <button
            onClick={() => onViewModeChange("table")}
            className={cn(
              "flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-all",
              viewMode === "table" ? "bg-emerald-500/10 text-emerald-400" : "text-slate-400 hover:text-white"
            )}
          >
            <Table className="h-4 w-4" />
            Table
          </button>
          <button
            onClick={() => onViewModeChange("kanban")}
            className={cn(
              "flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-all",
              viewMode === "kanban" ? "bg-emerald-500/10 text-emerald-400" : "text-slate-400 hover:text-white"
            )}
          >
            <LayoutGrid className="h-4 w-4" />
            Kanban
          </button>
        </div>
      </div>
    </div>
  );
}
