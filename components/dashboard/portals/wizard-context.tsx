"use client";

import { createContext, useContext, useState, useCallback, type ReactNode } from "react";
import {
  type WizardData,
  type WizardStep,
  INITIAL_WIZARD_DATA,
} from "./wizard-data";

interface WizardContextType {
  data: WizardData;
  step: WizardStep;
  direction: 1 | -1;
  errors: Record<string, string>;
  setStep: (s: WizardStep) => void;
  updateStep1: (patch: Partial<WizardData["step1"]>) => void;
  updateStep2: (patch: Partial<WizardData["step2"]>) => void;
  updateStep3: (patch: Partial<WizardData["step3"]>) => void;
  updateStep4: (patch: Partial<WizardData["step4"]>) => void;
  validateStep: (s: WizardStep) => boolean;
  nextStep: () => void;
  prevStep: () => void;
  isLastStep: boolean;
}

const WizardContext = createContext<WizardContextType | null>(null);

export function useWizard() {
  const ctx = useContext(WizardContext);
  if (!ctx) throw new Error("useWizard must be used within WizardProvider");
  return ctx;
}

function validateStep1(data: WizardData["step1"]): Record<string, string> {
  const e: Record<string, string> = {};
  if (!data.name.trim()) e.name = "Scholarship name is required";
  if (!data.category) e.category = "Please select a category";
  if (!data.slug.trim()) e.slug = "URL slug is required";
  if (!data.description.trim()) e.description = "Program description is required";
  return e;
}

function validateStep2(data: WizardData["step2"]): Record<string, string> {
  const e: Record<string, string> = {};
  if (data.minGpaEnabled && (!data.minGpa || parseFloat(data.minGpa) < 0 || parseFloat(data.minGpa) > 4)) {
    e.minGpa = "Enter a valid GPA (0.0 - 4.0)";
  }
  if (data.financialNeedEnabled && !data.incomeCeiling) {
    e.incomeCeiling = "Income ceiling is required when financial need is enabled";
  }
  return e;
}

function validateStep3(data: WizardData["step3"]): Record<string, string> {
  const e: Record<string, string> = {};
  if (data.statementEnabled && (!data.statementWordLimit || parseInt(data.statementWordLimit) < 50)) {
    e.statementWordLimit = "Word limit must be at least 50";
  }
  if (data.recommendationsEnabled && (!data.recommendationCount || parseInt(data.recommendationCount) < 1)) {
    e.recommendationCount = "At least 1 recommendation required";
  }
  return e;
}

function validateStep4(data: WizardData["step4"]): Record<string, string> {
  const e: Record<string, string> = {};
  if (!data.totalBudget) e.totalBudget = "Total budget is required";
  if (!data.awardPerStudent) e.awardPerStudent = "Award amount is required";
  if (!data.openingDate) e.openingDate = "Opening date is required";
  if (!data.closingDate) e.closingDate = "Closing date is required";
  if (data.openingDate && data.closingDate && data.openingDate >= data.closingDate) {
    e.closingDate = "Closing date must be after opening date";
  }
  return e;
}

export function WizardProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<WizardData>(INITIAL_WIZARD_DATA);
  const [step, setStepState] = useState<WizardStep>(1);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const updateStep1 = useCallback((patch: Partial<WizardData["step1"]>) => {
    setData((d) => ({ ...d, step1: { ...d.step1, ...patch } }));
  }, []);

  const updateStep2 = useCallback((patch: Partial<WizardData["step2"]>) => {
    setData((d) => ({ ...d, step2: { ...d.step2, ...patch } }));
  }, []);

  const updateStep3 = useCallback((patch: Partial<WizardData["step3"]>) => {
    setData((d) => ({ ...d, step3: { ...d.step3, ...patch } }));
  }, []);

  const updateStep4 = useCallback((patch: Partial<WizardData["step4"]>) => {
    setData((d) => ({ ...d, step4: { ...d.step4, ...patch } }));
  }, []);

  const validateStep = useCallback(
    (s: WizardStep): boolean => {
      let errs: Record<string, string> = {};
      switch (s) {
        case 1:
          errs = validateStep1(data.step1);
          break;
        case 2:
          errs = validateStep2(data.step2);
          break;
        case 3:
          errs = validateStep3(data.step3);
          break;
        case 4:
          errs = validateStep4(data.step4);
          break;
      }
      setErrors(errs);
      return Object.keys(errs).length === 0;
    },
    [data]
  );

  const setStep = useCallback(
    (s: WizardStep) => {
      setDirection(s > step ? 1 : -1);
      setErrors({});
      setStepState(s);
    },
    [step]
  );

  const nextStep = useCallback(() => {
    if (step < 4 && validateStep(step)) {
      setDirection(1);
      setErrors({});
      setStepState((s) => (s + 1) as WizardStep);
    }
  }, [step, validateStep]);

  const prevStep = useCallback(() => {
    if (step > 1) {
      setDirection(-1);
      setErrors({});
      setStepState((s) => (s - 1) as WizardStep);
    }
  }, [step]);

  return (
    <WizardContext.Provider
      value={{
        data,
        step,
        direction,
        errors,
        setStep,
        updateStep1,
        updateStep2,
        updateStep3,
        updateStep4,
        validateStep,
        nextStep,
        prevStep,
        isLastStep: step === 4,
      }}
    >
      {children}
    </WizardContext.Provider>
  );
}
