"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X, ArrowLeft, ArrowRight, Rocket, Save, CheckCircle,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { WizardProvider, useWizard } from "./wizard-context";
import { STEP_LABELS } from "./wizard-data";
import { WizardStep1 } from "./wizard-step-1";
import { WizardStep2 } from "./wizard-step-2";
import { WizardStep3 } from "./wizard-step-3";
import { WizardStep4 } from "./wizard-step-4";
import { WizardPreview } from "./wizard-preview";

interface CreateWizardProps {
  open: boolean;
  onClose: () => void;
}

function WizardInner({ onClose }: { onClose: () => void }) {
  const { step, direction, nextStep, prevStep, isLastStep, validateStep, setStep, data } = useWizard();
  const [saved, setSaved] = useState(false);
  const [showExitPrompt, setShowExitPrompt] = useState(false);
  const [launching, setLaunching] = useState(false);

  const handleSaveDraft = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleLaunch = useCallback(() => {
    if (!validateStep(4)) return;
    setLaunching(true);
    setTimeout(() => {
      onClose();
      setLaunching(false);
    }, 3000);
  }, [validateStep, onClose]);

  const handleClose = () => {
    setShowExitPrompt(true);
  };

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 200 : -200,
      opacity: 0,
    }),
    center: { x: 0, opacity: 1 },
    exit: (dir: number) => ({
      x: dir > 0 ? -200 : 200,
      opacity: 0,
    }),
  };

  const progressPercent = (step / 4) * 100;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="flex h-[90vh] w-full max-w-7xl flex-col rounded-2xl border border-slate-800 bg-[#020617] shadow-2xl"
      >
        {/* Stepper Header */}
        <div className="shrink-0 border-b border-slate-800">
          <div className="flex items-center justify-between px-6 py-4">
            <div className="flex items-center gap-4">
              <h2 className="text-lg font-semibold text-white">
                Create Scholarship Portal
              </h2>
              {saved && (
                <motion.span
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="flex items-center gap-1.5 text-sm text-emerald-400"
                >
                  <CheckCircle className="h-4 w-4" />
                  Saved
                </motion.span>
              )}
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={handleSaveDraft}
                className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-slate-400 transition-colors hover:bg-slate-800 hover:text-white"
              >
                <Save className="h-4 w-4" />
                Save as Draft
              </button>
              <button
                onClick={handleClose}
                className="rounded-lg p-2 text-slate-400 transition-colors hover:bg-slate-800 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>

          <div className="px-6 pb-4">
            <div className="flex items-center gap-1">
              {STEP_LABELS.map((s) => (
                <button
                  key={s.step}
                  onClick={() => {
                    if (s.step <= step) {
                      if (s.step < step || validateStep(step)) {
                        setStep(s.step);
                      }
                    }
                  }}
                  className={cn(
                    "flex-1 rounded-lg px-3 py-2 text-center text-xs font-medium transition-all",
                    step === s.step
                      ? "bg-emerald-500/10 text-emerald-400"
                      : s.step < step
                        ? "text-slate-400 hover:text-slate-300"
                        : "text-slate-600"
                  )}
                >
                  <span className="hidden sm:inline">{s.label}</span>
                  <span className="sm:hidden">{s.step}</span>
                </button>
              ))}
            </div>
            <div className="mt-3 h-1 overflow-hidden rounded-full bg-slate-800">
              <motion.div
                className="h-full rounded-full bg-emerald-500"
                initial={{ width: 0 }}
                animate={{ width: `${progressPercent}%` }}
                transition={{ duration: 0.4, ease: "easeOut" }}
              />
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="flex min-h-0 flex-1">
          <div className="min-h-0 flex-1 overflow-y-auto">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={step}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.25, ease: "easeInOut" }}
                className="p-6"
              >
                {step === 1 && <WizardStep1 />}
                {step === 2 && <WizardStep2 />}
                {step === 3 && <WizardStep3 />}
                {step === 4 && <WizardStep4 />}
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="hidden w-[380px] shrink-0 border-l border-slate-800 lg:block">
            <WizardPreview />
          </div>
        </div>

        {/* Footer Navigation */}
        <div className="shrink-0 flex items-center justify-between border-t border-slate-800 px-6 py-4">
          <button
            onClick={prevStep}
            disabled={step === 1}
            className={cn(
              "flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-medium transition-all",
              step === 1
                ? "cursor-not-allowed text-slate-600"
                : "border border-slate-800 bg-slate-900/50 text-slate-300 hover:bg-slate-800"
            )}
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </button>

          <div className="flex items-center gap-3">
            <button className="rounded-xl px-4 py-2.5 text-sm font-medium text-slate-400 transition-colors hover:bg-slate-800 hover:text-white">
              Preview Fullsite
            </button>
            {isLastStep ? (
              <button
                onClick={handleLaunch}
                disabled={launching}
                className="flex items-center gap-2 rounded-xl bg-emerald-500 px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-emerald-500/20 transition-all hover:bg-emerald-600 hover:shadow-xl disabled:opacity-50"
              >
                {launching ? (
                  <>
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      className="h-4 w-4 rounded-full border-2 border-white/30 border-t-white"
                    />
                    Launching...
                  </>
                ) : (
                  <>
                    <Rocket className="h-4 w-4" />
                    Launch Scholarship Portal
                  </>
                )}
              </button>
            ) : (
              <button
                onClick={nextStep}
                className="flex items-center gap-2 rounded-xl bg-emerald-500 px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-emerald-500/20 transition-all hover:bg-emerald-600 hover:shadow-xl"
              >
                Continue
                <ArrowRight className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      </motion.div>

      {/* Exit Prompt */}
      <AnimatePresence>
        {showExitPrompt && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="mx-4 w-full max-w-md rounded-2xl border border-slate-800 bg-[#0F172A] p-6 shadow-2xl"
            >
              <h3 className="text-lg font-semibold text-white">Exit Wizard?</h3>
              <p className="mt-2 text-sm text-slate-400">
                Your progress will be saved as a draft. You can resume editing
                this portal later.
              </p>
              <div className="mt-6 flex items-center justify-end gap-3">
                <button
                  onClick={() => setShowExitPrompt(false)}
                  className="rounded-xl border border-slate-800 bg-slate-900/50 px-4 py-2.5 text-sm font-medium text-slate-300 hover:bg-slate-800"
                >
                  Continue Editing
                </button>
                <button
                  onClick={onClose}
                  className="rounded-xl bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-600"
                >
                  Save & Exit
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Launch Success Toast */}
      <AnimatePresence>
        {launching && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-8 left-1/2 z-[70] -translate-x-1/2"
          >
            <div className="flex items-center gap-3 rounded-xl border border-emerald-500/20 bg-[#0F172A] px-5 py-3 shadow-2xl shadow-emerald-500/10">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              >
                <Rocket className="h-5 w-5 text-emerald-400" />
              </motion.div>
              <div>
                <p className="text-sm font-medium text-white">Portal Launched!</p>
                <p className="text-xs text-slate-400">
                  Your portal is now live at grants.edu/
                  {data.step1.slug || "your-portal"}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function CreateWizard({ open, onClose }: CreateWizardProps) {
  return (
    <AnimatePresence>
      {open && (
        <WizardProvider>
          <WizardInner onClose={onClose} />
        </WizardProvider>
      )}
    </AnimatePresence>
  );
}
