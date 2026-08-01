"use client";

import { useMemo } from "react";
import { useWizard } from "./wizard-context";
import { MOCK_REVIEWERS, RUBRIC_OPTIONS } from "./wizard-data";
import { cn } from "@/lib/utils";

export function WizardStep4() {
  const { data, updateStep4, errors } = useWizard();
  const { step4 } = data;

  const maxRecipients = useMemo(() => {
    const budget = parseFloat(step4.totalBudget);
    const perStudent = parseFloat(step4.awardPerStudent);
    if (budget > 0 && perStudent > 0) {
      return Math.floor(budget / perStudent);
    }
    return null;
  }, [step4.totalBudget, step4.awardPerStudent]);

  const toggleReviewer = (id: string) => {
    const current = step4.assignedReviewers;
    updateStep4({
      assignedReviewers: current.includes(id)
        ? current.filter((r) => r !== id)
        : [...current, id],
    });
  };

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-white">
          Budget, Deadlines & Review Board Setup
        </h3>
        <p className="mt-1 text-sm text-slate-400">
          Configure funding details, timelines, and assign your review committee.
        </p>
      </div>

      {/* Budget */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6 space-y-5">
        <h4 className="text-sm font-semibold text-white">Award Budget & Disbursements</h4>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1.5">
              Total Funding Pool <span className="text-red-400">*</span>
            </label>
            <div className="flex items-center rounded-xl border border-slate-800 bg-slate-950">
              <span className="pl-4 text-sm text-slate-500">$</span>
              <input
                type="number"
                value={step4.totalBudget}
                onChange={(e) => updateStep4({ totalBudget: e.target.value })}
                placeholder="50,000"
                className={cn(
                  "flex-1 bg-transparent px-2 py-2.5 text-sm text-white outline-none placeholder:text-slate-600",
                  errors.totalBudget && "placeholder:text-red-400/50"
                )}
              />
            </div>
            {errors.totalBudget && (
              <p className="mt-1 text-xs text-red-400">{errors.totalBudget}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1.5">
              Award Amount per Student <span className="text-red-400">*</span>
            </label>
            <div className="flex items-center rounded-xl border border-slate-800 bg-slate-950">
              <span className="pl-4 text-sm text-slate-500">$</span>
              <input
                type="number"
                value={step4.awardPerStudent}
                onChange={(e) => updateStep4({ awardPerStudent: e.target.value })}
                placeholder="5,000"
                className={cn(
                  "flex-1 bg-transparent px-2 py-2.5 text-sm text-white outline-none placeholder:text-slate-600",
                  errors.awardPerStudent && "placeholder:text-red-400/50"
                )}
              />
            </div>
            {errors.awardPerStudent && (
              <p className="mt-1 text-xs text-red-400">{errors.awardPerStudent}</p>
            )}
          </div>
        </div>

        {maxRecipients !== null && (
          <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/5 px-4 py-3">
            <p className="text-sm text-emerald-400">
              Maximum Recipients:{" "}
              <span className="font-semibold">{maxRecipients} Students</span>
            </p>
          </div>
        )}

        <div>
          <label className="block text-sm font-medium text-slate-300 mb-1.5">
            Application Cap (Optional)
          </label>
          <input
            type="number"
            value={step4.applicationCap}
            onChange={(e) => updateStep4({ applicationCap: e.target.value })}
            placeholder="300"
            className="w-full rounded-xl border border-slate-800 bg-slate-950 px-4 py-2.5 text-sm text-white placeholder-slate-600 outline-none transition-colors focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/20"
          />
          <p className="mt-1 text-xs text-slate-500">
            Portal auto-closes when this limit is reached
          </p>
        </div>
      </div>

      {/* Timelines */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6 space-y-5">
        <h4 className="text-sm font-semibold text-white">Important Timelines</h4>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1.5">
              Opening Date <span className="text-red-400">*</span>
            </label>
            <input
              type="date"
              value={step4.openingDate}
              onChange={(e) => updateStep4({ openingDate: e.target.value })}
              className={cn(
                "w-full rounded-xl border bg-slate-950 px-4 py-2.5 text-sm text-white outline-none transition-colors focus:ring-1",
                errors.openingDate
                  ? "border-red-500/80 focus:border-red-500 focus:ring-red-500/20"
                  : "border-slate-800 focus:border-emerald-500 focus:ring-emerald-500/20"
              )}
            />
            {errors.openingDate && (
              <p className="mt-1 text-xs text-red-400">{errors.openingDate}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1.5">
              Closing Deadline <span className="text-red-400">*</span>
            </label>
            <input
              type="date"
              value={step4.closingDate}
              onChange={(e) => updateStep4({ closingDate: e.target.value })}
              className={cn(
                "w-full rounded-xl border bg-slate-950 px-4 py-2.5 text-sm text-white outline-none transition-colors focus:ring-1",
                errors.closingDate
                  ? "border-red-500/80 focus:border-red-500 focus:ring-red-500/20"
                  : "border-slate-800 focus:border-emerald-500 focus:ring-emerald-500/20"
              )}
            />
            {errors.closingDate && (
              <p className="mt-1 text-xs text-red-400">{errors.closingDate}</p>
            )}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-300 mb-1.5">
            Review Phase Deadline
          </label>
          <input
            type="date"
            value={step4.reviewDeadline}
            onChange={(e) => updateStep4({ reviewDeadline: e.target.value })}
            className="w-full rounded-xl border border-slate-800 bg-slate-950 px-4 py-2.5 text-sm text-white outline-none transition-colors focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/20"
          />
          <p className="mt-1 text-xs text-slate-500">
            Deadline for committee scoring completion
          </p>
        </div>
      </div>

      {/* Reviewers */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6 space-y-4">
        <h4 className="text-sm font-semibold text-white">Assign Review Committee</h4>

        <div className="space-y-2">
          {MOCK_REVIEWERS.map((reviewer) => {
            const assigned = step4.assignedReviewers.includes(reviewer.id);
            return (
              <div
                key={reviewer.id}
                className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-950/50 px-4 py-3"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-800 text-xs font-semibold text-slate-300">
                    {reviewer.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white">{reviewer.name}</p>
                    <p className="text-xs text-slate-500">{reviewer.email}</p>
                  </div>
                </div>
                <button
                  onClick={() => toggleReviewer(reviewer.id)}
                  className={cn(
                    "rounded-lg px-3 py-1.5 text-xs font-medium transition-colors",
                    assigned
                      ? "bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20"
                      : "bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-white"
                  )}
                >
                  {assigned ? "Assigned" : "Assign"}
                </button>
              </div>
            );
          })}
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-300 mb-1.5">
            Scoring Rubric
          </label>
          <div className="space-y-2">
            {RUBRIC_OPTIONS.map((opt) => (
              <label
                key={opt.value}
                className={cn(
                  "flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 transition-colors",
                  step4.scoringRubric === opt.value
                    ? "border-emerald-500/50 bg-emerald-500/5"
                    : "border-slate-800 bg-slate-950/50 hover:border-slate-700"
                )}
              >
                <input
                  type="radio"
                  name="rubric"
                  value={opt.value}
                  checked={step4.scoringRubric === opt.value}
                  onChange={(e) => updateStep4({ scoringRubric: e.target.value })}
                  className="h-4 w-4 border-slate-700 bg-slate-900 text-emerald-500 focus:ring-emerald-500/20"
                />
                <span className="text-sm text-white">{opt.label}</span>
              </label>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
