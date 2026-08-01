"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

export function PricingHero({
  annual,
  onAnnualChange,
}: {
  annual: boolean;
  onAnnualChange: (v: boolean) => void;
}) {
  return (
    <section className="relative overflow-hidden pt-32 pb-12 sm:pt-40 sm:pb-16">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-primary/5 rounded-full blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-accent px-4 py-1.5 text-sm font-medium text-accent-foreground"
          >
            <Sparkles className="h-3.5 w-3.5 text-primary" />
            Transparent &amp; Predictable Investment
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mx-auto mt-8 max-w-4xl text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl"
          >
            Simple Pricing for{" "}
            <span className="bg-gradient-to-r from-primary to-primary-light bg-clip-text text-transparent">
              Grants of Any Scale.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-muted-foreground"
          >
            No hidden application fees. No surprise per-applicant tax. Choose the
            plan that fits your fund size and governance requirements.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-10 flex justify-center"
        >
          <div className="relative inline-flex items-center gap-3 rounded-2xl border border-border bg-muted/50 p-1.5">
            <button
              onClick={() => onAnnualChange(false)}
              className={cn(
                "relative rounded-xl px-6 py-3 text-sm font-medium transition-all duration-300",
                !annual
                  ? "bg-card text-foreground shadow-md"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              Monthly Billing
            </button>
            <button
              onClick={() => onAnnualChange(true)}
              className={cn(
                "relative rounded-xl px-6 py-3 text-sm font-medium transition-all duration-300",
                annual
                  ? "bg-card text-foreground shadow-md"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              Annual Billing
              <span className="absolute -top-2.5 -right-3 rounded-full bg-primary px-2 py-0.5 text-[10px] font-bold text-white shadow-lg shadow-primary/30 animate-pulse">
                Save 20%
              </span>
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
