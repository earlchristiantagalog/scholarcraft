"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Monitor, Smartphone, User, Users, ArrowRight, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Template } from "./template-data";

export function TemplatePreviewModal({
  template,
  onClose,
}: {
  template: Template | null;
  onClose: () => void;
}) {
  const [device, setDevice] = useState<"desktop" | "mobile">("desktop");
  const [view, setView] = useState<"student" | "reviewer">("student");

  if (!template) return null;

  const Icon = template.icon;

  return (
    <AnimatePresence>
      {template && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed inset-4 z-50 overflow-hidden rounded-2xl border border-border bg-card shadow-2xl sm:inset-8 lg:inset-12"
          >
            <div className="flex h-full flex-col">
              <div className="flex items-center justify-between border-b border-border px-6 py-4">
                <div className="flex items-center gap-3">
                  <div className={cn("flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br", template.gradient, "text-white")}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-foreground">{template.name}</h3>
                    <span className="text-xs text-muted-foreground">{template.category}</span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="hidden sm:flex items-center rounded-lg border border-border bg-muted/50 p-0.5">
                    <button
                      onClick={() => setDevice("desktop")}
                      className={cn(
                        "flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-all",
                        device === "desktop" ? "bg-card text-foreground shadow-sm" : "text-muted-foreground"
                      )}
                    >
                      <Monitor className="h-3.5 w-3.5" />
                      Desktop
                    </button>
                    <button
                      onClick={() => setDevice("mobile")}
                      className={cn(
                        "flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-all",
                        device === "mobile" ? "bg-card text-foreground shadow-sm" : "text-muted-foreground"
                      )}
                    >
                      <Smartphone className="h-3.5 w-3.5" />
                      Mobile
                    </button>
                  </div>

                  <div className="hidden sm:flex items-center rounded-lg border border-border bg-muted/50 p-0.5">
                    <button
                      onClick={() => setView("student")}
                      className={cn(
                        "flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-all",
                        view === "student" ? "bg-card text-foreground shadow-sm" : "text-muted-foreground"
                      )}
                    >
                      <User className="h-3.5 w-3.5" />
                      Student View
                    </button>
                    <button
                      onClick={() => setView("reviewer")}
                      className={cn(
                        "flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-all",
                        view === "reviewer" ? "bg-card text-foreground shadow-sm" : "text-muted-foreground"
                      )}
                    >
                      <Users className="h-3.5 w-3.5" />
                      Reviewer Panel
                    </button>
                  </div>

                  <button
                    onClick={onClose}
                    className="rounded-lg p-2 text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
                    aria-label="Close preview"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
              </div>

              <div className="flex flex-1 overflow-hidden">
                <div className={cn(
                  "flex-1 overflow-y-auto bg-muted/20 p-6 transition-all",
                  device === "mobile" && "flex justify-center"
                )}>
                  <div className={cn(
                    "overflow-hidden rounded-xl border border-border bg-card shadow-lg transition-all",
                    device === "mobile" ? "w-full max-w-sm" : "w-full"
                  )}>
                    <div className={`h-1.5 bg-gradient-to-r ${template.gradient}`} />
                    <div className="p-6">
                      <div className="mb-6">
                        <h4 className="text-lg font-bold text-foreground">{template.name}</h4>
                        <p className="mt-1 text-sm text-muted-foreground">{template.description}</p>
                      </div>

                      {view === "student" ? (
                        <div className="space-y-4">
                          {template.fields.map((field, i) => (
                            <div key={i}>
                              <label className="mb-1.5 block text-xs font-semibold text-foreground">
                                {field}
                              </label>
                              <div className="h-10 rounded-lg border border-border bg-muted/30" />
                            </div>
                          ))}
                          <button className="w-full rounded-xl bg-primary py-3 text-sm font-semibold text-primary-foreground">
                            Submit Application
                          </button>
                        </div>
                      ) : (
                        <div className="space-y-4">
                          <div className="rounded-lg border border-border bg-muted/30 p-4">
                            <span className="text-xs font-semibold text-foreground block mb-2">
                              Scoring Rubric
                            </span>
                            <div className="space-y-2">
                              {template.rubric.map((r) => (
                                <div key={r.criteria} className="flex items-center gap-3">
                                  <span className="flex-1 text-xs text-foreground">{r.criteria}</span>
                                  <div className="h-1.5 w-20 rounded-full bg-muted">
                                    <div className="h-1.5 rounded-full bg-primary" style={{ width: `${r.weight}%` }} />
                                  </div>
                                  <span className="text-[10px] font-semibold text-muted-foreground">{r.weight}%</span>
                                </div>
                              ))}
                            </div>
                          </div>
                          <div className="rounded-lg border border-border bg-muted/30 p-4">
                            <span className="text-xs font-semibold text-foreground block mb-2">
                              Auto-Rules
                            </span>
                            <div className="space-y-2">
                              {template.rules.map((rule, i) => (
                                <div key={i} className="flex items-start gap-2">
                                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
                                  <span className="text-xs text-muted-foreground">{rule}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                <div className="hidden w-80 border-l border-border overflow-y-auto p-6 lg:block">
                  <h4 className="text-sm font-bold text-foreground mb-4">Blueprint Breakdown</h4>

                  <div className="space-y-6">
                    <div>
                      <span className="text-xs font-semibold text-foreground block mb-2">
                        Included Fields ({template.fields.length})
                      </span>
                      <div className="space-y-1.5">
                        {template.fields.map((field, i) => (
                          <div key={i} className="flex items-start gap-2 text-xs text-muted-foreground">
                            <CheckCircle2 className="mt-0.5 h-3 w-3 shrink-0 text-primary" />
                            {field}
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="border-t border-border pt-4">
                      <span className="text-xs font-semibold text-foreground block mb-2">
                        Automated Rules ({template.rules.length})
                      </span>
                      <div className="space-y-1.5">
                        {template.rules.map((rule, i) => (
                          <div key={i} className="flex items-start gap-2 text-xs text-muted-foreground">
                            <CheckCircle2 className="mt-0.5 h-3 w-3 shrink-0 text-primary" />
                            {rule}
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="border-t border-border pt-4">
                      <span className="text-xs font-semibold text-foreground block mb-2">
                        Scoring Rubric
                      </span>
                      <div className="space-y-2">
                        {template.rubric.map((r) => (
                          <div key={r.criteria}>
                            <div className="flex items-center justify-between mb-1">
                              <span className="text-xs text-foreground">{r.criteria}</span>
                              <span className="text-[10px] text-muted-foreground">{r.weight}%</span>
                            </div>
                            <div className="h-1.5 rounded-full bg-muted">
                              <div className="h-1.5 rounded-full bg-primary" style={{ width: `${r.weight}%` }} />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="border-t border-border pt-4">
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <span className="font-semibold text-foreground">{template.stats.institutions}</span>
                        institutions using this template
                      </div>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground mt-1">
                        <span className="font-semibold text-foreground">{template.stats.disbursed}</span>
                        disbursed through this template
                      </div>
                    </div>
                  </div>

                  <button className="mt-6 w-full flex items-center justify-center gap-2 rounded-xl bg-primary py-3 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition-all hover:bg-primary-dark hover:shadow-xl">
                    Use This Template Now
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
