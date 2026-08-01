"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Globe, FileUp, Languages,
  ToggleLeft, GripVertical, Type, Upload, Hash
} from "lucide-react";
import { cn } from "@/lib/utils";

const capabilities = [
  {
    icon: ToggleLeft,
    title: "Conditional Logic Engine",
    description:
      "Show/hide fields dynamically based on GPA, household income, or essay responses. Build smart forms that adapt to every applicant.",
  },
  {
    icon: Globe,
    title: "White-Label Design System",
    description:
      "Upload custom brand fonts, logos, colors, and attach custom domains (grants.youruniversity.edu) for a seamless branded experience.",
  },
  {
    icon: FileUp,
    title: "Document & Media Uploads",
    description:
      "Built-in virus scanning and automated PDF optimization for transcripts, recommendation letters, and supporting documents.",
  },
  {
    icon: Languages,
    title: "Multi-Language Support",
    description:
      "Instant auto-translation into 20+ languages for international applicants with RTL layout support.",
  },
];

const fieldTypes = [
  { icon: Type, label: "Text Input", color: "bg-blue-500" },
  { icon: Hash, label: "Number", color: "bg-violet-500" },
  { icon: Upload, label: "File Upload", color: "bg-amber-500" },
  { icon: Globe, label: "Dropdown", color: "bg-primary" },
];

export function NoCodeBuilder() {
  const [requiredField, setRequiredField] = useState(true);
  const [conditionalLogic, setConditionalLogic] = useState(true);
  const [anonymizeData, setAnonymizeData] = useState(false);

  return (
    <section id="builder" className="py-20 sm:py-28 scroll-mt-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-sm font-semibold uppercase tracking-wider text-primary">
              No-Code Portal &amp; Form Builder
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Build Beautiful, Accessible Portals Without Code.
            </h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Design scholarship application portals that reflect your brand and
              serve every applicant — no engineering resources required.
            </p>

            <div className="mt-8 space-y-6">
              {capabilities.map((cap, i) => (
                <motion.div
                  key={cap.title}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex gap-4"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10">
                    <cap.icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">{cap.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground leading-relaxed">
                      {cap.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-2xl border border-border/60 bg-card p-2 shadow-xl shadow-primary/5"
          >
            <div className="rounded-xl bg-muted/30 p-6">
              <div className="flex items-center gap-2 mb-5">
                <div className="h-3 w-3 rounded-full bg-destructive/60" />
                <div className="h-3 w-3 rounded-full bg-yellow-400/60" />
                <div className="h-3 w-3 rounded-full bg-green-400/60" />
                <span className="ml-3 text-xs font-medium text-muted-foreground">
                  Form Builder — Merit Scholarship
                </span>
              </div>

              <div className="grid grid-cols-3 gap-3 mb-5">
                {fieldTypes.map((ft) => (
                  <div
                    key={ft.label}
                    className="flex flex-col items-center gap-2 rounded-xl border border-border/60 bg-card p-3 transition-all hover:-translate-y-0.5 hover:shadow-md cursor-grab"
                  >
                    <GripVertical className="h-3 w-3 text-muted-foreground/40" />
                    <div className={cn("h-8 w-8 rounded-lg", ft.color, "opacity-80")} />
                    <span className="text-[10px] font-medium text-muted-foreground">
                      {ft.label}
                    </span>
                  </div>
                ))}
              </div>

              <div className="rounded-xl border border-border/60 bg-card p-4 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-foreground">
                    Field: GPA Requirement
                  </span>
                  <div className="flex gap-1">
                    <div className="h-5 w-5 rounded bg-primary/20" />
                    <div className="h-5 w-5 rounded bg-muted" />
                  </div>
                </div>

                <div className="space-y-3">
                  <ToggleRow
                    label="Required Field"
                    checked={requiredField}
                    onChange={setRequiredField}
                  />
                  <ToggleRow
                    label="Conditional Logic"
                    checked={conditionalLogic}
                    onChange={setConditionalLogic}
                  />
                  <ToggleRow
                    label="Anonymize Data"
                    checked={anonymizeData}
                    onChange={setAnonymizeData}
                  />
                </div>

                {conditionalLogic && (
                  <div className="rounded-lg bg-primary/5 border border-primary/20 p-3">
                    <span className="text-[10px] font-semibold text-primary block mb-1">
                      CONDITIONAL RULE
                    </span>
                    <span className="text-xs text-muted-foreground">
                      IF GPA &lt; 3.0 THEN hide &ldquo;Honors Essay&rdquo; field
                    </span>
                  </div>
                )}
              </div>

              <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
                <div className="flex -space-x-1">
                  <div className="h-5 w-5 rounded-full border-2 border-card bg-primary/30" />
                  <div className="h-5 w-5 rounded-full border-2 border-card bg-blue-500/30" />
                  <div className="h-5 w-5 rounded-full border-2 border-card bg-violet-500/30" />
                </div>
                <span>3 field types · 2 conditional rules active</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function ToggleRow({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <button
      onClick={() => onChange(!checked)}
      className="flex w-full items-center justify-between rounded-lg bg-muted/30 px-3 py-2.5 transition-colors hover:bg-muted/50"
    >
      <span className="text-xs font-medium text-foreground">{label}</span>
      <div
        className={cn(
          "relative h-5 w-9 rounded-full transition-colors",
          checked ? "bg-primary" : "bg-muted-foreground/30"
        )}
      >
        <div
          className={cn(
            "absolute top-0.5 h-4 w-4 rounded-full bg-white shadow-sm transition-transform",
            checked ? "translate-x-4" : "translate-x-0.5"
          )}
        />
      </div>
    </button>
  );
}
