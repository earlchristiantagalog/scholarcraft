"use client";

import { motion } from "framer-motion";
import { LayoutTemplate, Settings, Trophy } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: LayoutTemplate,
    title: "Choose a Template",
    description:
      "Select pre-configured templates for Merit-based, Need-based, or Community grants. Each template includes optimized application flows.",
  },
  {
    number: "02",
    icon: Settings,
    title: "Customize & Publish",
    description:
      "Set eligibility criteria, upload your branding, configure review workflows, and publish your custom .org domain in minutes.",
  },
  {
    number: "03",
    icon: Trophy,
    title: "Review & Award",
    description:
      "Collect submissions, auto-score candidates with AI, run multi-reviewer evaluations, and issue disbursement notifications.",
  },
];

export function HowItWorks() {
  return (
    <section id="solutions" className="py-20 sm:py-28 bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-sm font-semibold uppercase tracking-wider text-primary"
          >
            How It Works
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
          >
            From setup to disbursement in three steps
          </motion.h2>
        </div>

        <div className="relative mt-16">
          <div className="absolute top-12 left-0 right-0 hidden h-px bg-gradient-to-r from-transparent via-border to-transparent sm:block" />

          <div className="grid gap-8 sm:grid-cols-3">
            {steps.map((step, i) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="relative text-center"
              >
                <div className="relative mx-auto mb-6 flex h-24 w-24 items-center justify-center">
                  <div className="absolute inset-0 rounded-full bg-primary/10" />
                  <div className="relative flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg shadow-primary/20">
                    <step.icon className="h-7 w-7" />
                  </div>
                  <span className="absolute -top-2 -right-2 flex h-8 w-8 items-center justify-center rounded-full bg-card border border-border text-xs font-bold text-muted-foreground shadow-sm">
                    {step.number}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-foreground">
                  {step.title}
                </h3>
                <p className="mt-3 text-muted-foreground leading-relaxed max-w-sm mx-auto">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
