"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MoreVertical, Eye, Pencil, BarChart3, Trash2,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { Portal } from "./portal-data";
import { STATUS_CONFIG } from "./portal-data";

interface PortalTableProps {
  portals: Portal[];
  onQuickSettings: (portal: Portal) => void;
}

function daysUntil(dateStr: string): number {
  const now = new Date();
  const target = new Date(dateStr);
  const diff = Math.ceil((target.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
  return Math.max(0, diff);
}

function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);
}

function PortalRow({
  portal,
  onQuickSettings,
  menuOpen,
  onToggleMenu,
}: {
  portal: Portal;
  onQuickSettings: (p: Portal) => void;
  menuOpen: boolean;
  onToggleMenu: () => void;
}) {
  const [intakeEnabled, setIntakeEnabled] = useState(portal.status === "live");
  const statusConfig = STATUS_CONFIG[portal.status];
  const days = daysUntil(portal.deadline);

  return (
    <motion.tr
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="group transition-colors hover:bg-slate-800/20"
    >
      <td className="px-5 py-4">
        <div>
          <p className="text-sm font-medium text-white">{portal.name}</p>
          <p className="mt-0.5 text-xs text-slate-500">{portal.domain}</p>
        </div>
        <span className="mt-1 inline-block rounded-full bg-slate-800 px-2 py-0.5 text-[10px] font-medium text-slate-400">
          {portal.category}
        </span>
      </td>
      <td className="px-5 py-4">
        <span
          className={cn(
            "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold",
            statusConfig.bgColor,
            statusConfig.color
          )}
        >
          <span
            className={cn(
              "h-1.5 w-1.5 rounded-full",
              statusConfig.dotColor,
              portal.status === "live" && "animate-pulse"
            )}
          />
          {statusConfig.label}
        </span>
      </td>
      <td className="px-5 py-4">
        <div className="text-sm text-white">
          {portal.currentApplications.toLocaleString()} submitted
        </div>
        {portal.unreadApplications > 0 && (
          <div className="mt-0.5 text-xs text-amber-400">
            {portal.unreadApplications} unread
          </div>
        )}
      </td>
      <td className="px-5 py-4">
        <div className="text-sm text-white">
          {formatCurrency(portal.allocatedBudget)}
        </div>
        <div className="mt-0.5 text-xs text-slate-500">
          of {formatCurrency(portal.totalBudget)}
        </div>
      </td>
      <td className="px-5 py-4">
        <div className="text-sm text-white">
          {new Date(portal.deadline).toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
          })}
        </div>
        {days > 0 && (
          <div className="mt-0.5 text-xs text-slate-500">
            {days} days left
          </div>
        )}
      </td>
      <td className="px-5 py-4">
        <button
          onClick={() => setIntakeEnabled(!intakeEnabled)}
          className={cn(
            "relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full transition-colors duration-200",
            intakeEnabled ? "bg-emerald-500" : "bg-slate-700"
          )}
        >
          <span
            className={cn(
              "inline-block h-4 w-4 transform rounded-full bg-white shadow-sm transition-transform duration-200",
              intakeEnabled
                ? "translate-x-4 translate-y-0.5"
                : "translate-x-0.5 translate-y-0.5"
            )}
          />
        </button>
      </td>
      <td className="px-5 py-4">
        <div className="flex items-center justify-end gap-2">
          <button
            onClick={() => onQuickSettings(portal)}
            className="rounded-lg bg-emerald-500/10 px-3 py-1.5 text-xs font-medium text-emerald-400 transition-colors hover:bg-emerald-500/20"
          >
            Manage
          </button>
          <div className="relative">
            <button
              onClick={onToggleMenu}
              className="rounded-lg p-1.5 text-slate-500 transition-colors hover:bg-slate-800 hover:text-slate-300"
            >
              <MoreVertical className="h-4 w-4" />
            </button>
            <AnimatePresence>
              {menuOpen && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="absolute right-0 top-full z-30 mt-1 w-48 overflow-hidden rounded-xl border border-slate-800 bg-[#0F172A] shadow-2xl"
                >
                  <div className="p-1.5">
                    {[
                      { icon: Pencil, label: "Edit" },
                      { icon: Eye, label: "Preview" },
                      { icon: BarChart3, label: "Analytics" },
                      { icon: Trash2, label: "Delete", destructive: true },
                    ].map((action, i) => (
                      <button
                        key={i}
                        className={cn(
                          "flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm transition-colors",
                          action.destructive
                            ? "text-red-400 hover:bg-red-500/10"
                            : "text-slate-300 hover:bg-slate-800 hover:text-white"
                        )}
                      >
                        <action.icon className="h-4 w-4" />
                        {action.label}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </td>
    </motion.tr>
  );
}

export function PortalTable({ portals, onQuickSettings }: PortalTableProps) {
  const [openMenu, setOpenMenu] = useState<string | null>(null);

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-800/80 bg-slate-900/80">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-800">
              <th className="px-5 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                Portal Name & Domain
              </th>
              <th className="px-5 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                Status
              </th>
              <th className="px-5 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                Applications
              </th>
              <th className="px-5 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                Budget
              </th>
              <th className="px-5 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                Deadline
              </th>
              <th className="px-5 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                Intake
              </th>
              <th className="px-5 py-3.5 text-right text-xs font-semibold uppercase tracking-wider text-slate-500">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/50">
            {portals.map((portal) => (
              <PortalRow
                key={portal.id}
                portal={portal}
                onQuickSettings={onQuickSettings}
                menuOpen={openMenu === portal.id}
                onToggleMenu={() =>
                  setOpenMenu(openMenu === portal.id ? null : portal.id)
                }
              />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
