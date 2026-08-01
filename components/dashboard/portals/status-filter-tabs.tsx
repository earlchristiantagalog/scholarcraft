"use client";

import { motion } from "framer-motion";
import { Globe, FileText, AlertCircle, Archive } from "lucide-react";
import { cn } from "@/lib/utils";
import type { PortalStatus } from "./portal-data";
import { STATUS_CONFIG } from "./portal-data";

interface StatusFilterTabsProps {
  activeStatus: PortalStatus | "all";
  onStatusChange: (s: PortalStatus | "all") => void;
  counts: Record<PortalStatus | "all", number>;
}

const TABS: {
  value: PortalStatus | "all";
  label: string;
  icon: React.ElementType;
}[] = [
  { value: "all", label: "All Portals", icon: Globe },
  { value: "live", label: "Live & Accepting", icon: Globe },
  { value: "review", label: "Under Review", icon: AlertCircle },
  { value: "draft", label: "Drafts", icon: FileText },
  { value: "closed", label: "Closed / Awarded", icon: Archive },
];

export function StatusFilterTabs({
  activeStatus,
  onStatusChange,
  counts,
}: StatusFilterTabsProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {TABS.map((tab) => {
        const isActive = activeStatus === tab.value;
        const config = tab.value !== "all" ? STATUS_CONFIG[tab.value] : null;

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
                layoutId="status-tab-bg"
                className="absolute inset-0 rounded-full bg-emerald-500/10"
                transition={{ type: "spring", bounce: 0.2, duration: 0.4 }}
              />
            )}
            <span className="relative flex items-center gap-2">
              {config ? (
                <span className={cn("h-2 w-2 rounded-full", config.dotColor)} />
              ) : (
                <tab.icon className="h-4 w-4" />
              )}
              {tab.label}
              <span
                className={cn(
                  "ml-1 rounded-full px-2 py-0.5 text-[11px] font-semibold",
                  isActive
                    ? "bg-emerald-500/20 text-emerald-300"
                    : "bg-slate-800 text-slate-500"
                )}
              >
                {counts[tab.value]}
              </span>
            </span>
          </button>
        );
      })}
    </div>
  );
}
