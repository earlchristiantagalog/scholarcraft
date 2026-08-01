"use client";

import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";

export function SolutionsCTA() {
  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0F172A] to-slate-800 px-8 py-16 sm:px-16 sm:py-20 text-center"
        >
          <div className="absolute inset-0 -z-10">
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-primary/5 rounded-full blur-3xl" />
          </div>

          <h2 className="mx-auto max-w-3xl text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Ready to modernize your scholarship operations?
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg text-slate-400">
            Schedule a 1-on-1 walkthrough with an institutional grant specialist
            and see ScholarCraft in action for your specific use case.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="#"
              className="inline-flex items-center gap-2 rounded-xl bg-primary px-8 py-4 text-sm font-semibold text-white shadow-lg shadow-primary/30 transition-all hover:bg-primary-dark hover:shadow-xl hover:shadow-primary/40"
            >
              Schedule Persona Demo
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-600 bg-slate-800/50 px-8 py-4 text-sm font-semibold text-slate-200 shadow-sm transition-all hover:bg-slate-800 hover:border-slate-500 hover:shadow-md"
            >
              <Play className="h-4 w-4" />
              Explore Live Sample Portal
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
