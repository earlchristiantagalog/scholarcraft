"use client";

import { motion } from "framer-motion";
import { ShieldCheck, FileCheck, Globe, Lock, Clock } from "lucide-react";

const badges = [
  { icon: ShieldCheck, label: "SOC-2 Type II Certified" },
  { icon: FileCheck, label: "FERPA Compliant" },
  { icon: Globe, label: "GDPR Ready" },
  { icon: Lock, label: "256-bit Encryption" },
  { icon: Clock, label: "99.99% Uptime SLA" },
];

export function SecurityBanner() {
  return (
    <section className="relative bg-[#0F172A] border-y border-slate-800 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-2xl font-bold tracking-tight text-white sm:text-3xl"
          >
            Enterprise-Grade Security &amp; Compliance
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-3 text-slate-400 max-w-xl mx-auto"
          >
            Your scholarship data is protected by the same standards used by Fortune 500 enterprises and government institutions.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap items-center justify-center gap-4"
        >
          {badges.map((badge, i) => (
            <motion.div
              key={badge.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="group flex items-center gap-3 rounded-xl border border-slate-700 bg-slate-800/50 px-5 py-3 transition-all duration-200 hover:border-primary/40 hover:bg-slate-800"
            >
              <badge.icon className="h-5 w-5 text-primary" />
              <span className="text-sm font-medium text-slate-200">
                {badge.label}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
