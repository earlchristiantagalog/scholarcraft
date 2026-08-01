"use client";

import { motion } from "framer-motion";
import { ArrowRight, MessageSquare } from "lucide-react";

export function TemplatesCTA() {
  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-3xl bg-gradient-to-br from-[#0F172A] to-slate-800 px-8 py-16 sm:px-16 sm:py-20 text-center"
        >
          <h2 className="mx-auto max-w-3xl text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Need a custom template designed for your institution?
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg text-slate-400">
            Our solutions team can digitize your legacy PDF or paper application
            into a turnkey ScholarCraft template for free.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="#"
              className="inline-flex items-center gap-2 rounded-xl bg-primary px-8 py-4 text-sm font-semibold text-white shadow-lg shadow-primary/30 transition-all hover:bg-primary-dark hover:shadow-xl hover:shadow-primary/40"
            >
              Request Free Migration
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-600 bg-slate-800/50 px-8 py-4 text-sm font-semibold text-slate-200 shadow-sm transition-all hover:bg-slate-800 hover:border-slate-500 hover:shadow-md"
            >
              <MessageSquare className="h-4 w-4" />
              Talk to a Portal Specialist
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
