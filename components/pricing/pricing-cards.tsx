"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import {
  Check, Sparkles, Info, Zap, Building2,
  ArrowRight
} from "lucide-react";
import { cn } from "@/lib/utils";

interface Plan {
  name: string;
  badge: string;
  description: string;
  monthly: number | null;
  annual: number | null;
  features: { text: string; tooltip?: string }[];
  cta: string;
  popular: boolean;
  icon: typeof Zap;
  color: string;
}

const plans: Plan[] = [
  {
    name: "Starter",
    badge: "Pay As You Grow",
    description: "Everything you need to launch a single, high-impact scholarship.",
    monthly: 0,
    annual: 0,
    features: [
      { text: "1 Active Scholarship Portal" },
      { text: "Up to 250 Applications / year" },
      { text: "Standard Form Builder & Custom Fields" },
      { text: "Basic Email Notifications & CSV Export" },
      { text: "SSL & Standard Security" },
    ],
    cta: "Start Free Portal",
    popular: false,
    icon: Zap,
    color: "text-blue-500",
  },
  {
    name: "Pro Foundation",
    badge: "Most Popular",
    description: "Complete automation and AI screening for established grant programs.",
    monthly: 199,
    annual: 159,
    features: [
      { text: "Unlimited Active Scholarships" },
      { text: "Up to 2,500 Applications / year" },
      { text: "Custom Domain", tooltip: "Connect grants.yourorg.org with automatic SSL provisioning" },
      { text: "AI Essay Screening & Plagiarism Detection", tooltip: "NLP-powered scoring with originality verification for thousands of essays" },
      { text: "Blind Review Mode & Multi-Reviewer Rubrics", tooltip: "Automated applicant anonymization with weighted scoring matrices" },
      { text: "Direct ACH / Stripe Disbursement Setup" },
    ],
    cta: "Start 14-Day Free Trial",
    popular: true,
    icon: Sparkles,
    color: "text-primary",
  },
  {
    name: "Enterprise & Higher Ed",
    badge: "Institutional Grade",
    description: "Enterprise security, multi-department administration, and deep SIS/CRM integrations.",
    monthly: null,
    annual: null,
    features: [
      { text: "Unlimited Applications & Grants" },
      { text: "SIS / CRM Integration", tooltip: "Native connectors for Banner, Workday, and Salesforce Education Cloud" },
      { text: "Single Sign-On (SSO / SAML 2.0 & Okta)", tooltip: "Enterprise identity federation with Azure AD, Okta, and Google Workspace" },
      { text: "Dedicated Account Manager & Migration Specialist" },
      { text: "Custom SLA, SOC-2 Type II & FERPA Compliance Pack" },
      { text: "Multi-Tranche Disbursement & Automated Tax Forms (1099/1098-T)", tooltip: "Schedule recurring semester payouts with auto-generated IRS forms" },
    ],
    cta: "Schedule Institutional Demo",
    popular: false,
    icon: Building2,
    color: "text-violet-500",
  },
];

function AnimatedPrice({ value, prefix = "$" }: { value: number | null; prefix?: string }) {
  const [display, setDisplay] = useState(value ?? 0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (value === null) return;
    if (!inView) return;
    const duration = 600;
    const start = display;
    const diff = value - start;
    const startTime = performance.now();

    const animate = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(start + diff * eased));
      if (progress < 1) requestAnimationFrame(animate);
    };

    requestAnimationFrame(animate);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, inView]);

  if (value === null) {
    return <span ref={ref}>Custom</span>;
  }

  return (
    <span ref={ref}>
      {prefix}{display}
    </span>
  );
}

export function PricingCards({ annual }: { annual: boolean }) {
  return (
    <section className="pb-20 sm:pb-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-3 lg:items-start">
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
                  ? "border-primary/40 shadow-xl shadow-primary/10 z-10 lg:scale-105 lg:-my-4"
                  : "border-border/60 hover:border-primary/20"
              )}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="inline-flex items-center gap-1 rounded-full bg-primary px-4 py-1 text-xs font-bold text-white shadow-lg shadow-primary/30">
                    <Sparkles className="h-3 w-3" />
                    {plan.badge}
                  </span>
                </div>
              )}

              <div className="flex items-center gap-3 mb-4">
                <div className={cn("flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10", plan.color)}>
                  <plan.icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-foreground">{plan.name}</h3>
                  {!plan.popular && (
                    <span className="rounded-full bg-muted px-2 py-0.5 text-[10px] font-semibold text-muted-foreground">
                      {plan.badge}
                    </span>
                  )}
                </div>
              </div>

              <p className="text-sm text-muted-foreground mb-6">{plan.description}</p>

              <div className="mb-8">
                {plan.monthly !== null ? (
                  <div className="flex items-baseline gap-1">
                    <span className="text-5xl font-bold text-foreground">
                      <AnimatedPrice value={annual ? plan.annual : plan.monthly} />
                    </span>
                    <span className="text-muted-foreground">/mo</span>
                  </div>
                ) : (
                  <div className="text-5xl font-bold text-foreground">Custom</div>
                )}
                {plan.monthly !== null && plan.monthly > 0 && annual && (
                  <p className="mt-1 text-xs text-primary font-medium">
                    Save ${(plan.monthly - (plan.annual ?? 0)) * 12}/year
                  </p>
                )}
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feat) => (
                  <li key={feat.text} className="flex items-start gap-3">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <div className="flex items-center gap-1.5">
                      <span className="text-sm text-muted-foreground">{feat.text}</span>
                      {feat.tooltip && (
                        <div className="group relative">
                          <Info className="h-3.5 w-3.5 text-muted-foreground/50 cursor-help" />
                          <div className="pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-56 rounded-lg border border-border bg-card p-3 text-xs text-muted-foreground shadow-xl opacity-0 group-hover:opacity-100 transition-opacity z-50">
                            {feat.tooltip}
                          </div>
                        </div>
                      )}
                    </div>
                  </li>
                ))}
              </ul>

              <button
                className={cn(
                  "w-full rounded-xl py-3.5 text-sm font-semibold transition-all",
                  plan.popular
                    ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20 hover:bg-primary-dark hover:shadow-xl hover:shadow-primary/30"
                    : plan.name.includes("Enterprise")
                    ? "bg-[#0F172A] text-white shadow-lg hover:bg-slate-800 hover:shadow-xl"
                    : "border border-border bg-card text-foreground hover:bg-muted hover:shadow-md"
                )}
              >
                <span className="flex items-center justify-center gap-2">
                  {plan.cta}
                  <ArrowRight className="h-4 w-4" />
                </span>
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
