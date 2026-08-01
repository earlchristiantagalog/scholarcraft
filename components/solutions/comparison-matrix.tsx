"use client";

import { motion } from "framer-motion";
import { Check, Minus } from "lucide-react";
import { cn } from "@/lib/utils";

const features = [
  {
    name: "Student Information System (SIS) Sync",
    higherEd: "check",
    nonprofit: "optional",
    corporate: "no",
  },
  {
    name: "Custom .edu / Domain Branding",
    higherEd: "check",
    nonprofit: "check",
    corporate: "check",
  },
  {
    name: "Employee Matching Grants Workflow",
    higherEd: "no",
    nonprofit: "no",
    corporate: "check",
  },
  {
    name: "FERPA & GDPR Compliance Suite",
    higherEd: "check",
    nonprofit: "check",
    corporate: "check",
  },
  {
    name: "Multi-Tier Reviewer Permissions",
    higherEd: "enterprise",
    nonprofit: "standard",
    corporate: "enterprise",
  },
  {
    name: "AI Application Screening",
    higherEd: "check",
    nonprofit: "check",
    corporate: "check",
  },
  {
    name: "Direct Disbursement Engine",
    higherEd: "check",
    nonprofit: "check",
    corporate: "check",
  },
  {
    name: "Blind Evaluation Mode",
    higherEd: "check",
    nonprofit: "check",
    corporate: "no",
  },
  {
    name: "Multi-Currency Global Payouts",
    higherEd: "no",
    nonprofit: "optional",
    corporate: "check",
  },
  {
    name: "SSO / SAML Authentication",
    higherEd: "enterprise",
    nonprofit: "optional",
    corporate: "enterprise",
  },
];

function CellIcon({ value }: { value: string }) {
  if (value === "check") {
    return (
      <div className="mx-auto flex h-6 w-6 items-center justify-center rounded-full bg-primary/10">
        <Check className="h-3.5 w-3.5 text-primary" />
      </div>
    );
  }
  if (value === "no") {
    return (
      <div className="mx-auto flex h-6 w-6 items-center justify-center rounded-full bg-muted">
        <Minus className="h-3.5 w-3.5 text-muted-foreground/50" />
      </div>
    );
  }
  if (value === "optional") {
    return (
      <span className="rounded-full bg-muted px-2.5 py-0.5 text-[10px] font-medium text-muted-foreground">
        Optional
      </span>
    );
  }
  return (
    <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-[10px] font-semibold text-primary">
      {value}
    </span>
  );
}

export function ComparisonMatrix() {
  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-sm font-semibold uppercase tracking-wider text-primary"
          >
            Comparison
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
          >
            One platform, every persona
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground"
          >
            See how ScholarCraft flexes across Higher Education, Non-Profits, and Corporate CSR programs.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-2xl border border-border/60 bg-card shadow-lg overflow-hidden"
        >
          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px]">
              <thead>
                <tr className="border-b border-border">
                  <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                    Feature / Capability
                  </th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-foreground">
                    Higher Ed
                  </th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-foreground">
                    Non-Profits
                  </th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-foreground">
                    Corporate CSR
                  </th>
                </tr>
              </thead>
              <tbody>
                {features.map((feature, i) => (
                  <tr
                    key={feature.name}
                    className={cn(
                      "border-b border-border/40 transition-colors hover:bg-muted/30",
                      i % 2 === 0 ? "bg-muted/10" : "bg-transparent"
                    )}
                  >
                    <td className="px-6 py-4 text-sm text-foreground font-medium">
                      {feature.name}
                    </td>
                    <td className="px-6 py-4 text-center">
                      <CellIcon value={feature.higherEd} />
                    </td>
                    <td className="px-6 py-4 text-center">
                      <CellIcon value={feature.nonprofit} />
                    </td>
                    <td className="px-6 py-4 text-center">
                      <CellIcon value={feature.corporate} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
