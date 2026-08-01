"use client";

import { motion } from "framer-motion";
import { FileText, GraduationCap, Paperclip } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Application } from "./app-data";
import { KANBAN_COLUMNS, STATUS_CONFIG } from "./app-data";

interface KanbanBoardProps {
  applications: Application[];
  blindMode: boolean;
  onSelectApplicant: (app: Application) => void;
}

export function KanbanBoard({
  applications,
  blindMode,
  onSelectApplicant,
}: KanbanBoardProps) {
  return (
    <div className="flex gap-4 overflow-x-auto pb-4">
      {KANBAN_COLUMNS.map((col) => {
        const colApps = applications.filter((a) => a.status === col.status);
        const config = STATUS_CONFIG[col.status];

        return (
          <div key={col.status} className="min-w-[280px] flex-1">
            <div className={cn("mb-3 flex items-center gap-2 border-b-2 pb-3", col.color)}>
              <span className={cn("h-2 w-2 rounded-full", config.dotColor)} />
              <span className="text-sm font-semibold text-white">{col.label}</span>
              <span className="ml-auto rounded-full bg-slate-800 px-2 py-0.5 text-[11px] font-medium text-slate-400">
                {colApps.length}
              </span>
            </div>

            <div className="space-y-3">
              {colApps.map((app, i) => (
                <motion.div
                  key={app.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => onSelectApplicant(app)}
                  className="cursor-pointer rounded-xl border border-slate-800/80 bg-slate-900/80 p-4 transition-all hover:border-emerald-500/40 hover:shadow-lg hover:shadow-slate-950/50"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-2">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-800 text-xs font-semibold text-slate-300">
                        {blindMode
                          ? `#${app.id.slice(-4)}`
                          : app.applicantName.split(" ").map((n) => n[0]).join("")}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-white">
                          {blindMode ? `Applicant #${app.id.slice(-4)}` : app.applicantName}
                        </p>
                        <p className="text-[11px] text-slate-500">
                          {blindMode ? "Hidden" : app.major}
                        </p>
                      </div>
                    </div>
                    {app.aiScore !== null && (
                      <span
                        className={cn(
                          "rounded-full px-2 py-0.5 text-[10px] font-bold",
                          app.aiScore >= 85
                            ? "bg-emerald-500/10 text-emerald-400"
                            : "bg-amber-500/10 text-amber-400"
                        )}
                      >
                        {app.aiScore}%
                      </span>
                    )}
                  </div>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    <span className="inline-flex items-center gap-1 rounded bg-slate-800/80 px-2 py-0.5 text-[10px] text-slate-400">
                      <GraduationCap className="h-3 w-3" />
                      GPA {app.gpa}
                    </span>
                    {app.reviewerScore && (
                      <span className="inline-flex items-center gap-1 rounded bg-slate-800/80 px-2 py-0.5 text-[10px] text-slate-400">
                        <FileText className="h-3 w-3" />
                        Score {app.reviewerScore}
                      </span>
                    )}
                    {app.hasTranscript && app.hasLetters && (
                      <span className="inline-flex items-center gap-1 rounded bg-slate-800/80 px-2 py-0.5 text-[10px] text-slate-400">
                        <Paperclip className="h-3 w-3" />
                        Docs
                      </span>
                    )}
                  </div>

                  <div className="mt-3 flex items-center justify-between">
                    <span className="text-[10px] text-slate-600">
                      {app.portalName.length > 18
                        ? app.portalName.slice(0, 18) + "…"
                        : app.portalName}
                    </span>
                    <span className="text-[10px] text-slate-600">
                      {new Date(app.submittedAt).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                      })}
                    </span>
                  </div>
                </motion.div>
              ))}

              {colApps.length === 0 && (
                <div className="rounded-xl border border-dashed border-slate-800 px-4 py-8 text-center">
                  <p className="text-xs text-slate-600">No applications</p>
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
