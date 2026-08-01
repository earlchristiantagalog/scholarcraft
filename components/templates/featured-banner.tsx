"use client";

import { motion } from "framer-motion";
import { GraduationCap, ArrowRight, Star, Building2 } from "lucide-react";

export function FeaturedBanner() {
  return (
    <section className="py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0F172A] to-slate-800 px-8 py-12 sm:px-16 sm:py-16"
        >
          <div className="absolute inset-0 -z-10">
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-primary/5 rounded-full blur-3xl" />
          </div>

          <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary mb-5">
                <Star className="h-3 w-3 fill-primary" />
                Featured Blueprint
              </div>
              <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                The All-In-One University Foundation Blueprint
              </h2>
              <p className="mt-4 text-slate-400 leading-relaxed">
                Includes pre-built FERPA compliance forms, automated Registrar
                verification, and multi-department approval routing. The most
                deployed template across higher education institutions.
              </p>

              <div className="mt-6 flex items-center gap-6">
                <div className="flex items-center gap-2">
                  <Building2 className="h-4 w-4 text-primary" />
                  <span className="text-sm text-slate-300">
                    Used by <span className="font-bold text-white">120+</span> institutions
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <GraduationCap className="h-4 w-4 text-primary" />
                  <span className="text-sm text-slate-300">
                    Disbursed <span className="font-bold text-white">$18M+</span>
                  </span>
                </div>
              </div>

              <button className="mt-8 inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-primary/30 transition-all hover:bg-primary-dark hover:shadow-xl hover:shadow-primary/40">
                Deploy Blueprint in 1-Click
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            <div className="hidden lg:block">
              <div className="rounded-2xl border border-slate-700 bg-slate-800/50 p-6 shadow-2xl">
                <div className="flex items-center gap-2 mb-4">
                  <div className="h-3 w-3 rounded-full bg-destructive/60" />
                  <div className="h-3 w-3 rounded-full bg-yellow-400/60" />
                  <div className="h-3 w-3 rounded-full bg-green-400/60" />
                  <span className="ml-3 text-xs text-slate-400">
                    grants.university.edu
                  </span>
                </div>
                <div className="space-y-3">
                  <div className="h-4 w-1/3 rounded bg-slate-700" />
                  <div className="h-3 w-2/3 rounded bg-slate-700/60" />
                  <div className="grid grid-cols-2 gap-3 mt-4">
                    <div className="h-20 rounded-lg border border-slate-700 bg-slate-800/50 p-3">
                      <div className="h-2 w-1/2 rounded bg-primary/30 mb-2" />
                      <div className="h-2 w-3/4 rounded bg-slate-700/60" />
                    </div>
                    <div className="h-20 rounded-lg border border-slate-700 bg-slate-800/50 p-3">
                      <div className="h-2 w-1/2 rounded bg-primary/30 mb-2" />
                      <div className="h-2 w-3/4 rounded bg-slate-700/60" />
                    </div>
                  </div>
                  <div className="h-10 rounded-lg bg-primary/20 mt-3" />
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
