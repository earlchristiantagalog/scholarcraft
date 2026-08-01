"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const faqs = [
  {
    question: "Are there any transaction or disbursement percentage fees on grant payouts?",
    answer:
      "No. ScholarCraft never charges percentage fees on disbursements. Your payment gateway (Stripe, ACH provider) may charge standard processing fees, but ScholarCraft itself takes zero cut from your grant funds. What you allocate to students is what they receive.",
  },
  {
    question: "What happens if we exceed our annual application limits?",
    answer:
      "We'll notify you when you reach 80% and 95% of your limit. If you exceed the limit, your portal continues to accept applications — we simply invoice the overage at a per-application rate ($0.50/app for Starter, $0.25/app for Pro). Enterprise plans have unlimited applications, so this never applies.",
  },
  {
    question: "Can we pay via Purchase Order (PO) or Bank Wire?",
    answer:
      "Yes. Enterprise and Higher Ed customers can pay via Purchase Order, bank wire, or ACH. We provide Net-30 terms for qualified institutions. Contact our procurement team to set up PO billing and receive a formal quote.",
  },
  {
    question: "Do you offer discounts for registered 501(c)(3) non-profits and public universities?",
    answer:
      "Absolutely. Registered 501(c)(3) non-profits receive 15% off any paid plan. Public universities and government agencies receive 10% off. These discounts stack with annual billing savings. Verify your status during signup or contact sales.",
  },
  {
    question: "Can we upgrade or downgrade our plan mid-season?",
    answer:
      "Yes, you can change your plan at any time. Upgrades take effect immediately with prorated billing. Downgrades take effect at the start of your next billing cycle. There are no penalty fees for changing plans.",
  },
];

export function PricingFAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-sm font-semibold uppercase tracking-wider text-primary"
          >
            FAQ
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
          >
            Pricing questions, answered
          </motion.h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="rounded-xl border border-border/60 bg-card shadow-sm overflow-hidden"
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="flex w-full items-center justify-between p-5 text-left"
                aria-expanded={open === i}
              >
                <span className="text-sm font-semibold text-foreground pr-4">
                  {faq.question}
                </span>
                <ChevronDown
                  className={cn(
                    "h-5 w-5 shrink-0 text-muted-foreground transition-transform duration-200",
                    open === i && "rotate-180"
                  )}
                />
              </button>
              <AnimatePresence>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="px-5 pb-5 text-sm text-muted-foreground leading-relaxed">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
