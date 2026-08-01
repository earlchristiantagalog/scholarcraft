"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search, LayoutGrid, List, ChevronDown,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { PortalCategory } from "./portal-data";
import { CATEGORY_OPTIONS } from "./portal-data";

export type SortOption = "deadline" | "newest" | "applicants";

interface UtilityToolbarProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  categoryFilter: PortalCategory | "all";
  onCategoryChange: (c: PortalCategory | "all") => void;
  sortBy: SortOption;
  onSortChange: (s: SortOption) => void;
  viewMode: "grid" | "table";
  onViewModeChange: (m: "grid" | "table") => void;
}

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: "deadline", label: "Deadline (Soonest)" },
  { value: "newest", label: "Newest First" },
  { value: "applicants", label: "Most Applicants" },
];

export function UtilityToolbar({
  searchQuery,
  onSearchChange,
  categoryFilter,
  onCategoryChange,
  sortBy,
  onSortChange,
  viewMode,
  onViewModeChange,
}: UtilityToolbarProps) {
  const [categoryOpen, setCategoryOpen] = useState(false);
  const [sortOpen, setSortOpen] = useState(false);

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex flex-1 flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
          <input
            type="text"
            placeholder="Search portals by name, tag, or domain..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full rounded-xl border border-slate-800 bg-slate-900/50 py-2.5 pl-10 pr-4 text-sm text-white placeholder-slate-500 outline-none transition-colors focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/20"
          />
        </div>

        <div className="relative">
          <button
            onClick={() => {
              setCategoryOpen(!categoryOpen);
              setSortOpen(false);
            }}
            className="flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900/50 px-4 py-2.5 text-sm text-slate-300 transition-colors hover:border-slate-700 hover:bg-slate-800"
          >
            {categoryFilter === "all" ? "All Categories" : categoryFilter}
            <ChevronDown className="h-4 w-4 text-slate-500" />
          </button>
          <AnimatePresence>
            {categoryOpen && (
              <motion.div
                initial={{ opacity: 0, y: 8, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.95 }}
                className="absolute left-0 top-full z-20 mt-2 w-52 overflow-hidden rounded-xl border border-slate-800 bg-[#0F172A] shadow-2xl"
              >
                <div className="p-1.5">
                  <button
                    onClick={() => {
                      onCategoryChange("all");
                      setCategoryOpen(false);
                    }}
                    className={cn(
                      "flex w-full items-center rounded-lg px-3 py-2 text-sm transition-colors",
                      categoryFilter === "all"
                        ? "bg-emerald-500/10 text-emerald-400"
                        : "text-slate-300 hover:bg-slate-800 hover:text-white"
                    )}
                  >
                    All Categories
                  </button>
                  {CATEGORY_OPTIONS.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => {
                        onCategoryChange(cat);
                        setCategoryOpen(false);
                      }}
                      className={cn(
                        "flex w-full items-center rounded-lg px-3 py-2 text-sm transition-colors",
                        categoryFilter === cat
                          ? "bg-emerald-500/10 text-emerald-400"
                          : "text-slate-300 hover:bg-slate-800 hover:text-white"
                      )}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="relative">
          <button
            onClick={() => {
              setSortOpen(!sortOpen);
              setCategoryOpen(false);
            }}
            className="flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900/50 px-4 py-2.5 text-sm text-slate-300 transition-colors hover:border-slate-700 hover:bg-slate-800"
          >
            Sort by: {SORT_OPTIONS.find((o) => o.value === sortBy)?.label}
            <ChevronDown className="h-4 w-4 text-slate-500" />
          </button>
          <AnimatePresence>
            {sortOpen && (
              <motion.div
                initial={{ opacity: 0, y: 8, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.95 }}
                className="absolute left-0 top-full z-20 mt-2 w-52 overflow-hidden rounded-xl border border-slate-800 bg-[#0F172A] shadow-2xl"
              >
                <div className="p-1.5">
                  {SORT_OPTIONS.map((opt) => (
                    <button
                      key={opt.value}
                      onClick={() => {
                        onSortChange(opt.value);
                        setSortOpen(false);
                      }}
                      className={cn(
                        "flex w-full items-center rounded-lg px-3 py-2 text-sm transition-colors",
                        sortBy === opt.value
                          ? "bg-emerald-500/10 text-emerald-400"
                          : "text-slate-300 hover:bg-slate-800 hover:text-white"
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

      <div className="flex items-center gap-1 rounded-xl border border-slate-800 bg-slate-900/50 p-1">
        <button
          onClick={() => onViewModeChange("grid")}
          className={cn(
            "flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-all",
            viewMode === "grid"
              ? "bg-emerald-500/10 text-emerald-400"
              : "text-slate-400 hover:text-white"
          )}
        >
          <LayoutGrid className="h-4 w-4" />
          Grid
        </button>
        <button
          onClick={() => onViewModeChange("table")}
          className={cn(
            "flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-all",
            viewMode === "table"
              ? "bg-emerald-500/10 text-emerald-400"
              : "text-slate-400 hover:text-white"
          )}
        >
          <List className="h-4 w-4" />
          Table
        </button>
      </div>
    </div>
  );
}
