"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Calendar, Copy, Check, MoreVertical,
  Eye, Pencil, BarChart3, Copy as DuplicateIcon, Trash2,
  FileText, Settings,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { Portal } from "./portal-data";
import { STATUS_CONFIG } from "./portal-data";

interface PortalCardProps {
  portal: Portal;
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

export function PortalCard({ portal, onQuickSettings }: PortalCardProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const statusConfig = STATUS_CONFIG[portal.status];
  const days = daysUntil(portal.deadline);
  const budgetPercent = Math.round(
    (portal.allocatedBudget / portal.totalBudget) * 100
  );
  const appPercent = Math.round(
    (portal.currentApplications / portal.maxApplications) * 100
  );

  const copyLink = () => {
    navigator.clipboard.writeText(`https://${portal.domain}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const actions = [
    { icon: Pencil, label: "Edit Builder" },
    { icon: Eye, label: "Preview Live Site" },
    { icon: Copy, label: "Copy Application Link", onClick: copyLink },
    { icon: BarChart3, label: "View Analytics" },
    { icon: DuplicateIcon, label: "Duplicate" },
    { icon: Settings, label: "Quick Settings", onClick: () => onQuickSettings(portal) },
    { icon: Trash2, label: "Delete", destructive: true },
  ];

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10, scale: 0.95 }}
      whileHover={{ y: -4 }}
      className="group relative flex flex-col rounded-2xl border border-slate-800/80 bg-slate-900/80 transition-all duration-200 hover:border-emerald-500/40 hover:shadow-xl hover:shadow-slate-950/50"
    >
      <div className="flex items-start justify-between p-5 pb-0">
        <div className="flex items-center gap-2">
          <span className="rounded-full bg-slate-800 px-2.5 py-1 text-[11px] font-medium text-slate-300">
            {portal.category}
          </span>
          <span
            className={cn(
              "flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold",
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
        </div>

        <div className="relative">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="rounded-lg p-1.5 text-slate-500 transition-colors hover:bg-slate-800 hover:text-slate-300"
          >
            <MoreVertical className="h-4 w-4" />
          </button>
          <AnimatePresence>
            {menuOpen && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: -4 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: -4 }}
                className="absolute right-0 top-full z-30 mt-1 w-56 overflow-hidden rounded-xl border border-slate-800 bg-[#0F172A] shadow-2xl"
                onMouseLeave={() => setMenuOpen(false)}
              >
                <div className="p-1.5">
                  {actions.map((action, i) => (
                    <button
                      key={i}
                      onClick={() => {
                        action.onClick?.();
                        setMenuOpen(false);
                      }}
                      className={cn(
                        "flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors",
                        action.destructive
                          ? "text-red-400 hover:bg-red-500/10"
                          : "text-slate-300 hover:bg-slate-800 hover:text-white"
                      )}
                    >
                      <action.icon className="h-4 w-4 shrink-0" />
                      {action.label}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-base font-semibold text-white leading-snug">
          {portal.name}
        </h3>
        <div className="mt-1.5 flex items-center gap-2">
          <span className="truncate text-xs text-slate-500">{portal.domain}</span>
          <button
            onClick={copyLink}
            className="shrink-0 rounded p-0.5 text-slate-500 transition-colors hover:text-emerald-400"
            title="Copy link"
          >
            {copied ? (
              <Check className="h-3.5 w-3.5 text-emerald-400" />
            ) : (
              <Copy className="h-3.5 w-3.5" />
            )}
          </button>
        </div>

        <div className="mt-4 space-y-3">
          <div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-500">
                {formatCurrency(portal.allocatedBudget)} allocated
              </span>
              <span className="text-slate-400">
                {formatCurrency(portal.totalBudget)} total pool
              </span>
            </div>
            <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-slate-800">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${budgetPercent}%` }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-emerald-400"
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-500">
                {portal.currentApplications.toLocaleString()} /{" "}
                {portal.maxApplications.toLocaleString()} applications
              </span>
              <span className="text-slate-400">{appPercent}%</span>
            </div>
            <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-slate-800">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${appPercent}%` }}
                transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
                className="h-full rounded-full bg-emerald-500"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-slate-800/80 px-5 py-3">
        <div className="flex items-center gap-1.5 text-xs text-slate-500">
          <Calendar className="h-3.5 w-3.5" />
          <span>
            Deadline:{" "}
            {new Date(portal.deadline).toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
              year: "numeric",
            })}
          </span>
          {days > 0 && (
            <span className="text-slate-400">({days} days left)</span>
          )}
        </div>

        <div className="flex items-center gap-1">
          <button className="rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-400 transition-colors hover:bg-slate-800 hover:text-white">
            <FileText className="mr-1 inline h-3.5 w-3.5" />
            Submissions ({portal.currentApplications})
          </button>
          <button
            onClick={() => onQuickSettings(portal)}
            className="rounded-lg bg-emerald-500/10 px-2.5 py-1.5 text-xs font-medium text-emerald-400 transition-colors hover:bg-emerald-500/20"
          >
            <Settings className="mr-1 inline h-3.5 w-3.5" />
            Quick Settings
          </button>
        </div>
      </div>
    </motion.div>
  );
}
