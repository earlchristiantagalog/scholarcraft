"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X, CheckCircle, XCircle, Award, FileText, Clock,
  Star, MessageSquare, Shield, Download,
  ZoomIn,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { Application } from "./app-data";
import { STATUS_CONFIG } from "./app-data";

interface ReviewDrawerProps {
  application: Application | null;
  onClose: () => void;
  blindMode: boolean;
}

type ReviewTab = "overview" | "scoring" | "audit";

const TABS: { id: ReviewTab; label: string; icon: React.ElementType }[] = [
  { id: "overview", label: "Submission Overview", icon: FileText },
  { id: "scoring", label: "Reviewer Scoring", icon: Star },
  { id: "audit", label: "Activity & Audit Trail", icon: Clock },
];

export function ReviewDrawer({ application, onClose, blindMode }: ReviewDrawerProps) {
  const [activeTab, setActiveTab] = useState<ReviewTab>("overview");
  const [rubric, setRubric] = useState({ academic: 0, leadership: 0, financial: 0 });
  const [comment, setComment] = useState("");

  if (!application) return null;

  const app = application;
  const statusConfig = STATUS_CONFIG[app.status];
  const totalRubric = rubric.academic + rubric.leadership + rubric.financial;

  return (
    <AnimatePresence>
      {app && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 bottom-0 z-50 flex w-full max-w-2xl flex-col border-l border-slate-800 bg-[#020617]"
          >
            {/* Header */}
            <div className="flex items-start justify-between border-b border-slate-800 px-6 py-4">
              <div>
                <div className="flex items-center gap-3">
                  <h2 className="text-lg font-semibold text-white">
                    {blindMode ? `Applicant #${app.id.slice(-4)}` : app.applicantName}
                  </h2>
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
                </div>
                <p className="mt-1 text-sm text-slate-400">
                  {blindMode ? "Hidden" : `${app.email} · ${app.university}`}
                </p>
                <span className="mt-1 inline-block rounded-full bg-slate-800 px-2.5 py-0.5 text-[11px] font-medium text-slate-400">
                  {app.portalName}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button className="flex items-center gap-1.5 rounded-lg bg-emerald-500 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-emerald-600">
                  <Award className="h-3.5 w-3.5" />
                  Award Grant
                </button>
                <button className="flex items-center gap-1.5 rounded-lg border border-rose-500/30 bg-rose-500/10 px-3 py-1.5 text-xs font-semibold text-rose-400 transition-colors hover:bg-rose-500/20">
                  <XCircle className="h-3.5 w-3.5" />
                  Reject
                </button>
                <button
                  onClick={onClose}
                  className="rounded-lg p-2 text-slate-400 transition-colors hover:bg-slate-800 hover:text-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Tabs */}
            <div className="flex border-b border-slate-800">
              {TABS.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    "flex items-center gap-2 border-b-2 px-5 py-3 text-sm font-medium transition-colors",
                    activeTab === tab.id
                      ? "border-emerald-500 text-emerald-400"
                      : "border-transparent text-slate-500 hover:text-slate-300"
                  )}
                >
                  <tab.icon className="h-4 w-4" />
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-6">
              {activeTab === "overview" && (
                <div className="space-y-6">
                  {/* Eligibility Checks */}
                  <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5">
                    <h4 className="mb-3 text-sm font-semibold text-white flex items-center gap-2">
                      <Shield className="h-4 w-4 text-emerald-400" />
                      Eligibility Checks
                    </h4>
                    <div className="grid grid-cols-2 gap-3">
                      {[
                        { label: "GPA Requirement", passed: app.eligibilityChecks.gpa, detail: `${app.gpa} GPA` },
                        { label: "Major / Field", passed: app.eligibilityChecks.major, detail: app.major },
                        { label: "Residency", passed: app.eligibilityChecks.residency, detail: app.demographics.country },
                        { label: "Financial Need", passed: app.eligibilityChecks.financial, detail: app.demographics.income },
                      ].map((check) => (
                        <div
                          key={check.label}
                          className={cn(
                            "flex items-center gap-3 rounded-xl border px-3 py-2.5",
                            check.passed
                              ? "border-emerald-500/20 bg-emerald-500/5"
                              : "border-rose-500/20 bg-rose-500/5"
                          )}
                        >
                          {check.passed ? (
                            <CheckCircle className="h-4 w-4 shrink-0 text-emerald-400" />
                          ) : (
                            <XCircle className="h-4 w-4 shrink-0 text-rose-400" />
                          )}
                          <div>
                            <p className="text-xs font-medium text-white">{check.label}</p>
                            <p className="text-[10px] text-slate-500">{check.detail}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* AI Summary */}
                  {app.aiScore !== null && (
                    <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5">
                      <h4 className="mb-3 text-sm font-semibold text-white">AI Screening Summary</h4>
                      <div className="flex items-center gap-3 mb-3">
                        <div className={cn(
                          "flex h-12 w-12 items-center justify-center rounded-xl text-lg font-bold",
                          app.aiScore >= 85 ? "bg-emerald-500/10 text-emerald-400" : "bg-amber-500/10 text-amber-400"
                        )}>
                          {app.aiScore}%
                        </div>
                        <div>
                          <p className="text-sm font-medium text-white">Match Score</p>
                          <p className="text-xs text-slate-500">
                            {app.aiScore >= 85 ? "Strong candidate" : "Moderate match"}
                          </p>
                        </div>
                      </div>
                      {app.aiFlag && (
                        <div className="rounded-lg bg-orange-500/5 border border-orange-500/20 px-3 py-2">
                          <p className="text-xs text-orange-400">⚠ {app.aiFlag}</p>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Essay */}
                  <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5">
                    <h4 className="mb-3 text-sm font-semibold text-white">Statement of Purpose</h4>
                    <p className="text-sm leading-relaxed text-slate-300">
                      {app.essayExcerpt}
                    </p>
                    <div className="mt-3 flex items-center gap-4 text-[11px] text-slate-500">
                      <span className="flex items-center gap-1">
                        <Shield className="h-3 w-3 text-emerald-400" />
                        Plagiarism Check: Clean (98% Original)
                      </span>
                    </div>
                  </div>

                  {/* Documents */}
                  <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5">
                    <h4 className="mb-3 text-sm font-semibold text-white">Attachments</h4>
                    <div className="space-y-2">
                      {[
                        { name: "Academic Transcript", has: app.hasTranscript, type: "PDF" },
                        { name: "Letters of Recommendation", has: app.hasLetters, type: `${app.reviewCount} letters` },
                      ].map((doc) => (
                        <div
                          key={doc.name}
                          className={cn(
                            "flex items-center justify-between rounded-xl border px-4 py-3",
                            doc.has
                              ? "border-slate-800 bg-slate-950/50"
                              : "border-dashed border-slate-800 bg-transparent"
                          )}
                        >
                          <div className="flex items-center gap-3">
                            <FileText className={cn("h-5 w-5", doc.has ? "text-emerald-400" : "text-slate-600")} />
                            <div>
                              <p className="text-sm text-white">{doc.name}</p>
                              <p className="text-[11px] text-slate-500">{doc.has ? doc.type : "Not submitted"}</p>
                            </div>
                          </div>
                          {doc.has && (
                            <div className="flex items-center gap-2">
                              <button className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white">
                                <ZoomIn className="h-4 w-4" />
                              </button>
                              <button className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white">
                                <Download className="h-4 w-4" />
                              </button>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "scoring" && (
                <div className="space-y-6">
                  <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5">
                    <h4 className="mb-4 text-sm font-semibold text-white">Scoring Rubric</h4>
                    <div className="space-y-5">
                      {[
                        { key: "academic" as const, label: "Academic Merit", max: 40 },
                        { key: "leadership" as const, label: "Leadership & Impact", max: 30 },
                        { key: "financial" as const, label: "Financial Need", max: 30 },
                      ].map((item) => (
                        <div key={item.key}>
                          <div className="flex items-center justify-between mb-1.5">
                            <label className="text-sm text-slate-300">{item.label}</label>
                            <span className="text-sm font-semibold text-white">
                              {rubric[item.key]}/{item.max}
                            </span>
                          </div>
                          <input
                            type="range"
                            min={0}
                            max={item.max}
                            value={rubric[item.key]}
                            onChange={(e) =>
                              setRubric({ ...rubric, [item.key]: parseInt(e.target.value) })
                            }
                            className="w-full h-2 rounded-full appearance-none cursor-pointer bg-slate-800 accent-emerald-500"
                          />
                        </div>
                      ))}
                    </div>
                    <div className="mt-4 flex items-center justify-between rounded-xl bg-slate-950/50 px-4 py-3">
                      <span className="text-sm font-medium text-slate-400">Total Score</span>
                      <span className={cn(
                        "text-lg font-bold",
                        totalRubric >= 80 ? "text-emerald-400" : totalRubric >= 60 ? "text-amber-400" : "text-slate-400"
                      )}>
                        {totalRubric}/100
                      </span>
                    </div>
                  </div>

                  {/* Previous Scores */}
                  <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5">
                    <h4 className="mb-3 text-sm font-semibold text-white">Previous Evaluator Scores</h4>
                    <div className="space-y-2">
                      {app.scoringRubric.academic > 0 && (
                        <div className="flex items-center justify-between rounded-xl bg-slate-950/50 px-4 py-2.5">
                          <div className="flex items-center gap-2">
                            <div className="h-7 w-7 rounded-full bg-slate-800 flex items-center justify-center text-[10px] font-bold text-slate-300">SC</div>
                            <span className="text-sm text-white">Dr. Sarah Chen</span>
                          </div>
                          <span className="text-sm font-semibold text-emerald-400">
                            {app.scoringRubric.academic + app.scoringRubric.leadership + app.scoringRubric.financial}/100
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Comments */}
                  <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5">
                    <h4 className="mb-3 text-sm font-semibold text-white flex items-center gap-2">
                      <MessageSquare className="h-4 w-4" />
                      Evaluator Comments
                    </h4>
                    <div className="space-y-3">
                      {app.reviewerComments.map((c, i) => (
                        <div key={i} className="rounded-xl bg-slate-950/50 px-4 py-3">
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-medium text-white">{c.author}</span>
                            <span className="text-[10px] text-slate-600">
                              {new Date(c.time).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                            </span>
                          </div>
                          <p className="mt-1 text-sm text-slate-300">{c.text}</p>
                        </div>
                      ))}
                    </div>
                    <div className="mt-4">
                      <textarea
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                        placeholder="Add your evaluation comments..."
                        rows={3}
                        className="w-full rounded-xl border border-slate-800 bg-slate-950 px-4 py-2.5 text-sm text-white placeholder-slate-600 outline-none transition-colors focus:border-emerald-500/50 resize-none"
                      />
                      <button className="mt-2 rounded-xl bg-emerald-500 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-600">
                        Submit Score & Comment
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "audit" && (
                <div className="space-y-4">
                  <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5">
                    <h4 className="mb-4 text-sm font-semibold text-white flex items-center gap-2">
                      <Clock className="h-4 w-4" />
                      Activity Timeline
                    </h4>
                    <div className="relative ml-3 border-l-2 border-slate-800 space-y-6 pl-6">
                      {app.activityLog.map((entry, i) => (
                        <div key={i} className="relative">
                          <div className="absolute -left-[31px] top-1 h-3 w-3 rounded-full border-2 border-slate-800 bg-slate-900" />
                          <p className="text-sm text-white">{entry.action}</p>
                          <div className="mt-0.5 flex items-center gap-2 text-[11px] text-slate-500">
                            <span>{entry.actor}</span>
                            <span>·</span>
                            <span>
                              {new Date(entry.time).toLocaleDateString("en-US", {
                                month: "short",
                                day: "numeric",
                                hour: "numeric",
                                minute: "2-digit",
                              })}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
