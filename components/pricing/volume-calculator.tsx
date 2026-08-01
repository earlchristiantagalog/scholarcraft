"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Calculator, ArrowRight, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

const marks = [100, 500, 1000, 2500, 5000, 10000, 25000];

function getRecommendation(apps: number) {
  if (apps <= 250) {
    return {
      plan: "Starter",
      price: 0,
      savings: "Free forever",
      color: "text-blue-500",
    };
  }
  if (apps <= 2500) {
    return {
      plan: "Pro Foundation",
      price: 159,
      savings: "$1,908/yr billed annually",
      color: "text-primary",
    };
  }
  return {
    plan: "Enterprise & Higher Ed",
    price: null,
    savings: "Custom pricing",
    color: "text-violet-500",
  };
}

export function VolumeCalculator() {
  const [value, setValue] = useState(1000);
  const recommendation = useMemo(() => getRecommendation(value), [value]);

  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <div className="text-center mb-12">
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-sm font-semibold uppercase tracking-wider text-primary"
            >
              Volume Estimator
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
            >
              Estimate your annual cost
            </motion.h2>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-2xl border border-border/60 bg-card p-8 shadow-lg"
          >
            <div className="flex items-center gap-3 mb-8">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
                <Calculator className="h-5 w-5 text-primary" />
              </div>
              <span className="text-sm font-semibold text-foreground">
                How many total applications do you process per year?
              </span>
            </div>

            <div className="relative mb-4">
              <input
                type="range"
                min={0}
                max={marks.length - 1}
                step={1}
                value={marks.indexOf(value) >= 0 ? marks.indexOf(value) : 3}
                onChange={(e) => setValue(marks[parseInt(e.target.value)])}
                className="w-full h-2 rounded-full appearance-none cursor-pointer bg-muted accent-primary"
              />
              <div className="flex justify-between mt-3">
                {marks.map((mark) => (
                  <button
                    key={mark}
                    onClick={() => setValue(mark)}
                    className={cn(
                      "text-xs font-medium transition-colors",
                      value === mark ? "text-primary" : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {mark >= 1000 ? `${mark / 1000}K` : mark}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-8 rounded-xl bg-muted/30 p-6">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <span className="text-xs font-semibold text-muted-foreground block mb-1">
                    Recommended Plan
                  </span>
                  <span className={cn("text-2xl font-bold", recommendation.color)}>
                    {recommendation.plan}
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-xs font-semibold text-muted-foreground block mb-1">
                    Estimated Annual Cost
                  </span>
                  {recommendation.price !== null ? (
                    <span className="text-2xl font-bold text-foreground">
                      ${recommendation.price * 12}/yr
                    </span>
                  ) : (
                    <span className="text-2xl font-bold text-foreground">Custom</span>
                  )}
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-3">
                <div className="flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-primary" />
                  <span className="text-xs font-medium text-primary">
                    {value.toLocaleString()} applications/yr
                  </span>
                </div>
                <div className="flex items-center gap-2 rounded-full bg-accent px-3 py-1.5">
                  <span className="text-xs font-medium text-accent-foreground">
                    {recommendation.savings}
                  </span>
                </div>
              </div>
            </div>

            <button className="mt-6 w-full flex items-center justify-center gap-2 rounded-xl bg-primary py-3.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition-all hover:bg-primary-dark hover:shadow-xl hover:shadow-primary/30">
              Get Started with {recommendation.plan}
              <ArrowRight className="h-4 w-4" />
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
