"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  MoreHorizontal, Eye, Pencil, Share2, Pause,
  Clock, CheckCircle2, XCircle
} from "lucide-react";
import { cn } from "@/lib/utils";

const portals = [
  {
    name: "STEM Leaders Grant 2026",
    category: "Merit-Based",
    categoryColor: "bg-blue-500/10 text-blue-400",
    applicants: 340,
    maxApplicants: 500,
    pending: 12,
    approved: 85,
    rejected: 10,
    deadline: "12 days left",
    deadlineColor: "text-amber-400",
    status: "active",
  },
  {
    name: "First-Gen Scholars Program",
    category: "Need-Based",
    categoryColor: "bg-primary/10 text-primary",
    applicants: 210,
    maxApplicants: 300,
    pending: 8,
    approved: 62,
    rejected: 5,
    deadline: "21 days left",
    deadlineColor: "text-primary",
    status: "active",
  },
  {
    name: "Community Impact Scholarship",
    category: "Community",
    categoryColor: "bg-violet-500/10 text-violet-400",
    applicants: 185,
    maxApplicants: 200,
    pending: 3,
    approved: 48,
    rejected: 2,
    deadline: "3 days left",
    deadlineColor: "text-red-400",
    status: "active",
  },
  {
    name: "Emergency Relief Fund Q1",
    category: "Emergency",
    categoryColor: "bg-amber-500/10 text-amber-400",
    applicants: 92,
    maxApplicants: 150,
    pending: 0,
    approved: 78,
    rejected: 14,
    deadline: "Closed",
    deadlineColor: "text-slate-500",
    status: "closed",
  },
];

export function PortalTable() {
  const [openMenu, setOpenMenu] = useState<number | null>(null);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="rounded-2xl border border-slate-800 bg-slate-900/80 overflow-hidden"
    >
      <div className="flex items-center justify-between border-b border-slate-800 px-6 py-4">
        <span className="text-sm font-semibold text-white">Active Scholarship Portals</span>
        <a href="#" className="text-xs font-medium text-primary hover:text-primary-light transition-colors">
          View All
        </a>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-800">
              <th className="px-6 py-3 text-left text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                Portal Name
              </th>
              <th className="px-6 py-3 text-left text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                Applicants
              </th>
              <th className="px-6 py-3 text-left text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                Review Status
              </th>
              <th className="px-6 py-3 text-left text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                Deadline
              </th>
              <th className="px-6 py-3 text-right text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {portals.map((portal, i) => (
              <tr
                key={i}
                className="border-b border-slate-800/50 transition-colors hover:bg-slate-800/30"
              >
                <td className="px-6 py-4">
                  <div>
                    <span className="text-sm font-semibold text-white">{portal.name}</span>
                    <span className={cn("ml-2 rounded-full px-2 py-0.5 text-[10px] font-semibold", portal.categoryColor)}>
                      {portal.category}
                    </span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs text-slate-400">
                          {portal.applicants} / {portal.maxApplicants}
                        </span>
                      </div>
                      <div className="h-1.5 w-24 rounded-full bg-slate-800">
                        <div
                          className="h-1.5 rounded-full bg-primary"
                          style={{ width: `${(portal.applicants / portal.maxApplicants) * 100}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-1 text-[10px] text-amber-400">
                      <Clock className="h-3 w-3" />
                      {portal.pending}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[10px] text-primary">
                      <CheckCircle2 className="h-3 w-3" />
                      {portal.approved}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[10px] text-red-400">
                      <XCircle className="h-3 w-3" />
                      {portal.rejected}
                    </span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className={cn("text-xs font-medium", portal.deadlineColor)}>
                    {portal.deadline}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="relative inline-block">
                    <button
                      onClick={() => setOpenMenu(openMenu === i ? null : i)}
                      className="rounded-lg p-1.5 text-slate-500 transition-colors hover:bg-slate-800 hover:text-white"
                    >
                      <MoreHorizontal className="h-4 w-4" />
                    </button>
                    {openMenu === i && (
                      <div className="absolute right-0 top-full mt-1 w-48 rounded-xl border border-slate-800 bg-[#0F172A] shadow-2xl z-10 overflow-hidden">
                        <div className="p-1.5">
                          {[
                            { icon: Pencil, label: "Edit Portal" },
                            { icon: Eye, label: "View Applicants" },
                            { icon: Share2, label: "Share Link" },
                            { icon: Pause, label: "Pause Submissions" },
                          ].map((action) => (
                            <button
                              key={action.label}
                              onClick={() => setOpenMenu(null)}
                              className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-xs text-slate-300 transition-colors hover:bg-slate-800 hover:text-white"
                            >
                              <action.icon className="h-3.5 w-3.5 text-slate-500" />
                              {action.label}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
}
