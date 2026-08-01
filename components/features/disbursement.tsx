"use client";

import { motion } from "framer-motion";
import {
  Landmark, FileText, CalendarClock, BookOpen,
  ArrowRight, CheckCircle2
} from "lucide-react";
import { cn } from "@/lib/utils";

const capabilities = [
  {
    icon: Landmark,
    title: "Direct ACH & Bank Transfers",
    description:
      "Disburse awards directly into student bank accounts or university registrar ledgers with zero intermediary friction.",
  },
  {
    icon: FileText,
    title: "Tax & Compliance Documents",
    description:
      "Automated generation and distribution of 1099/1098-T tax forms with recipient tracking and digital delivery.",
  },
  {
    icon: CalendarClock,
    title: "Multi-Tranche Payouts",
    description:
      "Schedule recurring semester-by-semester funding releases based on student performance milestones and enrollment verification.",
  },
  {
    icon: BookOpen,
    title: "Audit-Ready Ledger",
    description:
      "Every dollar tracked with immutable timestamp logs for internal and external auditors with exportable CSV reports.",
  },
];

const transactions = [
  { student: "Aisha Johnson", amount: "$12,500", status: "Disbursed", date: "Jan 15" },
  { student: "Marcus Chen", amount: "$8,750", status: "Disbursed", date: "Jan 15" },
  { student: "Sofia Rodriguez", amount: "$15,000", status: "Pending", date: "Feb 1" },
  { student: "David Kim", amount: "$10,200", status: "Scheduled", date: "Feb 15" },
];

const milestones = [
  { label: "Fall Semester", amount: "$7,500", status: "completed" },
  { label: "Spring Semester", amount: "$7,500", status: "active" },
  { label: "Summer Research", amount: "$3,000", status: "upcoming" },
];

export function Disbursement() {
  return (
    <section id="disbursement" className="py-20 sm:py-28 bg-[#0F172A] text-slate-100 scroll-mt-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-sm font-semibold uppercase tracking-wider text-primary">
              Disbursement &amp; Financial Automation
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Seamless, Secure &amp; Direct Fund Allocation.
            </h2>
            <p className="mt-4 text-slate-400 leading-relaxed">
              From first disbursement to final audit, every financial
              transaction is tracked, compliant, and delivered on schedule.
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
                    <h3 className="font-semibold text-white">{cap.title}</h3>
                    <p className="mt-1 text-sm text-slate-400 leading-relaxed">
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
          >
            <div className="rounded-2xl border border-slate-700 bg-slate-800/50 p-2 shadow-xl">
              <div className="rounded-xl bg-slate-900/50 p-6">
                <div className="flex items-center justify-between mb-5">
                  <span className="text-sm font-semibold text-white">
                    Disbursement Ledger
                  </span>
                  <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-[10px] font-medium text-primary">
                    Audit Trail Active
                  </span>
                </div>

                <div className="space-y-2">
                  {transactions.map((tx) => (
                    <div
                      key={tx.student}
                      className="flex items-center justify-between rounded-lg border border-slate-700 bg-slate-800/50 px-4 py-3"
                    >
                      <div>
                        <span className="text-xs font-semibold text-white">{tx.student}</span>
                        <span className="block text-[10px] text-slate-400">{tx.date}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-sm font-bold text-white">{tx.amount}</span>
                        <span className={cn(
                          "rounded-full px-2 py-0.5 text-[10px] font-medium",
                          tx.status === "Disbursed" && "bg-primary/10 text-primary",
                          tx.status === "Pending" && "bg-amber-500/10 text-amber-400",
                          tx.status === "Scheduled" && "bg-blue-500/10 text-blue-400"
                        )}>
                          {tx.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 border-t border-slate-700 pt-5">
                  <span className="text-xs font-semibold text-white block mb-3">
                    Multi-Tranche Schedule
                  </span>
                  <div className="space-y-2">
                    {milestones.map((m) => (
                      <div key={m.label} className="flex items-center gap-3">
                        <div className={cn(
                          "h-2.5 w-2.5 rounded-full",
                          m.status === "completed" && "bg-primary",
                          m.status === "active" && "bg-primary animate-pulse",
                          m.status === "upcoming" && "bg-slate-600"
                        )} />
                        <span className="flex-1 text-xs text-slate-300">{m.label}</span>
                        <span className="text-xs font-semibold text-white">{m.amount}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-5 rounded-lg bg-slate-800 border border-slate-700 p-3 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary" />
                    <span className="text-xs font-medium text-slate-300">
                      1099-T forms auto-generated for all recipients
                    </span>
                  </div>
                  <ArrowRight className="h-4 w-4 text-slate-500" />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
