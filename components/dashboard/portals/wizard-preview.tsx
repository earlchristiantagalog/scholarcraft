"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Monitor, Smartphone, Globe, Calendar, Users, Award } from "lucide-react";
import { useWizard } from "./wizard-context";
import { cn } from "@/lib/utils";

export function WizardPreview() {
  const { data } = useWizard();
  const { step1, step2, step3, step4 } = data;
  const [viewMode, setViewMode] = useState<"desktop" | "mobile">("desktop");

  const maxRecipients = (() => {
    const budget = parseFloat(step4.totalBudget);
    const perStudent = parseFloat(step4.awardPerStudent);
    if (budget > 0 && perStudent > 0) return Math.floor(budget / perStudent);
    return null;
  })();

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between border-b border-slate-800 px-4 py-3">
        <span className="text-xs font-semibold text-slate-400">Live Preview</span>
        <div className="flex items-center gap-1 rounded-lg border border-slate-800 bg-slate-900/50 p-0.5">
          <button
            onClick={() => setViewMode("desktop")}
            className={cn(
              "flex items-center gap-1.5 rounded-md px-2.5 py-1 text-[11px] font-medium transition-colors",
              viewMode === "desktop"
                ? "bg-emerald-500/10 text-emerald-400"
                : "text-slate-500 hover:text-slate-300"
            )}
          >
            <Monitor className="h-3 w-3" />
            Desktop
          </button>
          <button
            onClick={() => setViewMode("mobile")}
            className={cn(
              "flex items-center gap-1.5 rounded-md px-2.5 py-1 text-[11px] font-medium transition-colors",
              viewMode === "mobile"
                ? "bg-emerald-500/10 text-emerald-400"
                : "text-slate-500 hover:text-slate-300"
            )}
          >
            <Smartphone className="h-3 w-3" />
            Mobile
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        <motion.div
          layout
          className={cn(
            "mx-auto overflow-hidden rounded-xl border border-slate-800 bg-[#0F172A]",
            viewMode === "mobile" ? "max-w-[220px]" : "max-w-full"
          )}
        >
          {/* Preview Header */}
          <div
            className="h-24 relative"
            style={{
              background: `linear-gradient(135deg, ${step1.primaryColor}33 0%, ${step1.primaryColor}11 100%)`,
            }}
          >
            <div className="absolute inset-0 flex items-center justify-center">
              <div
                className="h-10 w-10 rounded-xl"
                style={{ backgroundColor: `${step1.primaryColor}22` }}
              />
            </div>
          </div>

          <div className="p-3 space-y-2.5">
            {/* Category + Status */}
            <div className="flex items-center gap-1.5">
              {step1.category && (
                <span className="rounded-full bg-slate-800 px-2 py-0.5 text-[9px] font-medium text-slate-300">
                  {step1.category}
                </span>
              )}
              <span className="flex items-center gap-1 rounded-full bg-emerald-500/10 px-2 py-0.5 text-[9px] font-semibold text-emerald-400">
                <span className="h-1 w-1 rounded-full bg-emerald-400 animate-pulse" />
                Live
              </span>
            </div>

            {/* Title */}
            <h3 className="text-[11px] font-bold text-white leading-snug">
              {step1.name || "Your Scholarship Name"}
            </h3>

            {/* Domain */}
            {step1.slug && (
              <div className="flex items-center gap-1 text-[9px] text-slate-500">
                <Globe className="h-2.5 w-2.5" />
                grants.edu/{step1.slug}
              </div>
            )}

            {/* Description */}
            <p className="text-[9px] leading-relaxed text-slate-400 line-clamp-3">
              {step1.description || "Scholarship description will appear here..."}
            </p>

            {/* Budget */}
            {step4.totalBudget && (
              <div className="rounded-lg bg-slate-800/50 p-2">
                <div className="flex items-center justify-between text-[9px]">
                  <span className="text-slate-500">Budget</span>
                  <span className="font-semibold text-white">
                    ${parseFloat(step4.totalBudget).toLocaleString()}
                  </span>
                </div>
                {step4.awardPerStudent && (
                  <div className="mt-1 flex items-center justify-between text-[9px]">
                    <span className="text-slate-500">Per Award</span>
                    <span className="text-emerald-400">
                      ${parseFloat(step4.awardPerStudent).toLocaleString()}
                    </span>
                  </div>
                )}
                {maxRecipients !== null && (
                  <div className="mt-1 flex items-center gap-1 text-[9px] text-slate-500">
                    <Users className="h-2.5 w-2.5" />
                    Up to {maxRecipients} recipients
                  </div>
                )}
              </div>
            )}

            {/* Eligibility */}
            {step2.targetMajors.length > 0 && (
              <div>
                <p className="mb-1 text-[9px] font-semibold text-slate-300">Eligibility</p>
                <div className="flex flex-wrap gap-1">
                  {step2.targetMajors.slice(0, 3).map((m) => (
                    <span
                      key={m}
                      className="rounded bg-slate-800 px-1.5 py-0.5 text-[8px] text-slate-400"
                    >
                      {m}
                    </span>
                  ))}
                  {step2.targetMajors.length > 3 && (
                    <span className="text-[8px] text-slate-500">
                      +{step2.targetMajors.length - 3} more
                    </span>
                  )}
                </div>
              </div>
            )}

            {step2.minGpaEnabled && (
              <div className="flex items-center gap-1 text-[9px] text-slate-400">
                <Award className="h-2.5 w-2.5" />
                Min GPA: {step2.minGpa}
              </div>
            )}

            {/* Deadlines */}
            {step4.closingDate && (
              <div className="flex items-center gap-1 text-[9px] text-slate-400">
                <Calendar className="h-2.5 w-2.5" />
                Deadline:{" "}
                {new Date(step4.closingDate).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                })}
              </div>
            )}

            {/* Form Preview */}
            <div className="rounded-lg border border-slate-800 bg-slate-900/50 p-2 space-y-1.5">
              <p className="text-[9px] font-semibold text-slate-300">Application Form</p>
              {step3.basicInfo && (
                <div className="h-4 rounded bg-slate-800/50" />
              )}
              {step3.statementEnabled && (
                <div className="h-8 rounded bg-slate-800/50" />
              )}
              {step3.customFields.map((f) => (
                <div key={f.id} className="h-3 rounded bg-slate-800/30" />
              ))}
              <button
                className="w-full rounded py-1 text-[9px] font-semibold text-white"
                style={{ backgroundColor: step1.primaryColor }}
              >
                Apply Now
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
