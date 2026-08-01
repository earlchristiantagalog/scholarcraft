"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Globe, RefreshCw, Accessibility, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";

const sections = [
  {
    icon: Globe,
    title: "Data Residency & Sovereignty",
    content:
      "We offer multi-region hosting across US (us-east-1, us-west-2), EU (eu-west-1, eu-central-1), UK (eu-west-2), and Canada (ca-central-1). Institutions can select their preferred region during onboarding, and data never leaves the designated geography. We support data processing agreements (DPAs) for GDPR compliance and maintain separate data partitions for each tenant.",
  },
  {
    icon: RefreshCw,
    title: "Disaster Recovery & Redundancy",
    content:
      "ScholarCraft maintains a 15-minute Recovery Point Objective (RPO) and 1-hour Recovery Time Objective (RTO) with automated multi-region failover. All data is replicated synchronously across 3 availability zones with point-in-time recovery up to 30 days. We conduct quarterly disaster recovery drills and share results with Enterprise customers.",
  },
  {
    icon: Accessibility,
    title: "Accessibility Standards",
    content:
      "Full Section 508 and WCAG 2.1 AA compliance across all applicant and evaluator interfaces. Our platform is screen-reader optimized, keyboard-navigable, and supports high-contrast modes. We publish a VPAT 2.4 Accessibility Conformance Report and conduct annual third-party accessibility audits with Deque Systems.",
  },
  {
    icon: ShieldCheck,
    title: "Penetration Testing",
    content:
      "Annual third-party penetration testing conducted by NCC Group with executive summaries available under NDA. We maintain a responsible disclosure program, run continuous automated vulnerability scanning (Snyk, Dependabot), and patch critical vulnerabilities within 24 hours. Full pen test reports are available to Enterprise customers upon request.",
  },
];

export function ComplianceAccordion() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-sm font-semibold uppercase tracking-wider text-primary"
          >
            Security Deep-Dive
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
          >
            Compliance &amp; Security Architecture
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mx-auto mt-4 max-w-xl text-muted-foreground"
          >
            Answers to critical IT and legal questions from institutional
            procurement teams.
          </motion.p>
        </div>

        <div className="space-y-3">
          {sections.map((section, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="rounded-xl border border-border/60 bg-card shadow-sm overflow-hidden"
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="flex w-full items-center gap-4 p-5 text-left"
                aria-expanded={open === i}
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  <section.icon className="h-4.5 w-4.5 text-primary" />
                </div>
                <span className="flex-1 text-sm font-semibold text-foreground">
                  {section.title}
                </span>
                <ChevronDown
                  className={cn(
                    "h-5 w-5 shrink-0 text-muted-foreground transition-transform duration-200",
                    open === i && "rotate-180"
                  )}
                />
              </button>
              <AnimatePresence>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="px-5 pb-5 pl-[4.25rem] text-sm text-muted-foreground leading-relaxed">
                      {section.content}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
