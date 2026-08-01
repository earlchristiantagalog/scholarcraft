"use client";

import { motion } from "framer-motion";
import {
  ShieldCheck, Key, FileSpreadsheet, Lock,
  Download, Filter, Users, Settings
} from "lucide-react";
import { cn } from "@/lib/utils";

const capabilities = [
  {
    icon: ShieldCheck,
    title: "Role-Based Access Control (RBAC)",
    description:
      "Define precise roles (Admins, Reviewers, Auditors, Applicants) with granular permission sets and resource-level access.",
  },
  {
    icon: Key,
    title: "Single Sign-On (SSO)",
    description:
      "Native integration with SAML 2.0, Okta, Azure AD, and Canvas LMS for frictionless institutional authentication.",
  },
  {
    icon: FileSpreadsheet,
    title: "Export & Analytics Center",
    description:
      "One-click CSV, Excel, and custom PDF report exports for board presentations and compliance audits.",
  },
  {
    icon: Lock,
    title: "Bank-Grade Encryption",
    description:
      "AES 256-bit data encryption at rest and TLS 1.3 in transit. Annual penetration testing and SOC-2 Type II certification.",
  },
];

const roles = [
  { role: "Super Admin", permissions: 12, users: 3, color: "bg-primary" },
  { role: "Department Admin", permissions: 8, users: 14, color: "bg-blue-500" },
  { role: "Reviewer", permissions: 5, users: 42, color: "bg-violet-500" },
  { role: "Auditor", permissions: 3, users: 6, color: "bg-amber-500" },
  { role: "Applicant", permissions: 2, users: 2847, color: "bg-slate-400" },
];

const exportFormats = [
  { icon: Download, label: "CSV Export", desc: "Raw data for analysis" },
  { icon: FileSpreadsheet, label: "Excel Report", desc: "Formatted workbooks" },
  { icon: Filter, label: "Custom PDF", desc: "Branded presentations" },
];

export function SecurityAnalytics() {
  return (
    <section id="security" className="py-20 sm:py-28 scroll-mt-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-sm font-semibold uppercase tracking-wider text-primary"
          >
            Security, Analytics &amp; Integrations
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
          >
            Enterprise Governance &amp; Connected Ecosystem.
          </motion.h2>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {capabilities.map((cap, i) => (
            <motion.div
              key={cap.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="group rounded-2xl border border-border/60 bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/5 hover:border-primary/20"
            >
              <div className="mb-4 inline-flex items-center justify-center rounded-xl bg-primary/10 p-3">
                <cap.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-lg font-bold text-foreground">{cap.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                {cap.description}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-2xl border border-border/60 bg-card p-6 shadow-sm"
          >
            <div className="flex items-center gap-3 mb-5">
              <Users className="h-5 w-5 text-primary" />
              <span className="text-sm font-semibold text-foreground">
                RBAC Role Distribution
              </span>
            </div>
            <div className="space-y-3">
              {roles.map((r) => (
                <div key={r.role} className="flex items-center gap-4">
                  <div className={cn("h-2 w-2 rounded-full", r.color)} />
                  <span className="flex-1 text-xs font-medium text-foreground">{r.role}</span>
                  <span className="text-[10px] text-muted-foreground">
                    {r.permissions} permissions
                  </span>
                  <span className="rounded-full bg-muted px-2 py-0.5 text-[10px] font-semibold text-foreground">
                    {r.users.toLocaleString()}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="rounded-2xl border border-border/60 bg-card p-6 shadow-sm"
          >
            <div className="flex items-center gap-3 mb-5">
              <Settings className="h-5 w-5 text-primary" />
              <span className="text-sm font-semibold text-foreground">
                Export &amp; Analytics Center
              </span>
            </div>
            <div className="space-y-3">
              {exportFormats.map((fmt) => (
                <div
                  key={fmt.label}
                  className="flex items-center gap-4 rounded-xl border border-border/40 bg-muted/30 px-4 py-3 transition-all hover:-translate-y-0.5 hover:shadow-md cursor-pointer"
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10">
                    <fmt.icon className="h-4 w-4 text-primary" />
                  </div>
                  <div className="flex-1">
                    <span className="text-xs font-semibold text-foreground">{fmt.label}</span>
                    <span className="block text-[10px] text-muted-foreground">{fmt.desc}</span>
                  </div>
                  <Download className="h-4 w-4 text-muted-foreground" />
                </div>
              ))}
            </div>
            <div className="mt-4 rounded-lg bg-accent p-3">
              <span className="text-xs font-medium text-accent-foreground">
                Automated report scheduling available for weekly board summaries
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
