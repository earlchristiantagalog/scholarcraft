"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

const plans = [
  {
    name: "Starter",
    monthly: 0,
    annual: 0,
    description: "For single community grants and local foundations.",
    features: [
      "1 active scholarship",
      "Up to 100 applications",
      "Basic form builder",
      "Email notifications",
      "Community support",
    ],
    cta: "Start Free",
    popular: false,
  },
  {
    name: "Pro Foundation",
    monthly: 149,
    annual: 119,
    description: "For growing non-profits & mid-sized scholarship funds.",
    features: [
      "Unlimited scholarships",
      "Unlimited applications",
      "AI application screening",
      "Custom domain",
      "Multi-reviewer scoring",
      "Disbursement engine",
      "Priority support",
    ],
    cta: "Start Pro Trial",
    popular: true,
  },
  {
    name: "Enterprise",
    monthly: null,
    annual: null,
    description: "For universities, large foundations, and corporate programs.",
    features: [
      "Everything in Pro",
      "Dedicated SLA",
      "SSO / SAML authentication",
      "Custom CRM integrations",
      "Automated bank transfers",
      "Dedicated account manager",
      "Custom onboarding",
    ],
    cta: "Contact Sales",
    popular: false,
  },
];

export function Pricing() {
  const [annual, setAnnual] = useState(false);

  return (
    <section id="pricing" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-sm font-semibold uppercase tracking-wider text-primary"
          >
            Pricing
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
          >
            Transparent pricing for every institution
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground"
          >
            Start free and scale as your scholarship programs grow.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-8 inline-flex items-center gap-3 rounded-xl border border-border bg-muted/50 p-1"
          >
            <button
              onClick={() => setAnnual(false)}
              className={cn(
                "rounded-lg px-5 py-2.5 text-sm font-medium transition-all",
                !annual
                  ? "bg-card text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              Monthly
            </button>
            <button
              onClick={() => setAnnual(true)}
              className={cn(
                "rounded-lg px-5 py-2.5 text-sm font-medium transition-all",
                annual
                  ? "bg-card text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              Annual
              <span className="ml-1.5 inline-flex items-center rounded-full bg-primary/10 px-2 py-0.5 text-xs font-semibold text-primary">
                Save 20%
              </span>
            </button>
          </motion.div>
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-3">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={cn(
                "relative rounded-2xl border bg-card p-8 shadow-sm transition-all duration-300 hover:shadow-xl",
                plan.popular
                  ? "border-primary/40 shadow-lg shadow-primary/10"
                  : "border-border/60 hover:border-primary/20"
              )}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="inline-flex items-center gap-1 rounded-full bg-primary px-4 py-1 text-xs font-semibold text-primary-foreground shadow-lg shadow-primary/20">
                    <Sparkles className="h-3 w-3" />
                    Most Popular
                  </span>
                </div>
              )}

              <div>
                <h3 className="text-xl font-bold text-foreground">{plan.name}</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  {plan.description}
                </p>
              </div>

              <div className="mt-6">
                {plan.monthly !== null ? (
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-bold text-foreground">
                      ${annual ? plan.annual : plan.monthly}
                    </span>
                    <span className="text-muted-foreground">/mo</span>
                  </div>
                ) : (
                  <div className="text-4xl font-bold text-foreground">Custom</div>
                )}
              </div>

              <ul className="mt-8 space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span className="text-sm text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#"
                className={cn(
                  "mt-8 block rounded-xl py-3 text-center text-sm font-semibold transition-all",
                  plan.popular
                    ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20 hover:bg-primary-dark hover:shadow-xl"
                    : "border border-border bg-card text-foreground hover:bg-muted hover:shadow-md"
                )}
              >
                {plan.cta}
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
