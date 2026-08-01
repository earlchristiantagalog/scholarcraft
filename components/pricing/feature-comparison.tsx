"use client";

import { Fragment, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Info } from "lucide-react";
import { cn } from "@/lib/utils";

interface FeatureGroup {
  name: string;
  features: {
    name: string;
    tooltip?: string;
    starter: string | boolean;
    pro: string | boolean;
    enterprise: string | boolean;
  }[];
}

const featureGroups: FeatureGroup[] = [
  {
    name: "Portal & Branding",
    features: [
      { name: "Active Scholarship Portals", starter: "1", pro: "Unlimited", enterprise: "Unlimited" },
      { name: "Annual Application Limit", starter: "250", pro: "2,500", enterprise: "Unlimited" },
      { name: "Custom Domain", starter: false, pro: true, enterprise: true },
      { name: "White-Label Branding", starter: false, pro: true, enterprise: true },
      { name: "Mobile-Responsive Design", starter: true, pro: true, enterprise: true },
      { name: "File Upload Limit", starter: "10 MB", pro: "50 MB", enterprise: "Unlimited" },
      { name: "Multi-Language Support", starter: false, pro: "Add-on", enterprise: true },
    ],
  },
  {
    name: "Review & Evaluation",
    features: [
      { name: "Blind Scoring Mode", starter: false, pro: true, enterprise: true },
      { name: "Custom Rubrics & Weighting", starter: false, pro: true, enterprise: true },
      { name: "AI Essay Summaries", starter: false, pro: true, enterprise: true },
      { name: "Plagiarism Detection", starter: false, pro: true, enterprise: true },
      { name: "Reviewer Discussion Threads", starter: false, pro: false, enterprise: true },
      { name: "Multi-Stage Panel Review", starter: false, pro: "Add-on", enterprise: true },
    ],
  },
  {
    name: "Finance & Disbursement",
    features: [
      { name: "Stripe Integration", starter: true, pro: true, enterprise: true },
      { name: "ACH Direct Deposit", starter: false, pro: true, enterprise: true },
      { name: "Bank Verification", starter: false, pro: true, enterprise: true },
      { name: "Multi-Tranche Payouts", starter: false, pro: false, enterprise: true },
      { name: "Automated Tax Forms (1099/1098-T)", starter: false, pro: false, enterprise: true },
      { name: "Audit-Ready Ledger", starter: false, pro: true, enterprise: true },
    ],
  },
  {
    name: "Governance & Security",
    features: [
      { name: "SSL Encryption", starter: true, pro: true, enterprise: true },
      { name: "Role-Based Access Control", starter: false, pro: true, enterprise: true },
      { name: "SSO / SAML 2.0", starter: false, pro: false, enterprise: true },
      { name: "FERPA Compliance", starter: false, pro: true, enterprise: true },
      { name: "GDPR Compliance", starter: true, pro: true, enterprise: true },
      { name: "SOC-2 Type II Certification", starter: false, pro: false, enterprise: true },
      { name: "Uptime SLA", starter: "99.9%", pro: "99.95%", enterprise: "99.99%" },
      { name: "Dedicated Account Manager", starter: false, pro: false, enterprise: true },
    ],
  },
];

function CellValue({ value }: { value: string | boolean }) {
  if (value === true) {
    return (
      <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 mx-auto">
        <svg className="h-3.5 w-3.5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
        </svg>
      </div>
    );
  }
  if (value === false) {
    return <span className="text-muted-foreground/30 mx-auto block text-center">—</span>;
  }
  return <span className="text-xs font-medium text-foreground mx-auto block text-center">{value}</span>;
}

export function FeatureComparison() {
  const [expanded, setExpanded] = useState<Record<string, boolean>>({
    "Portal & Branding": true,
  });

  const toggleGroup = (name: string) => {
    setExpanded((prev) => ({ ...prev, [name]: !prev[name] }));
  };

  return (
    <section className="py-20 sm:py-28 bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-sm font-semibold uppercase tracking-wider text-primary"
          >
            Feature Comparison
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
          >
            Every feature, side by side
          </motion.h2>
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
                  <th className="px-6 py-4 text-left text-sm font-semibold text-foreground w-1/4">
                    Feature
                  </th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-foreground w-1/4">
                    Starter
                  </th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-primary w-1/4 relative">
                    Pro Foundation
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                      <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[9px] font-bold text-primary">
                        POPULAR
                      </span>
                    </div>
                  </th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-foreground w-1/4">
                    Enterprise
                  </th>
                </tr>
              </thead>
              <tbody>
                {featureGroups.map((group) => (
                  <Fragment key={group.name}>
                    <tr className="border-b border-border bg-muted/30">
                      <td
                        colSpan={4}
                        className="px-6 py-3 cursor-pointer"
                        onClick={() => toggleGroup(group.name)}
                      >
                        <div className="flex items-center gap-2">
                          <ChevronDown
                            className={cn(
                              "h-4 w-4 text-muted-foreground transition-transform",
                              expanded[group.name] && "rotate-180"
                            )}
                          />
                          <span className="text-sm font-bold text-foreground">{group.name}</span>
                          <span className="text-xs text-muted-foreground">
                            ({group.features.length} features)
                          </span>
                        </div>
                      </td>
                    </tr>
                    <AnimatePresence>
                      {expanded[group.name] &&
                        group.features.map((feat, i) => (
                          <motion.tr
                            key={feat.name}
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            className={cn(
                              "border-b border-border/40",
                              i % 2 === 0 ? "bg-transparent" : "bg-muted/10"
                            )}
                          >
                            <td className="px-6 py-3">
                              <div className="flex items-center gap-1.5">
                                <span className="text-sm text-foreground">{feat.name}</span>
                                {feat.tooltip && (
                                  <div className="group relative">
                                    <Info className="h-3 w-3 text-muted-foreground/50 cursor-help" />
                                    <div className="pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 rounded-lg border border-border bg-card p-2.5 text-[10px] text-muted-foreground shadow-xl opacity-0 group-hover:opacity-100 transition-opacity z-50">
                                      {feat.tooltip}
                                    </div>
                                  </div>
                                )}
                              </div>
                            </td>
                            <td className="px-6 py-3">
                              <CellValue value={feat.starter} />
                            </td>
                            <td className="px-6 py-3 bg-primary/[0.02]">
                              <CellValue value={feat.pro} />
                            </td>
                            <td className="px-6 py-3">
                              <CellValue value={feat.enterprise} />
                            </td>
                          </motion.tr>
                        ))}
                    </AnimatePresence>
                  </Fragment>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
