"use client";

import { motion } from "framer-motion";
import { Database, EyeOff, Building, CheckCircle2, XCircle } from "lucide-react";
import { cn } from "@/lib/utils";

const painPoints = [
  "Fragmented spreadsheets across departments",
  "Paper-based applications and manual data entry",
  "Slow, unstructured committee reviews",
  "FERPA compliance headaches and audit risks",
];

const solutions = [
  "Centralized SSO-authenticated portal",
  "Automated GPA & eligibility verification",
  "Auto-routed faculty review boards",
  "Built-in FERPA compliance framework",
];

const modules = [
  {
    icon: Database,
    title: "SIS/CRM Integration",
    description:
      "Seamless syncing with Banner, Workday, and Salesforce Education Cloud for real-time student data.",
  },
  {
    icon: EyeOff,
    title: "Blind Evaluation Mode",
    description:
      "Eliminate bias with automated applicant anonymization for review committees.",
  },
  {
    icon: Building,
    title: "Multi-Department Management",
    description:
      "Run hundreds of siloed departmental awards under one university brand domain (grants.university.edu).",
  },
];

export function HigherEducation() {
  return (
    <div className="space-y-16">
      <div>
        <p className="text-sm font-semibold uppercase tracking-wider text-primary">
          Higher Education
        </p>
        <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Streamline Departmental Grants &amp; Financial Aid Operations.
        </h2>
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="rounded-2xl border border-red-200 bg-red-50/50 p-6 sm:p-8"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-red-100 px-3 py-1 text-xs font-semibold text-red-700">
            <XCircle className="h-3.5 w-3.5" />
            The Old Way
          </div>
          <ul className="space-y-3">
            {painPoints.map((point) => (
              <li key={point} className="flex items-start gap-3 text-sm text-red-800">
                <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
                {point}
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="rounded-2xl border border-primary/20 bg-accent p-6 sm:p-8"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary-dark">
            <CheckCircle2 className="h-3.5 w-3.5" />
            The ScholarCraft Way
          </div>
          <ul className="space-y-3">
            {solutions.map((sol) => (
              <li key={sol} className="flex items-start gap-3 text-sm text-accent-foreground">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                {sol}
              </li>
            ))}
          </ul>
        </motion.div>
      </div>

      <div className="grid gap-6 sm:grid-cols-3">
        {modules.map((mod, i) => (
          <motion.div
            key={mod.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="group rounded-2xl border border-border/60 bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/5 hover:border-primary/20"
          >
            <div className="mb-4 inline-flex items-center justify-center rounded-xl bg-primary/10 p-3">
              <mod.icon className="h-6 w-6 text-primary" />
            </div>
            <h3 className="text-lg font-bold text-foreground">{mod.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
              {mod.description}
            </p>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="rounded-2xl border border-border/60 bg-card p-2 shadow-xl shadow-primary/5"
      >
        <div className="rounded-xl bg-muted/30 p-6 sm:p-8">
          <div className="flex items-center gap-2 mb-6">
            <div className="h-3 w-3 rounded-full bg-destructive/60" />
            <div className="h-3 w-3 rounded-full bg-yellow-400/60" />
            <div className="h-3 w-3 rounded-full bg-green-400/60" />
            <span className="ml-3 text-xs font-medium text-muted-foreground">
              Faculty Review Panel — Spring 2026
            </span>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="sm:col-span-2 rounded-xl border border-border/60 bg-card p-5">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-semibold text-foreground">
                  Application Review Queue
                </span>
                <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary">
                  Blind Mode On
                </span>
              </div>
              <div className="space-y-3">
                {["Applicant #4821 — Essay Score: 92", "Applicant #4819 — Essay Score: 88", "Applicant #4817 — Essay Score: 85"].map((item) => (
                  <div key={item} className="flex items-center justify-between rounded-lg border border-border/40 bg-muted/30 px-4 py-2.5">
                    <span className="text-xs font-medium text-foreground">{item}</span>
                    <div className="flex gap-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <div key={star} className={cn("h-3 w-3 rounded-full", star <= 4 ? "bg-primary/40" : "bg-muted")} />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-xl border border-border/60 bg-card p-5">
              <span className="text-xs font-semibold text-foreground block mb-3">
                Committee Comments
              </span>
              <div className="space-y-3">
                <div className="rounded-lg bg-muted/30 p-3">
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    &ldquo;Strong research proposal. Recommend advancing to final round.&rdquo;
                  </p>
                  <span className="mt-1 text-[10px] text-muted-foreground/60">Dr. Chen — 2h ago</span>
                </div>
                <div className="rounded-lg bg-muted/30 p-3">
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    &ldquo;Exceptional community impact statement. Top 5% of applicants.&rdquo;
                  </p>
                  <span className="mt-1 text-[10px] text-muted-foreground/60">Prof. Adams — 4h ago</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
