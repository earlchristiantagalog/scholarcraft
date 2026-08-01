"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Download, Sparkles } from "lucide-react";

const badges = [
  { label: "SOC-2 Type II", color: "from-primary to-emerald-400" },
  { label: "FERPA Compliant", color: "from-blue-500 to-cyan-400" },
  { label: "GDPR Compliant", color: "from-violet-500 to-purple-400" },
  { label: "ISO 27001 Certified", color: "from-amber-500 to-orange-400" },
  { label: "99.99% Uptime SLA", color: "from-rose-500 to-pink-400" },
];

export function EnterpriseHero() {
  return (
    <section className="relative overflow-hidden bg-slate-950 pt-32 pb-20 sm:pt-40 sm:pb-28">
      <div className="absolute inset-0 -z-10">
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              "radial-gradient(circle at 25% 25%, rgba(16,185,129,0.08) 0%, transparent 50%), radial-gradient(circle at 75% 75%, rgba(16,185,129,0.05) 0%, transparent 50%)",
          }}
        />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-sm font-medium text-primary"
          >
            <Sparkles className="h-3.5 w-3.5" />
            Institutional Grade Infrastructure
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mx-auto mt-8 max-w-5xl text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl"
          >
            Built for Scale.{" "}
            <span className="bg-gradient-to-r from-primary to-primary-light bg-clip-text text-transparent">
              Governed by Enterprise Security.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-400"
          >
            The unified scholarship and grant management platform designed for
            university systems, corporate foundations, and high-volume grantors
            requiring strict compliance, SIS integration, and custom SLAs.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <a
              href="#"
              className="inline-flex items-center gap-2 rounded-xl bg-primary px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-primary/30 transition-all hover:bg-primary-dark hover:shadow-xl hover:shadow-primary/40"
            >
              <ShieldCheck className="h-4 w-4" />
              Schedule Security &amp; IT Briefing
            </a>
            <a
              href="#"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-white/5 px-7 py-3.5 text-sm font-semibold text-slate-200 backdrop-blur-sm transition-all hover:bg-white/10 hover:border-slate-600"
            >
              <Download className="h-4 w-4" />
              Download Security &amp; Compliance Whitepaper
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-16"
        >
          <div className="flex flex-wrap items-center justify-center gap-3">
            {badges.map((badge, i) => (
              <motion.div
                key={badge.label}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6 + i * 0.08 }}
                className="group flex items-center gap-2.5 rounded-xl border border-slate-800 bg-slate-900/50 px-5 py-3 transition-all duration-200 hover:border-primary/40 hover:bg-slate-800/50 hover:shadow-lg hover:shadow-primary/5"
              >
                <div className={`h-2 w-2 rounded-full bg-gradient-to-r ${badge.color}`} />
                <span className="text-sm font-medium text-slate-300 group-hover:text-white transition-colors">
                  {badge.label}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
