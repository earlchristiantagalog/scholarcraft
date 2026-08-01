"use client";

import { motion } from "framer-motion";
import { Globe, Palette, ShieldCheck, CheckCircle2 } from "lucide-react";

const features = [
  {
    icon: Globe,
    title: "Global & Cross-Border Payouts",
    description:
      "Support for multi-currency disbursements and international student verification across 140+ countries.",
  },
  {
    icon: Palette,
    title: "Brand First Design",
    description:
      "Full white-labeling — remove all ScholarCraft branding to deliver a 100% native brand experience.",
  },
  {
    icon: ShieldCheck,
    title: "Security & Governance",
    description:
      "SOC-2 Type II certified, SAML/Okta SSO, enterprise audit logs, and custom role permissions.",
  },
];

export function CorporateCSR() {
  return (
    <div className="space-y-16">
      <div>
        <p className="text-sm font-semibold uppercase tracking-wider text-primary">
          Corporate Social Responsibility
        </p>
        <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Turn Corporate Giving into Verifiable Social Impact.
        </h2>
      </div>

      <div className="grid gap-6 sm:grid-cols-3">
        {features.map((feat, i) => (
          <motion.div
            key={feat.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="group rounded-2xl border border-border/60 bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/5 hover:border-primary/20"
          >
            <div className="mb-4 inline-flex items-center justify-center rounded-xl bg-primary/10 p-3">
              <feat.icon className="h-6 w-6 text-primary" />
            </div>
            <h3 className="text-lg font-bold text-foreground">{feat.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
              {feat.description}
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
              TechCorp — ESG Impact Portal
            </span>
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            <div className="rounded-xl border border-border/60 bg-card p-5">
              <span className="text-xs font-semibold text-foreground block mb-4">
                Employee Matching Workflow
              </span>
              <div className="space-y-3">
                {[
                  { name: "Sarah K.", amount: "$2,500", matched: true, program: "STEM Diversity" },
                  { name: "James L.", amount: "$1,800", matched: true, program: "First-Gen Scholars" },
                  { name: "Maria R.", amount: "$3,200", matched: false, program: "Community Impact" },
                ].map((entry) => (
                  <div key={entry.name} className="flex items-center justify-between rounded-lg border border-border/40 bg-muted/30 px-4 py-3">
                    <div>
                      <span className="text-xs font-semibold text-foreground">{entry.name}</span>
                      <span className="ml-2 text-[10px] text-muted-foreground">{entry.program}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-foreground">{entry.amount}</span>
                      {entry.matched ? (
                        <CheckCircle2 className="h-3.5 w-3.5 text-primary" />
                      ) : (
                        <div className="h-3.5 w-3.5 rounded-full border-2 border-muted-foreground/30" />
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-xl border border-border/60 bg-card p-5">
              <span className="text-xs font-semibold text-foreground block mb-4">
                ESG Reporting Metrics
              </span>
              <div className="space-y-4">
                {[
                  { metric: "Total Matched Giving", value: "$1.8M", change: "+24%" },
                  { metric: "Employees Participated", value: "1,247", change: "+18%" },
                  { metric: "Students Impacted", value: "892", change: "+31%" },
                  { metric: "Social ROI Score", value: "4.2x", change: "+0.8x" },
                ].map((item) => (
                  <div key={item.metric} className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">{item.metric}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-foreground">{item.value}</span>
                      <span className="text-[10px] font-medium text-primary">{item.change}</span>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-4 rounded-lg bg-accent p-3">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-primary" />
                  <span className="text-xs font-medium text-accent-foreground">
                    SOC-2 Type II Certified · SAML SSO Enabled
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
