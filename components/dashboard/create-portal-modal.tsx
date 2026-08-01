"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, LayoutTemplate, PenTool, ArrowRight, Check } from "lucide-react";
import { cn } from "@/lib/utils";

const steps = [
  { id: 1, label: "Starting Method" },
  { id: 2, label: "Portal Details" },
  { id: 3, label: "Budget" },
];

const templates = [
  { id: "template", label: "Start from Template", icon: LayoutTemplate, desc: "Choose from pre-built scholarship blueprints" },
  { id: "blank", label: "Blank Canvas", icon: PenTool, desc: "Build from scratch with our drag-and-drop builder" },
];

const categories = [
  "Merit-Based Scholarship",
  "Need-Based Grant",
  "Community Foundation",
  "Corporate Diversity Grant",
  "Research Fellowship",
  "Emergency Relief Fund",
];

export function CreatePortalModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [step, setStep] = useState(1);
  const [method, setMethod] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [budget, setBudget] = useState("");

  if (!open) return null;

  return (
    <AnimatePresence>
      {open && (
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
            className="fixed inset-4 z-50 mx-auto my-auto max-w-lg overflow-hidden rounded-2xl border border-slate-800 bg-[#0F172A] shadow-2xl sm:inset-auto sm:top-1/2 sm:left-1/2 sm:-translate-x-1/2 sm:-translate-y-1/2"
          >
            <div className="flex items-center justify-between border-b border-slate-800 px-6 py-4">
              <h3 className="text-sm font-bold text-white">Create New Scholarship Portal</h3>
              <button
                onClick={onClose}
                className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-800 hover:text-white transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex items-center gap-2 px-6 py-4 border-b border-slate-800">
              {steps.map((s, i) => (
                <div key={s.id} className="flex items-center gap-2">
                  <div className={cn(
                    "flex h-6 w-6 items-center justify-center rounded-full text-[10px] font-bold transition-colors",
                    step >= s.id ? "bg-primary text-white" : "bg-slate-800 text-slate-500"
                  )}>
                    {step > s.id ? <Check className="h-3 w-3" /> : s.id}
                  </div>
                  <span className={cn("text-xs", step >= s.id ? "text-white" : "text-slate-500")}>
                    {s.label}
                  </span>
                  {i < steps.length - 1 && <div className="w-8 h-px bg-slate-800 mx-1" />}
                </div>
              ))}
            </div>

            <div className="p-6">
              <AnimatePresence mode="wait">
                {step === 1 && (
                  <motion.div
                    key="step1"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-3"
                  >
                    {templates.map((t) => (
                      <button
                        key={t.id}
                        onClick={() => setMethod(t.id)}
                        className={cn(
                          "flex w-full items-center gap-4 rounded-xl border p-4 text-left transition-all",
                          method === t.id
                            ? "border-primary bg-primary/5"
                            : "border-slate-800 hover:border-slate-700 hover:bg-slate-800/50"
                        )}
                      >
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-800">
                          <t.icon className="h-5 w-5 text-slate-400" />
                        </div>
                        <div>
                          <span className="text-sm font-semibold text-white">{t.label}</span>
                          <span className="block text-xs text-slate-500">{t.desc}</span>
                        </div>
                      </button>
                    ))}
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div
                    key="step2"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-4"
                  >
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-slate-300">Portal Name</label>
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g., STEM Leaders Grant 2026"
                        className="w-full rounded-xl border border-slate-800 bg-slate-900/50 px-4 py-3 text-sm text-white placeholder:text-slate-600 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary/50"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-slate-300">Category</label>
                      <div className="grid grid-cols-2 gap-2">
                        {categories.map((c) => (
                          <button
                            key={c}
                            onClick={() => setCategory(c)}
                            className={cn(
                              "rounded-xl border px-3 py-2.5 text-xs font-medium text-left transition-all",
                              category === c
                                ? "border-primary bg-primary/5 text-primary"
                                : "border-slate-800 text-slate-400 hover:border-slate-700"
                            )}
                          >
                            {c}
                          </button>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}

                {step === 3 && (
                  <motion.div
                    key="step3"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-4"
                  >
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-slate-300">Funding Budget</label>
                      <div className="relative">
                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm text-slate-500">$</span>
                        <input
                          type="text"
                          value={budget}
                          onChange={(e) => setBudget(e.target.value)}
                          placeholder="50,000"
                          className="w-full rounded-xl border border-slate-800 bg-slate-900/50 py-3 pl-8 pr-4 text-sm text-white placeholder:text-slate-600 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary/50"
                        />
                      </div>
                      <p className="mt-2 text-[10px] text-slate-500">
                        This is the total amount available for disbursement across all awards in this portal.
                      </p>
                    </div>

                    <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-4">
                      <span className="text-xs font-semibold text-white block mb-2">Summary</span>
                      <div className="space-y-1.5 text-xs text-slate-400">
                        <div className="flex justify-between">
                          <span>Method</span>
                          <span className="text-white">{method === "template" ? "Template" : "Blank Canvas"}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Portal Name</span>
                          <span className="text-white">{name || "Untitled"}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Category</span>
                          <span className="text-white">{category || "Not selected"}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Budget</span>
                          <span className="text-white">{budget ? `$${budget}` : "Not set"}</span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="flex items-center justify-between border-t border-slate-800 px-6 py-4">
              <button
                onClick={() => step > 1 ? setStep(step - 1) : onClose()}
                className="rounded-xl px-4 py-2.5 text-sm font-medium text-slate-400 hover:text-white transition-colors"
              >
                {step > 1 ? "Back" : "Cancel"}
              </button>
              <button
                onClick={() => step < 3 ? setStep(step + 1) : onClose()}
                className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-primary/20 transition-all hover:bg-primary-dark hover:shadow-xl"
              >
                {step < 3 ? "Next" : "Launch Builder Sandbox"}
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
