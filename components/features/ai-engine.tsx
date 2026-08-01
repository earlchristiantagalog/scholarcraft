"use client";

import { motion } from "framer-motion";
import {
  Zap, FileSearch, Users, CheckCircle2,
  XCircle, AlertTriangle, Sparkles
} from "lucide-react";

const capabilities = [
  {
    icon: Zap,
    title: "Instant Rule Verification",
    description:
      "Automatically reject or flag applicants who do not meet strict hard criteria (GPA, major, location) before human review begins.",
  },
  {
    icon: FileSearch,
    title: "AI Essay Summary & Plagiarism Detection",
    description:
      "Get instant summary bullets and original content authenticity scores for thousands of student essays in seconds.",
  },
  {
    icon: Users,
    title: "Smart Applicant Matching",
    description:
      "Suggest alternative scholarships within your organization if a student isn't eligible for their primary choice.",
  },
];

const criteria = [
  { label: "Minimum GPA ≥ 3.5", status: "pass" as const },
  { label: "STEM Major Required", status: "pass" as const },
  { label: "U.S. Resident", status: "pass" as const },
  { label: "Essay Word Count ≥ 500", status: "pass" as const },
  { label: "Household Income < $75K", status: "warn" as const },
  { label: "Letters of Recommendation (2)", status: "fail" as const },
];

const aiTags = [
  "Strong leadership narrative",
  "Community impact focus",
  "First-generation student",
  "Research-oriented",
];

export function AIEngine() {
  return (
    <section id="ai-engine" className="py-20 sm:py-28 scroll-mt-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="order-1 lg:order-2"
          >
            <div className="rounded-2xl border border-primary/30 bg-card p-2 shadow-xl shadow-primary/5">
              <div className="rounded-xl bg-muted/30 p-6">
                <div className="flex items-center gap-3 mb-5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
                    <Sparkles className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <span className="text-sm font-bold text-foreground">
                      AI Scoring Card
                    </span>
                    <span className="block text-[10px] text-muted-foreground">
                      Applicant #4821 — Real-time verification
                    </span>
                  </div>
                </div>

                <div className="space-y-2">
                  {criteria.map((c) => (
                    <div
                      key={c.label}
                      className="flex items-center justify-between rounded-lg bg-card border border-border/40 px-4 py-2.5"
                    >
                      <span className="text-xs font-medium text-foreground">
                        {c.label}
                      </span>
                      {c.status === "pass" && (
                        <CheckCircle2 className="h-4 w-4 text-primary" />
                      )}
                      {c.status === "warn" && (
                        <AlertTriangle className="h-4 w-4 text-amber-500" />
                      )}
                      {c.status === "fail" && (
                        <XCircle className="h-4 w-4 text-destructive" />
                      )}
                    </div>
                  ))}
                </div>

                <div className="mt-5 rounded-xl border border-primary/20 bg-accent p-4">
                  <span className="text-[10px] font-semibold text-primary block mb-2">
                    AI ESSAY SUMMARY
                  </span>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    &ldquo;Applicant demonstrates exceptional community leadership
                    through founding a STEM mentorship program serving 200+
                    underrepresented high school students. Research experience in
                    computational biology with published conference paper.&rdquo;
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {aiTags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-primary/10 px-2.5 py-0.5 text-[10px] font-medium text-primary"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between rounded-lg bg-card border border-border/40 px-4 py-3">
                  <div>
                    <span className="text-xs font-semibold text-foreground">
                      Content Authenticity Score
                    </span>
                    <div className="mt-1 h-1.5 w-32 rounded-full bg-muted">
                      <div className="h-1.5 w-[94%] rounded-full bg-primary" />
                    </div>
                  </div>
                  <span className="text-lg font-bold text-primary">94%</span>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="order-2 lg:order-1"
          >
            <p className="text-sm font-semibold uppercase tracking-wider text-primary">
              AI &amp; Smart Eligibility Engine
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Automate Eligibility &amp; Accelerate Screening.
            </h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Let AI handle the tedious eligibility checks so your team can focus
              on making meaningful award decisions.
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

            <div className="mt-8 rounded-xl border border-primary/20 bg-accent p-4">
              <div className="flex items-center gap-2 text-sm font-semibold text-accent-foreground">
                <Zap className="h-4 w-4 text-primary" />
                Screening throughput
              </div>
              <p className="mt-1 text-sm text-muted-foreground">
                Process <span className="font-bold text-foreground">10,000+ applications</span> through
                eligibility rules in under 60 seconds — with zero human intervention.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
