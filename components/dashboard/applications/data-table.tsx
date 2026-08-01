"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import {
  ChevronUp, ChevronDown, MoreVertical, Eye, Award, XCircle,
  BarChart3, FileText, ExternalLink,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { Application } from "./app-data";
import { STATUS_CONFIG } from "./app-data";

interface DataTableProps {
  applications: Application[];
  blindMode: boolean;
  selectedIds: string[];
  onToggleSelect: (id: string) => void;
  onToggleAll: () => void;
  onSelectApplicant: (app: Application) => void;
}

type SortKey = "name" | "gpa" | "aiScore" | "reviewerScore" | "submittedAt" | "status";
type SortDir = "asc" | "desc";

export function DataTable({
  applications,
  blindMode,
  selectedIds,
  onToggleSelect,
  onToggleAll,
  onSelectApplicant,
}: DataTableProps) {
  const [sortKey, setSortKey] = useState<SortKey>("submittedAt");
  const [sortDir, setSortDir] = useState<SortDir>("desc");
  const [openMenu, setOpenMenu] = useState<string | null>(null);

  const sorted = useMemo(() => {
    const result = [...applications];
    result.sort((a, b) => {
      let cmp = 0;
      switch (sortKey) {
        case "name":
          cmp = a.applicantName.localeCompare(b.applicantName);
          break;
        case "gpa":
          cmp = a.gpa - b.gpa;
          break;
        case "aiScore":
          cmp = (a.aiScore ?? 0) - (b.aiScore ?? 0);
          break;
        case "reviewerScore":
          cmp = (a.reviewerScore ?? 0) - (b.reviewerScore ?? 0);
          break;
        case "submittedAt":
          cmp = new Date(a.submittedAt).getTime() - new Date(b.submittedAt).getTime();
          break;
        case "status":
          cmp = a.status.localeCompare(b.status);
          break;
      }
      return sortDir === "asc" ? cmp : -cmp;
    });
    return result;
  }, [applications, sortKey, sortDir]);

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDir(sortDir === "asc" ? "desc" : "asc");
    } else {
      setSortKey(key);
      setSortDir("desc");
    }
  };

  const allSelected = sorted.length > 0 && sorted.every((a) => selectedIds.includes(a.id));
  const SortIcon = ({ col }: { col: SortKey }) => {
    if (sortKey !== col) return <ChevronDown className="h-3 w-3 text-slate-600" />;
    return sortDir === "asc" ? (
      <ChevronUp className="h-3 w-3 text-emerald-400" />
    ) : (
      <ChevronDown className="h-3 w-3 text-emerald-400" />
    );
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-800/80 bg-slate-900/80">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-800">
              <th className="w-12 px-4 py-3">
                <input
                  type="checkbox"
                  checked={allSelected}
                  onChange={onToggleAll}
                  className="h-4 w-4 rounded border-slate-700 bg-slate-900 text-emerald-500 focus:ring-emerald-500/20"
                />
              </th>
              {[
                { key: "name" as SortKey, label: "Applicant" },
                { key: "status" as SortKey, label: "Portal" },
                { key: "aiScore" as SortKey, label: "AI Score" },
                { key: "reviewerScore" as SortKey, label: "Review Score" },
                { key: "submittedAt" as SortKey, label: "Submitted" },
                { key: "status" as SortKey, label: "Status" },
              ].map((col) => (
                <th
                  key={col.key + col.label}
                  className="px-4 py-3 text-left"
                >
                  <button
                    onClick={() => toggleSort(col.key)}
                    className="flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-slate-500 hover:text-slate-300"
                  >
                    {col.label}
                    <SortIcon col={col.key} />
                  </button>
                </th>
              ))}
              <th className="w-20 px-4 py-3 text-right text-xs font-semibold uppercase tracking-wider text-slate-500">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/50">
            {sorted.map((app) => {
              const statusConfig = STATUS_CONFIG[app.status];
              const selected = selectedIds.includes(app.id);

              return (
                <motion.tr
                  key={app.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className={cn(
                    "group cursor-pointer transition-colors",
                    selected ? "bg-emerald-500/5" : "hover:bg-slate-800/40"
                  )}
                  onClick={() => onSelectApplicant(app)}
                >
                  <td className="px-4 py-3" onClick={(e) => e.stopPropagation()}>
                    <input
                      type="checkbox"
                      checked={selected}
                      onChange={() => onToggleSelect(app.id)}
                      className="h-4 w-4 rounded border-slate-700 bg-slate-900 text-emerald-500 focus:ring-emerald-500/20"
                    />
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-800 text-xs font-semibold text-slate-300">
                        {blindMode
                          ? `#${app.id.slice(-4)}`
                          : app.applicantName.split(" ").map((n) => n[0]).join("")}
                      </div>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-white">
                          {blindMode ? `Applicant #${app.id.slice(-4)}` : app.applicantName}
                        </p>
                        <p className="truncate text-xs text-slate-500">
                          {blindMode ? "Hidden" : `${app.major} · ${app.university}`}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className="inline-block rounded-full bg-slate-800 px-2.5 py-1 text-[11px] font-medium text-slate-300">
                      {app.portalName.length > 20
                        ? app.portalName.slice(0, 20) + "…"
                        : app.portalName}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    {app.aiScore !== null ? (
                      <span
                        className={cn(
                          "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold",
                          app.aiScore >= 85
                            ? "bg-emerald-500/10 text-emerald-400"
                            : app.aiScore >= 70
                              ? "bg-amber-500/10 text-amber-400"
                              : "bg-rose-500/10 text-rose-400"
                        )}
                      >
                        {app.aiScore}% Match
                      </span>
                    ) : (
                      <span className="text-xs text-slate-600">—</span>
                    )}
                    {app.aiFlag && (
                      <p className="mt-1 text-[10px] text-orange-400">{app.aiFlag}</p>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    {app.reviewerScore !== null ? (
                      <div className="flex items-center gap-2">
                        <div className="h-8 w-8 rounded-full border-2 border-emerald-500/30 flex items-center justify-center">
                          <span className="text-[10px] font-bold text-emerald-400">
                            {app.reviewerScore}
                          </span>
                        </div>
                        <span className="text-[10px] text-slate-500">
                          {app.reviewCount} reviewer{app.reviewCount > 1 ? "s" : ""}
                        </span>
                      </div>
                    ) : (
                      <span className="text-xs text-slate-600">Pending</span>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <span className="text-xs text-slate-400">
                      {new Date(app.submittedAt).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                      })}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={cn(
                        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold",
                        statusConfig.bgColor,
                        statusConfig.color,
                        statusConfig.borderColor
                      )}
                    >
                      <span className={cn("h-1.5 w-1.5 rounded-full", statusConfig.dotColor)} />
                      {statusConfig.label}
                    </span>
                  </td>
                  <td className="px-4 py-3" onClick={(e) => e.stopPropagation()}>
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => onSelectApplicant(app)}
                        className="rounded-lg bg-emerald-500/10 px-3 py-1.5 text-xs font-medium text-emerald-400 transition-colors hover:bg-emerald-500/20"
                      >
                        Review
                      </button>
                      <div className="relative">
                        <button
                          onClick={() => setOpenMenu(openMenu === app.id ? null : app.id)}
                          className="rounded-lg p-1.5 text-slate-500 transition-colors hover:bg-slate-800 hover:text-slate-300"
                        >
                          <MoreVertical className="h-4 w-4" />
                        </button>
                        {openMenu === app.id && (
                          <div
                            className="absolute right-0 top-full z-30 mt-1 w-44 overflow-hidden rounded-xl border border-slate-800 bg-[#0F172A] shadow-2xl"
                            onMouseLeave={() => setOpenMenu(null)}
                          >
                            <div className="p-1.5">
                              {[
                                { icon: Eye, label: "View Details" },
                                { icon: Award, label: "Award Grant" },
                                { icon: BarChart3, label: "View Analytics" },
                                { icon: FileText, label: "Download PDF" },
                                { icon: ExternalLink, label: "Open in Portal" },
                                { icon: XCircle, label: "Mark Ineligible", destructive: true },
                              ].map((action, i) => (
                                <button
                                  key={i}
                                  onClick={() => setOpenMenu(null)}
                                  className={cn(
                                    "flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm transition-colors",
                                    action.destructive
                                      ? "text-rose-400 hover:bg-rose-500/10"
                                      : "text-slate-300 hover:bg-slate-800 hover:text-white"
                                  )}
                                >
                                  <action.icon className="h-4 w-4" />
                                  {action.label}
                                </button>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </td>
                </motion.tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
