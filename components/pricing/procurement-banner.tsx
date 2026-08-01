"use client";

import { motion } from "framer-motion";
import { ShieldCheck, FileText, ArrowRight } from "lucide-react";

export function ProcurementBanner() {
  return (
    <section className="py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-2xl bg-[#0F172A] border border-slate-800 p-8 sm:p-12"
        >
          <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary mb-5">
                <ShieldCheck className="h-3.5 w-3.5" />
                Enterprise Procurement
              </div>
              <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Need Custom Procurement, PO Billing, or Security Vetting?
              </h2>
              <p className="mt-4 text-slate-400 leading-relaxed">
                We regularly partner with university IT departments, procurement
                boards, and corporate legal teams. We support custom PO invoicing,
                MSA agreements, and security questionnaires.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
              <a
                href="#"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-600 bg-slate-800/50 px-6 py-3 text-sm font-semibold text-slate-200 shadow-sm transition-all hover:bg-slate-800 hover:border-slate-500"
              >
                <FileText className="h-4 w-4" />
                Request Security &amp; Compliance Kit
              </a>
              <a
                href="#"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-primary/20 transition-all hover:bg-primary-dark hover:shadow-xl"
              >
                Talk to Procurement Specialist
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
