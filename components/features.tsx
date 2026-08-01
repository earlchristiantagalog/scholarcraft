"use client";

import { motion } from "framer-motion";
import { Layers, Brain, Users, CreditCard } from "lucide-react";

const features = [
  {
    icon: Layers,
    title: "Custom White-Label Portals",
    description:
      "Drag-and-drop form builder, custom domain support, and branded applicant portals that reflect your institution's identity.",
    span: "sm:col-span-2",
    gradient: "from-primary/10 to-primary/5",
  },
  {
    icon: Brain,
    title: "AI Application Screening",
    description:
      "Automatically filter ineligible candidates and summarize applicant profiles with intelligent scoring.",
    span: "sm:col-span-1",
    gradient: "from-violet-500/10 to-violet-500/5",
  },
  {
    icon: Users,
    title: "Multi-Reviewer Scoring Matrix",
    description:
      "Collaborative scoring dashboards for committee members with blind review mode to ensure fairness.",
    span: "sm:col-span-1",
    gradient: "from-blue-500/10 to-blue-500/5",
  },
  {
    icon: CreditCard,
    title: "Direct Disbursement Engine",
    description:
      "Secure integration with Stripe, ACH, and university registrar systems for instant payouts and grant disbursements.",
    span: "sm:col-span-2",
    gradient: "from-amber-500/10 to-amber-500/5",
  },
];

export function Features() {
  return (
    <section id="features" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-sm font-semibold uppercase tracking-wider text-primary"
          >
            Features
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
          >
            Everything you need to manage scholarships
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground"
          >
            From application collection to fund disbursement, ScholarCraft
            handles every step of the scholarship lifecycle.
          </motion.p>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-3">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`group relative overflow-hidden rounded-2xl border border-border/60 bg-card p-8 shadow-sm transition-all duration-300 hover:shadow-xl hover:shadow-primary/5 hover:border-primary/20 ${feature.span}`}
            >
              <div
                className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 transition-opacity duration-300 group-hover:opacity-100`}
              />
              <div className="relative">
                <div className="mb-5 inline-flex items-center justify-center rounded-xl bg-primary/10 p-3">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-foreground">
                  {feature.title}
                </h3>
                <p className="mt-3 text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
