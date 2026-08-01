"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Plus, Trash2, X } from "lucide-react";
import { useWizard } from "./wizard-context";
import { MAJOR_OPTIONS, COUNTRY_OPTIONS } from "./wizard-data";
import { cn } from "@/lib/utils";

export function WizardStep2() {
  const { data, updateStep2, errors } = useWizard();
  const { step2 } = data;

  const addMajor = (major: string) => {
    if (major && !step2.targetMajors.includes(major)) {
      updateStep2({ targetMajors: [...step2.targetMajors, major] });
    }
  };

  const removeMajor = (major: string) => {
    updateStep2({ targetMajors: step2.targetMajors.filter((m) => m !== major) });
  };

  const addRule = () => {
    const newRule = {
      id: Date.now().toString(),
      field: "",
      operator: "equals",
      value: "",
    };
    updateStep2({ customRules: [...step2.customRules, newRule] });
  };

  const updateRule = (id: string, patch: Partial<typeof step2.customRules[0]>) => {
    updateStep2({
      customRules: step2.customRules.map((r) =>
        r.id === id ? { ...r, ...patch } : r
      ),
    });
  };

  const removeRule = (id: string) => {
    updateStep2({ customRules: step2.customRules.filter((r) => r.id !== id) });
  };

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-white">Eligibility Criteria & Smart Logic</h3>
        <p className="mt-1 text-sm text-slate-400">
          Set hard filters and conditional rules to automatically qualify or disqualify applicants.
        </p>
      </div>

      <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6 space-y-6">
        <h4 className="text-sm font-semibold text-white">Hard Eligibility Filters</h4>

        {/* GPA Toggle */}
        <div className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-950/50 px-4 py-3">
          <div>
            <p className="text-sm font-medium text-white">Minimum GPA Requirement</p>
            <p className="text-xs text-slate-500">Require a minimum cumulative GPA</p>
          </div>
          <div className="flex items-center gap-3">
            {step2.minGpaEnabled && (
              <input
                type="number"
                step="0.1"
                min="0"
                max="4"
                value={step2.minGpa}
                onChange={(e) => updateStep2({ minGpa: e.target.value })}
                className={cn(
                  "w-20 rounded-lg border bg-slate-900 px-3 py-1.5 text-center text-sm text-white outline-none transition-colors",
                  errors.minGpa
                    ? "border-red-500/80"
                    : "border-slate-800 focus:border-emerald-500"
                )}
              />
            )}
            <button
              onClick={() => updateStep2({ minGpaEnabled: !step2.minGpaEnabled })}
              className={cn(
                "relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full transition-colors duration-200",
                step2.minGpaEnabled ? "bg-emerald-500" : "bg-slate-700"
              )}
            >
              <span
                className={cn(
                  "inline-block h-5 w-5 transform rounded-full bg-white shadow-sm transition-transform duration-200",
                  step2.minGpaEnabled
                    ? "translate-x-5 translate-y-0.5"
                    : "translate-x-0.5 translate-y-0.5"
                )}
              />
            </button>
          </div>
        </div>
        {errors.minGpa && <p className="text-xs text-red-400">{errors.minGpa}</p>}

        {/* Target Majors */}
        <div className="rounded-xl border border-slate-800 bg-slate-950/50 px-4 py-3">
          <p className="text-sm font-medium text-white">Target Majors / Academic Fields</p>
          <p className="text-xs text-slate-500 mb-3">Restrict to specific fields of study</p>
          <div className="flex flex-wrap gap-2 mb-3">
            {step2.targetMajors.map((major) => (
              <span
                key={major}
                className="flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-400"
              >
                {major}
                <button
                  onClick={() => removeMajor(major)}
                  className="rounded-full p-0.5 hover:bg-emerald-500/20"
                >
                  <X className="h-3 w-3" />
                </button>
              </span>
            ))}
          </div>
          <div className="flex flex-wrap gap-1.5">
            {MAJOR_OPTIONS.filter((m) => !step2.targetMajors.includes(m))
              .slice(0, 6)
              .map((major) => (
                <button
                  key={major}
                  onClick={() => addMajor(major)}
                  className="rounded-full border border-slate-800 bg-slate-900 px-3 py-1 text-xs text-slate-400 transition-colors hover:border-emerald-500/50 hover:text-emerald-400"
                >
                  + {major}
                </button>
              ))}
          </div>
        </div>

        {/* Residency */}
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-1.5">
            Geographic / Residency Constraints
          </label>
          <select
            value={step2.residency}
            onChange={(e) => updateStep2({ residency: e.target.value })}
            className="w-full rounded-xl border border-slate-800 bg-slate-950 px-4 py-2.5 text-sm text-white outline-none transition-colors focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/20"
          >
            <option value="" className="bg-slate-950">No restriction</option>
            {COUNTRY_OPTIONS.map((c) => (
              <option key={c} value={c} className="bg-slate-950">{c}</option>
            ))}
          </select>
        </div>

        {/* Financial Need */}
        <div className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-950/50 px-4 py-3">
          <div>
            <p className="text-sm font-medium text-white">Financial Need Threshold</p>
            <p className="text-xs text-slate-500">Set an income ceiling for need-based eligibility</p>
          </div>
          <div className="flex items-center gap-3">
            {step2.financialNeedEnabled && (
              <div className="flex items-center rounded-lg border border-slate-800 bg-slate-900">
                <span className="pl-3 text-sm text-slate-500">$</span>
                <input
                  type="number"
                  value={step2.incomeCeiling}
                  onChange={(e) => updateStep2({ incomeCeiling: e.target.value })}
                  placeholder="75,000"
                  className={cn(
                    "w-24 bg-transparent px-2 py-1.5 text-sm text-white outline-none",
                    errors.incomeCeiling && "placeholder:text-red-400/50"
                  )}
                />
              </div>
            )}
            <button
              onClick={() => updateStep2({ financialNeedEnabled: !step2.financialNeedEnabled })}
              className={cn(
                "relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full transition-colors duration-200",
                step2.financialNeedEnabled ? "bg-emerald-500" : "bg-slate-700"
              )}
            >
              <span
                className={cn(
                  "inline-block h-5 w-5 transform rounded-full bg-white shadow-sm transition-transform duration-200",
                  step2.financialNeedEnabled
                    ? "translate-x-5 translate-y-0.5"
                    : "translate-x-0.5 translate-y-0.5"
                )}
              />
            </button>
          </div>
        </div>
        {errors.incomeCeiling && <p className="text-xs text-red-400">{errors.incomeCeiling}</p>}
      </div>

      {/* Conditional Rules */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h4 className="text-sm font-semibold text-white">Conditional Qualification Rules</h4>
            <p className="text-xs text-slate-500">Add dynamic if/then logic for applicant screening</p>
          </div>
          <button
            onClick={addRule}
            className="flex items-center gap-1.5 rounded-lg bg-emerald-500/10 px-3 py-1.5 text-xs font-medium text-emerald-400 transition-colors hover:bg-emerald-500/20"
          >
            <Plus className="h-3.5 w-3.5" />
            Add Custom Rule
          </button>
        </div>

        <AnimatePresence>
          {step2.customRules.map((rule) => (
            <motion.div
              key={rule.id}
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden"
            >
              <div className="flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-950/50 p-3">
                <span className="shrink-0 text-xs font-medium text-slate-500">IF</span>
                <select
                  value={rule.field}
                  onChange={(e) => updateRule(rule.id, { field: e.target.value })}
                  className="flex-1 rounded-lg border border-slate-800 bg-slate-900 px-2 py-1.5 text-xs text-white outline-none"
                >
                  <option value="" className="bg-slate-900">Select field</option>
                  <option value="grade_level" className="bg-slate-900">Grade Level</option>
                  <option value="major" className="bg-slate-900">Major</option>
                  <option value="gpa" className="bg-slate-900">GPA</option>
                  <option value="residency" className="bg-slate-900">Residency</option>
                </select>
                <select
                  value={rule.operator}
                  onChange={(e) => updateRule(rule.id, { operator: e.target.value })}
                  className="w-24 rounded-lg border border-slate-800 bg-slate-900 px-2 py-1.5 text-xs text-white outline-none"
                >
                  <option value="equals" className="bg-slate-900">equals</option>
                  <option value="not_equals" className="bg-slate-900">not equals</option>
                  <option value="contains" className="bg-slate-900">contains</option>
                  <option value="gte" className="bg-slate-900">≥</option>
                  <option value="lte" className="bg-slate-900">≤</option>
                </select>
                <input
                  type="text"
                  value={rule.value}
                  onChange={(e) => updateRule(rule.id, { value: e.target.value })}
                  placeholder="Value"
                  className="w-28 rounded-lg border border-slate-800 bg-slate-900 px-2 py-1.5 text-xs text-white outline-none"
                />
                <span className="shrink-0 text-xs font-medium text-slate-500">THEN</span>
                <span className="flex-1 truncate text-xs text-slate-400">
                  Require additional document
                </span>
                <button
                  onClick={() => removeRule(rule.id)}
                  className="shrink-0 rounded p-1 text-slate-500 transition-colors hover:bg-red-500/10 hover:text-red-400"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {step2.customRules.length === 0 && (
          <div className="rounded-xl border border-dashed border-slate-800 px-6 py-8 text-center">
            <p className="text-sm text-slate-500">
              No custom rules yet. Click &quot;Add Custom Rule&quot; to create conditional logic.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
