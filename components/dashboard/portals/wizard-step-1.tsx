"use client";

import { Upload } from "lucide-react";
import { useWizard } from "./wizard-context";
import { CATEGORIES } from "./wizard-data";
import { cn } from "@/lib/utils";

const PRESET_COLORS = [
  "#10B981", "#3B82F6", "#8B5CF6", "#F59E0B",
  "#EF4444", "#EC4899", "#06B6D4", "#84CC16",
];

export function WizardStep1() {
  const { data, updateStep1, errors } = useWizard();
  const { step1 } = data;

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-white">Program Details & Branding</h3>
        <p className="mt-1 text-sm text-slate-400">
          Define the core identity and public-facing information for your scholarship.
        </p>
      </div>

      <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6 space-y-5">
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-1.5">
            Scholarship Name <span className="text-red-400">*</span>
          </label>
          <input
            type="text"
            value={step1.name}
            onChange={(e) => updateStep1({ name: e.target.value })}
            placeholder="e.g., 2026 STEM Women in Tech Grant"
            className={cn(
              "w-full rounded-xl border bg-slate-950 px-4 py-2.5 text-sm text-white placeholder-slate-600 outline-none transition-colors focus:ring-1",
              errors.name
                ? "border-red-500/80 focus:border-red-500 focus:ring-red-500/20"
                : "border-slate-800 focus:border-emerald-500 focus:ring-emerald-500/20"
            )}
          />
          {errors.name && (
            <p className="mt-1.5 text-xs text-red-400">{errors.name}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-300 mb-1.5">
            Category / Type <span className="text-red-400">*</span>
          </label>
          <select
            value={step1.category}
            onChange={(e) => updateStep1({ category: e.target.value })}
            className={cn(
              "w-full rounded-xl border bg-slate-950 px-4 py-2.5 text-sm text-white outline-none transition-colors focus:ring-1",
              errors.category
                ? "border-red-500/80 focus:border-red-500 focus:ring-red-500/20"
                : "border-slate-800 focus:border-emerald-500 focus:ring-emerald-500/20"
            )}
          >
            <option value="" className="bg-slate-950">Select a category</option>
            {CATEGORIES.map((c) => (
              <option key={c} value={c} className="bg-slate-950">{c}</option>
            ))}
          </select>
          {errors.category && (
            <p className="mt-1.5 text-xs text-red-400">{errors.category}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-300 mb-1.5">
            Custom URL Slug <span className="text-red-400">*</span>
          </label>
          <div className="flex items-center rounded-xl border border-slate-800 bg-slate-950">
            <span className="pl-4 text-sm text-slate-600">grants.edu/</span>
            <input
              type="text"
              value={step1.slug}
              onChange={(e) => updateStep1({ slug: e.target.value.replace(/[^a-z0-9-]/gi, "") })}
              placeholder="stem-tech-2026"
              className={cn(
                "flex-1 bg-transparent px-1 py-2.5 text-sm text-white outline-none",
                errors.slug && "placeholder:text-red-400/50"
              )}
            />
          </div>
          {errors.slug && (
            <p className="mt-1.5 text-xs text-red-400">{errors.slug}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-300 mb-1.5">
            Program Description <span className="text-red-400">*</span>
          </label>
          <textarea
            value={step1.description}
            onChange={(e) => updateStep1({ description: e.target.value })}
            placeholder="Describe your scholarship program, its goals, and what makes it unique..."
            rows={5}
            className={cn(
              "w-full rounded-xl border bg-slate-950 px-4 py-2.5 text-sm text-white placeholder-slate-600 outline-none transition-colors focus:ring-1 resize-none",
              errors.description
                ? "border-red-500/80 focus:border-red-500 focus:ring-red-500/20"
                : "border-slate-800 focus:border-emerald-500 focus:ring-emerald-500/20"
            )}
          />
          <div className="mt-2 flex items-center justify-between">
            {errors.description && (
              <p className="text-xs text-red-400">{errors.description}</p>
            )}
            <button className="ml-auto text-xs font-medium text-emerald-400 transition-colors hover:text-emerald-300">
              ✨ Generate with AI
            </button>
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6 space-y-5">
        <h4 className="text-sm font-semibold text-white">Branding Customization</h4>

        <div>
          <label className="block text-sm font-medium text-slate-300 mb-1.5">
            Program Logo / Header Banner
          </label>
          <div className="flex items-center justify-center rounded-xl border-2 border-dashed border-slate-800 bg-slate-950/50 px-6 py-8 transition-colors hover:border-slate-700">
            <div className="text-center">
              <Upload className="mx-auto h-8 w-8 text-slate-600" />
              <p className="mt-2 text-sm text-slate-500">
                Click to upload or drag and drop
              </p>
              <p className="mt-1 text-xs text-slate-600">
                PNG, JPG up to 2MB. Virus scan included.
              </p>
            </div>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">
            Primary Brand Color
          </label>
          <div className="flex flex-wrap items-center gap-2">
            {PRESET_COLORS.map((color) => (
              <button
                key={color}
                onClick={() => updateStep1({ primaryColor: color })}
                className={cn(
                  "h-8 w-8 rounded-full transition-all",
                  step1.primaryColor === color
                    ? "ring-2 ring-white ring-offset-2 ring-offset-slate-900"
                    : "hover:scale-110"
                )}
                style={{ backgroundColor: color }}
              />
            ))}
            <div className="flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-950 px-3 py-1.5">
              <span className="text-xs text-slate-500">#</span>
              <input
                type="text"
                value={step1.primaryColor.replace("#", "")}
                onChange={(e) => {
                  const hex = e.target.value.replace(/[^a-fA-F0-9]/g, "").slice(0, 6);
                  updateStep1({ primaryColor: `#${hex}` });
                }}
                className="w-16 bg-transparent text-xs text-white outline-none"
                maxLength={6}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
