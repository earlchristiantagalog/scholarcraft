"use client";

import { motion } from "framer-motion";
import { Upload, FileText } from "lucide-react";

export function ProcurementCenter() {
  return (
    <section className="py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-2xl bg-[#0F172A] border border-slate-800 overflow-hidden"
        >
          <div className="grid lg:grid-cols-2">
            <div className="p-8 sm:p-12">
              <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary mb-5">
                <FileText className="h-3.5 w-3.5" />
                RFP Rapid Response
              </div>
              <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Have an Active RFP or Procurement Questionnaire?
              </h2>
              <p className="mt-4 text-slate-400 leading-relaxed">
                Our enterprise deployment team completes security questionnaires
                (SIG/CAIQ), VPAT accessibility reviews, and custom MSAs within
                48 business hours. We understand institutional procurement
                timelines and compliance requirements.
              </p>
              <div className="mt-6 flex flex-wrap gap-4">
                <div className="flex items-center gap-2 text-sm text-slate-300">
                  <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                  SIG / CAIQ Questionnaires
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-300">
                  <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                  VPAT 2.4 Accessibility Reports
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-300">
                  <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                  Custom MSA Agreements
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-300">
                  <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                  PO / Wire Invoicing
                </div>
              </div>
            </div>

            <div className="flex items-center justify-center p-8 sm:p-12 bg-slate-900/50 border-l border-slate-800">
              <div className="w-full max-w-sm space-y-4">
                <button className="w-full flex items-center justify-center gap-3 rounded-xl border border-slate-700 bg-slate-800/50 px-6 py-5 text-sm font-semibold text-white transition-all hover:border-primary/40 hover:bg-slate-800 hover:shadow-lg hover:shadow-primary/5 group">
                  <Upload className="h-5 w-5 text-slate-400 group-hover:text-primary transition-colors" />
                  <div className="text-left">
                    <span className="block">Upload RFP / Security Questionnaire</span>
                    <span className="text-[10px] text-slate-500 font-normal">PDF, DOCX up to 25MB</span>
                  </div>
                </button>
                <button className="w-full flex items-center justify-center gap-3 rounded-xl border border-slate-700 bg-slate-800/50 px-6 py-5 text-sm font-semibold text-white transition-all hover:border-primary/40 hover:bg-slate-800 hover:shadow-lg hover:shadow-primary/5 group">
                  <FileText className="h-5 w-5 text-slate-400 group-hover:text-primary transition-colors" />
                  <div className="text-left">
                    <span className="block">Request VPAT 2.4 / Accessibility Report</span>
                    <span className="text-[10px] text-slate-500 font-normal">Instant download</span>
                  </div>
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
