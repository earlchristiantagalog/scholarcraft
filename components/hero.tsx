"use client";

import { motion } from "framer-motion";
import { ArrowRight, Play, Sparkles } from "lucide-react";
const logos = [
  { name: "Stanford University", width: 120 },
  { name: "Ford Foundation", width: 110 },
  { name: "Tech Grants", width: 90 },
  { name: "Rotary Club", width: 100 },
  { name: "Harvard", width: 95 },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute top-40 right-0 w-[400px] h-[400px] bg-primary/3 rounded-full blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-accent px-4 py-1.5 text-sm font-medium text-accent-foreground"
          >
            <Sparkles className="h-3.5 w-3.5 text-primary" />
            New: Automated AI Essay Scoring &amp; Verification
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mx-auto mt-8 max-w-4xl text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl"
          >
            Build &amp; Launch Scholarship Portals in{" "}
            <span className="bg-gradient-to-r from-primary to-primary-light bg-clip-text text-transparent">
              Minutes
            </span>
            , Not Months.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-muted-foreground"
          >
            The all-in-one no-code builder for foundations, universities, and
            enterprise donors to create accessible application portals, accept
            submissions, and award grants seamlessly.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <a
              href="#"
              className="inline-flex items-center gap-2 rounded-xl bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition-all hover:bg-primary-dark hover:shadow-xl hover:shadow-primary/30"
            >
              Start Building Free
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#"
              className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-7 py-3.5 text-sm font-semibold text-card-foreground shadow-sm transition-all hover:bg-muted hover:shadow-md"
            >
              <Play className="h-4 w-4" />
              Book a Demo
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-16"
          >
            <p className="text-sm font-medium text-muted-foreground mb-6">
              Trusted by 250+ institutions and $50M+ disbursed in grants.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
              {logos.map((logo) => (
                <div
                  key={logo.name}
                  className="flex items-center gap-2 text-muted-foreground/50 grayscale transition-all hover:grayscale-0 hover:text-muted-foreground"
                >
                  <div className="h-6 w-6 rounded bg-muted-foreground/20" />
                  <span className="text-sm font-medium">{logo.name}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="mt-20 relative mx-auto max-w-5xl"
        >
          <div className="rounded-2xl border border-border/60 bg-card p-2 shadow-2xl shadow-primary/5">
            <div className="rounded-xl bg-muted/30 p-6 sm:p-8">
              <div className="flex items-center gap-2 mb-6">
                <div className="h-3 w-3 rounded-full bg-destructive/60" />
                <div className="h-3 w-3 rounded-full bg-yellow-400/60" />
                <div className="h-3 w-3 rounded-full bg-green-400/60" />
                <span className="ml-3 text-xs font-medium text-muted-foreground">
                  scholarcraft.io/builder
                </span>
              </div>

              <div className="grid gap-6 sm:grid-cols-3">
                <div className="rounded-xl border border-border/60 bg-card p-4 shadow-sm">
                  <div className="mb-3 flex items-center gap-2">
                    <div className="h-2 w-2 rounded-full bg-primary" />
                    <span className="text-xs font-semibold text-foreground">
                      Applicant Form
                    </span>
                  </div>
                  <div className="space-y-2">
                    <div className="h-8 rounded-lg bg-muted" />
                    <div className="h-8 rounded-lg bg-muted" />
                    <div className="h-8 rounded-lg bg-muted" />
                  </div>
                </div>
                <div className="rounded-xl border border-primary/20 bg-accent/50 p-4 shadow-sm">
                  <div className="mb-3 flex items-center gap-2">
                    <div className="h-2 w-2 rounded-full bg-primary" />
                    <span className="text-xs font-semibold text-foreground">
                      Eligibility Engine
                    </span>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <div className="h-4 w-4 rounded border border-primary/40 bg-primary/10" />
                      <div className="h-3 flex-1 rounded bg-primary/10" />
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="h-4 w-4 rounded border border-primary/40 bg-primary/10" />
                      <div className="h-3 flex-1 rounded bg-primary/10" />
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="h-4 w-4 rounded border border-primary/40 bg-primary/10" />
                      <div className="h-3 flex-1 rounded bg-primary/10" />
                    </div>
                  </div>
                </div>
                <div className="rounded-xl border border-border/60 bg-card p-4 shadow-sm">
                  <div className="mb-3 flex items-center gap-2">
                    <div className="h-2 w-2 rounded-full bg-primary" />
                    <span className="text-xs font-semibold text-foreground">
                      Disbursement Rules
                    </span>
                  </div>
                  <div className="space-y-2">
                    <div className="h-8 rounded-lg bg-muted" />
                    <div className="h-8 rounded-lg bg-muted" />
                    <div className="h-8 rounded-lg bg-muted" />
                  </div>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-center gap-3">
                <div className="h-2 w-16 rounded-full bg-primary/30" />
                <div className="h-2 w-8 rounded-full bg-muted" />
                <div className="h-2 w-12 rounded-full bg-muted" />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
