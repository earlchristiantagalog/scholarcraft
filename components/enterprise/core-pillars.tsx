"use client";

import { motion } from "framer-motion";
import {
  ShieldCheck, Settings, Banknote, HeadphonesIcon,
  Lock, FileText, Users
} from "lucide-react";
import { cn } from "@/lib/utils";

const pillars = [
  {
    icon: ShieldCheck,
    title: "Bank-Grade Security & Governance",
    description:
      "Data encryption at rest (AES-256) and in transit (TLS 1.3), granular Role-Based Access Control (RBAC), custom audit logging, and automated PII redaction.",
    span: "lg:col-span-2",
    color: "from-primary/10 to-primary/5",
    borderColor: "border-primary/20",
    microUI: (
      <div className="mt-6 rounded-xl border border-slate-700 bg-slate-800/50 p-4">
        <div className="flex items-center gap-2 mb-3">
          <FileText className="h-3.5 w-3.5 text-primary" />
          <span className="text-[10px] font-semibold text-slate-300">IMMUTABLE AUDIT LOG</span>
        </div>
        <div className="space-y-2">
          {[
            { time: "14:32:07 UTC", user: "admin@university.edu", action: "EXPORT applicant_data", ip: "192.168.1.42", status: "success" },
            { time: "14:31:52 UTC", user: "reviewer@dept.edu", action: "SCORE application #4821", ip: "10.0.0.15", status: "success" },
            { time: "14:30:18 UTC", user: "system", action: "ENCRYPT PII batch #891", ip: "—", status: "success" },
          ].map((log) => (
            <div key={log.time} className="flex items-center gap-3 rounded-lg bg-slate-900/50 px-3 py-2 text-[10px] font-mono">
              <span className="text-slate-500">{log.time}</span>
              <span className="text-slate-400">{log.user}</span>
              <span className="text-primary">{log.action}</span>
              <span className="ml-auto text-emerald-400 flex items-center gap-1">
                <Lock className="h-2.5 w-2.5" />
                {log.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    icon: Settings,
    title: "Multi-Department Administration",
    description:
      "Manage hundreds of sub-foundations or university colleges under one central master IT dashboard with isolated data tenancy and permission boundaries.",
    span: "lg:col-span-1",
    color: "from-blue-500/10 to-blue-500/5",
    borderColor: "border-blue-500/20",
    microUI: (
      <div className="mt-6 rounded-xl border border-slate-700 bg-slate-800/50 p-4">
        <div className="flex items-center gap-2 mb-3">
          <Users className="h-3.5 w-3.5 text-blue-400" />
          <span className="text-[10px] font-semibold text-slate-300">TENANT HIERARCHY</span>
        </div>
        <div className="space-y-1.5 text-[10px]">
          <div className="flex items-center gap-2 text-white font-medium">
            <div className="h-3 w-3 rounded bg-blue-500/30" />
            University System (Master)
          </div>
          <div className="flex items-center gap-2 text-slate-400 pl-5">
            <div className="h-px w-3 bg-slate-700" />
            <div className="h-2 w-2 rounded bg-slate-600" />
            School of Engineering
          </div>
          <div className="flex items-center gap-2 text-slate-400 pl-5">
            <div className="h-px w-3 bg-slate-700" />
            <div className="h-2 w-2 rounded bg-slate-600" />
            School of Medicine
          </div>
          <div className="flex items-center gap-2 text-slate-400 pl-5">
            <div className="h-px w-3 bg-slate-700" />
            <div className="h-2 w-2 rounded bg-slate-600" />
            College of Liberal Arts
          </div>
          <div className="flex items-center gap-2 text-slate-400 pl-5">
            <div className="h-px w-3 bg-slate-700" />
            <div className="h-2 w-2 rounded bg-slate-600" />
            Business School
          </div>
        </div>
      </div>
    ),
  },
  {
    icon: Banknote,
    title: "Automated Financial Disbursement",
    description:
      "Direct integration with university bursar offices or ACH networks, multi-tranche award tracking, automated 1099/1098-T tax form generation, and audit-ready ledger reporting.",
    span: "lg:col-span-1",
    color: "from-amber-500/10 to-amber-500/5",
    borderColor: "border-amber-500/20",
    microUI: (
      <div className="mt-6 rounded-xl border border-slate-700 bg-slate-800/50 p-4">
        <div className="flex items-center gap-2 mb-3">
          <Banknote className="h-3.5 w-3.5 text-amber-400" />
          <span className="text-[10px] font-semibold text-slate-300">DISBURSEMENT TRACKER</span>
        </div>
        <div className="grid grid-cols-2 gap-2">
          {[
            { label: "Q1 Disbursed", value: "$4.2M", status: "complete" },
            { label: "Q2 Disbursed", value: "$3.8M", status: "complete" },
            { label: "Q3 Scheduled", value: "$5.1M", status: "pending" },
            { label: "1099-T Ready", value: "847", status: "ready" },
          ].map((item) => (
            <div key={item.label} className="rounded-lg bg-slate-900/50 p-2.5">
              <span className="text-[9px] text-slate-500 block">{item.label}</span>
              <span className="text-sm font-bold text-white">{item.value}</span>
              <div className={cn(
                "mt-1 h-1 rounded-full",
                item.status === "complete" && "bg-primary",
                item.status === "pending" && "bg-amber-500",
                item.status === "ready" && "bg-blue-500"
              )} />
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    icon: HeadphonesIcon,
    title: "Dedicated Enterprise Support",
    description:
      "Dedicated Solutions Architect, 24/7 priority SLA support, custom migration team for legacy systems, and tailored hands-on training for university faculty and review boards.",
    span: "lg:col-span-1",
    color: "from-violet-500/10 to-violet-500/5",
    borderColor: "border-violet-500/20",
    microUI: null,
  },
];

export function CorePillars() {
  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-sm font-semibold uppercase tracking-wider text-primary"
          >
            Enterprise Capabilities
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
          >
            Core pillars of institutional control
          </motion.h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {pillars.map((pillar, i) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={cn(
                "rounded-2xl border bg-card p-8 shadow-sm transition-all duration-300 hover:shadow-xl hover:shadow-primary/5",
                pillar.borderColor,
                pillar.span
              )}
            >
              <div className={cn(
                "absolute inset-0 rounded-2xl bg-gradient-to-br opacity-0 transition-opacity duration-300 group-hover:opacity-100",
                pillar.color
              )} />
              <div className="relative">
                <div className="mb-5 inline-flex items-center justify-center rounded-xl bg-primary/10 p-3">
                  <pillar.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-foreground">{pillar.title}</h3>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                  {pillar.description}
                </p>
                {pillar.microUI}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
