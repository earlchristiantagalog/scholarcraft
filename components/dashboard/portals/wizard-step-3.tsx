"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Plus, Trash2, GripVertical, Type, AlignLeft, List,
  Upload, Calendar,
} from "lucide-react";
import { useWizard } from "./wizard-context";
import { type FieldType, type CustomField } from "./wizard-data";
import { cn } from "@/lib/utils";

const FIELD_TYPES: { value: FieldType; label: string; icon: React.ElementType }[] = [
  { value: "short_text", label: "Short Text", icon: Type },
  { value: "long_text", label: "Long Text", icon: AlignLeft },
  { value: "multiple_choice", label: "Multiple Choice", icon: List },
  { value: "file_upload", label: "File Upload", icon: Upload },
  { value: "date", label: "Date Picker", icon: Calendar },
];

export function WizardStep3() {
  const { data, updateStep3, errors } = useWizard();
  const { step3 } = data;
  const [newFieldType, setNewFieldType] = useState<FieldType>("short_text");

  const addCustomField = () => {
    const newField: CustomField = {
      id: Date.now().toString(),
      label: "",
      type: newFieldType,
      required: false,
      anonymize: false,
      options: newFieldType === "multiple_choice" ? ["", ""] : undefined,
    };
    updateStep3({ customFields: [...step3.customFields, newField] });
  };

  const updateField = (id: string, patch: Partial<CustomField>) => {
    updateStep3({
      customFields: step3.customFields.map((f) =>
        f.id === id ? { ...f, ...patch } : f
      ),
    });
  };

  const removeField = (id: string) => {
    updateStep3({ customFields: step3.customFields.filter((f) => f.id !== id) });
  };

  const addOption = (fieldId: string) => {
    const field = step3.customFields.find((f) => f.id === fieldId);
    if (field && field.options) {
      updateField(fieldId, { options: [...field.options, ""] });
    }
  };

  const updateOption = (fieldId: string, index: number, value: string) => {
    const field = step3.customFields.find((f) => f.id === fieldId);
    if (field && field.options) {
      const newOptions = [...field.options];
      newOptions[index] = value;
      updateField(fieldId, { options: newOptions });
    }
  };

  const removeOption = (fieldId: string, index: number) => {
    const field = step3.customFields.find((f) => f.id === fieldId);
    if (field && field.options && field.options.length > 2) {
      updateField(fieldId, { options: field.options.filter((_, i) => i !== index) });
    }
  };

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-white">
          Application Form Builder & Document Requirements
        </h3>
        <p className="mt-1 text-sm text-slate-400">
          Configure standard modules and build custom questions for your application.
        </p>
      </div>

      {/* Standard Modules */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6 space-y-4">
        <h4 className="text-sm font-semibold text-white">Standard Pre-built Modules</h4>

        <label className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-950/50 px-4 py-3 cursor-pointer">
          <div>
            <p className="text-sm font-medium text-white">Basic Applicant Demographic Info</p>
            <p className="text-xs text-slate-500">Name, contact details, enrollment status</p>
          </div>
          <input
            type="checkbox"
            checked={step3.basicInfo}
            onChange={(e) => updateStep3({ basicInfo: e.target.checked })}
            className="h-4 w-4 rounded border-slate-700 bg-slate-900 text-emerald-500 focus:ring-emerald-500/20"
          />
        </label>

        <label className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-950/50 px-4 py-3 cursor-pointer">
          <div>
            <p className="text-sm font-medium text-white">Official Academic Transcripts</p>
            <p className="text-xs text-slate-500">PDF upload required from institution</p>
          </div>
          <input
            type="checkbox"
            checked={step3.transcripts}
            onChange={(e) => updateStep3({ transcripts: e.target.checked })}
            className="h-4 w-4 rounded border-slate-700 bg-slate-900 text-emerald-500 focus:ring-emerald-500/20"
          />
        </label>

        <div className="rounded-xl border border-slate-800 bg-slate-950/50 px-4 py-3">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-white">Statement of Purpose / Essay</p>
              <p className="text-xs text-slate-500">Personal statement from the applicant</p>
            </div>
            <input
              type="checkbox"
              checked={step3.statementEnabled}
              onChange={(e) => updateStep3({ statementEnabled: e.target.checked })}
              className="h-4 w-4 rounded border-slate-700 bg-slate-900 text-emerald-500 focus:ring-emerald-500/20"
            />
          </div>
          {step3.statementEnabled && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              className="mt-3 overflow-hidden"
            >
              <div className="flex items-center gap-2">
                <label className="text-xs text-slate-400">Word limit:</label>
                <input
                  type="number"
                  value={step3.statementWordLimit}
                  onChange={(e) => updateStep3({ statementWordLimit: e.target.value })}
                  className={cn(
                    "w-20 rounded-lg border bg-slate-900 px-2 py-1 text-xs text-white outline-none",
                    errors.statementWordLimit ? "border-red-500/80" : "border-slate-800"
                  )}
                />
                <span className="text-xs text-slate-500">words</span>
              </div>
              {errors.statementWordLimit && (
                <p className="mt-1 text-xs text-red-400">{errors.statementWordLimit}</p>
              )}
            </motion.div>
          )}
        </div>

        <div className="rounded-xl border border-slate-800 bg-slate-950/50 px-4 py-3">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-white">Letters of Recommendation</p>
              <p className="text-xs text-slate-500">Reference letters from academic or professional contacts</p>
            </div>
            <input
              type="checkbox"
              checked={step3.recommendationsEnabled}
              onChange={(e) => updateStep3({ recommendationsEnabled: e.target.checked })}
              className="h-4 w-4 rounded border-slate-700 bg-slate-900 text-emerald-500 focus:ring-emerald-500/20"
            />
          </div>
          {step3.recommendationsEnabled && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              className="mt-3 overflow-hidden"
            >
              <div className="flex items-center gap-2">
                <label className="text-xs text-slate-400">Required:</label>
                <input
                  type="number"
                  min="1"
                  max="5"
                  value={step3.recommendationCount}
                  onChange={(e) => updateStep3({ recommendationCount: e.target.value })}
                  className={cn(
                    "w-16 rounded-lg border bg-slate-900 px-2 py-1 text-xs text-white outline-none",
                    errors.recommendationCount ? "border-red-500/80" : "border-slate-800"
                  )}
                />
                <span className="text-xs text-slate-500">references</span>
              </div>
              {errors.recommendationCount && (
                <p className="mt-1 text-xs text-red-400">{errors.recommendationCount}</p>
              )}
            </motion.div>
          )}
        </div>
      </div>

      {/* Custom Fields Builder */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h4 className="text-sm font-semibold text-white">Custom Form Fields</h4>
            <p className="text-xs text-slate-500">Build additional questions for your application</p>
          </div>
          <div className="flex items-center gap-2">
            <select
              value={newFieldType}
              onChange={(e) => setNewFieldType(e.target.value as FieldType)}
              className="rounded-lg border border-slate-800 bg-slate-900 px-2 py-1.5 text-xs text-white outline-none"
            >
              {FIELD_TYPES.map((ft) => (
                <option key={ft.value} value={ft.value} className="bg-slate-900">
                  {ft.label}
                </option>
              ))}
            </select>
            <button
              onClick={addCustomField}
              className="flex items-center gap-1.5 rounded-lg bg-emerald-500/10 px-3 py-1.5 text-xs font-medium text-emerald-400 transition-colors hover:bg-emerald-500/20"
            >
              <Plus className="h-3.5 w-3.5" />
              Add Field
            </button>
          </div>
        </div>

        <AnimatePresence>
          {step3.customFields.map((field) => {
            const typeInfo = FIELD_TYPES.find((ft) => ft.value === field.type);
            return (
              <motion.div
                key={field.id}
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden"
              >
                <div className="rounded-xl border border-slate-800 bg-slate-950/50 p-4 space-y-3">
                  <div className="flex items-center gap-3">
                    <GripVertical className="h-4 w-4 shrink-0 text-slate-600 cursor-grab" />
                    <div className="flex items-center gap-2 rounded-lg bg-slate-800 px-2 py-1">
                      {typeInfo && <typeInfo.icon className="h-3.5 w-3.5 text-slate-400" />}
                      <span className="text-[10px] font-medium text-slate-400">
                        {typeInfo?.label}
                      </span>
                    </div>
                    <input
                      type="text"
                      value={field.label}
                      onChange={(e) => updateField(field.id, { label: e.target.value })}
                      placeholder="Enter question label..."
                      className="flex-1 bg-transparent text-sm text-white outline-none placeholder:text-slate-600"
                    />
                    <button
                      onClick={() => removeField(field.id)}
                      className="rounded p-1 text-slate-500 transition-colors hover:bg-red-500/10 hover:text-red-400"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  {field.type === "multiple_choice" && field.options && (
                    <div className="ml-7 space-y-2">
                      {field.options.map((opt, i) => (
                        <div key={i} className="flex items-center gap-2">
                          <div className="h-3.5 w-3.5 rounded-full border border-slate-700" />
                          <input
                            type="text"
                            value={opt}
                            onChange={(e) => updateOption(field.id, i, e.target.value)}
                            placeholder={`Option ${i + 1}`}
                            className="flex-1 bg-transparent text-xs text-slate-300 outline-none placeholder:text-slate-600"
                          />
                          {field.options!.length > 2 && (
                            <button
                              onClick={() => removeOption(field.id, i)}
                              className="text-slate-600 hover:text-red-400"
                            >
                              <X className="h-3 w-3" />
                            </button>
                          )}
                        </div>
                      ))}
                      <button
                        onClick={() => addOption(field.id)}
                        className="text-xs text-emerald-400 hover:text-emerald-300"
                      >
                        + Add option
                      </button>
                    </div>
                  )}

                  <div className="ml-7 flex items-center gap-4">
                    <label className="flex items-center gap-2 text-xs text-slate-400 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={field.required}
                        onChange={(e) => updateField(field.id, { required: e.target.checked })}
                        className="h-3.5 w-3.5 rounded border-slate-700 bg-slate-900 text-emerald-500"
                      />
                      Required
                    </label>
                    <label className="flex items-center gap-2 text-xs text-slate-400 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={field.anonymize}
                        onChange={(e) => updateField(field.id, { anonymize: e.target.checked })}
                        className="h-3.5 w-3.5 rounded border-slate-700 bg-slate-900 text-emerald-500"
                      />
                      Anonymize for Blind Review
                    </label>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>

        {step3.customFields.length === 0 && (
          <div className="rounded-xl border border-dashed border-slate-800 px-6 py-8 text-center">
            <p className="text-sm text-slate-500">
              No custom fields yet. Select a field type and click &quot;Add Field&quot; to start building.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

function X({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 6 6 18" /><path d="m6 6 12 12" />
    </svg>
  );
}
