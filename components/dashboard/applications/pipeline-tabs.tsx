"use client";

import { motion } from "framer-motion";
import {
  Inbox, Eye, Star, CheckCircle, XCircle, AlertTriangle,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { ApplicationStatus } from "./app-data";

interface PipelineStatusTabsProps {
  activeStatus: ApplicationStatus | "all";
  onStatusChange: (s: ApplicationStatus | "all") => void;
  counts: Record<ApplicationStatus | "all", number>;
}

const TABS: {
  value: ApplicationStatus | "all";
  label: string;
  icon: React.ElementType;
}[] = [
  { value: "all", label: "All Applications", icon: Inbox },
  { value: "new", label: "New / Unread", icon: Inbox },
  { value: "review", label: "Under Review", icon: Eye },
  { value: "shortlisted", label: "Shortlisted", icon: Star },
  { value: "awarded", label: "Awarded / Approved", icon: CheckCircle },
  { value: "rejected", label: "Ineligible / Rejected", icon: XCircle },
  { value: "flagged", label: "Flagged by AI", icon: AlertTriangle },
];

const STATUS_COLORS: Record<ApplicationStatus | "all", string> = {
  all: "bg-slate-400",
  new: "bg-blue-400",
  review: "bg-amber-400",
  shortlisted: "bg-purple-400",
  awarded: "bg-emerald-400",
  rejected: "bg-rose-400",
  flagged: "bg-orange-400",
};

export function PipelineStatusTabs({
  activeStatus,
  onStatusChange,
  counts,
}: PipelineStatusTabsProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {TABS.map((tab) => {
        const isActive = activeStatus === tab.value;
        return (
          <button
            key={tab.value}
            onClick={() => onStatusChange(tab.value)}
            className={cn(
              "relative flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-all",
              isActive
                ? "bg-emerald-500/10 text-emerald-400"
                : "bg-slate-900/50 text-slate-400 hover:bg-slate-800/50 hover:text-slate-300"
            )}
          >
            {isActive && (
              <motion.div
                layoutId="app-status-bg"
                className="absolute inset-0 rounded-full bg-emerald-500/10"
                transition={{ type: "spring", bounce: 0.2, duration: 0.4 }}
              />
            )}
            <span className="relative flex items-center gap-2">
              <span className={cn("h-2 w-2 rounded-full", STATUS_COLORS[tab.value])} />
              <span className="hidden sm:inline">{tab.label}</span>
              <span
                className={cn(
                  "rounded-full px-2 py-0.5 text-[11px] font-semibold",
                  isActive
                    ? "bg-emerald-500/20 text-emerald-300"
                    : "bg-slate-800 text-slate-500"
                )}
              >
                {counts[tab.value].toLocaleString()}
              </span>
            </span>
          </button>
        );
      })}
    </div>
  );
}
