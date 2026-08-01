"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const faqs = [
  {
    question: "How does ScholarCraft handle FERPA, GDPR, and SOC-2 compliance?",
    answer:
      "ScholarCraft is built from the ground up with institutional compliance in mind. We maintain SOC-2 Type II certification, full FERPA compliance for student records, and GDPR compliance for international applicants. All data is encrypted at rest with AES-256 and in transit with TLS 1.3. We undergo annual third-party audits and provide compliance documentation on request.",
  },
  {
    question: "How do I set up a custom domain for my scholarship portal?",
    answer:
      "Custom domain setup is straightforward. Simply add a CNAME record pointing your subdomain (e.g., scholarships.youruniversity.edu) to our platform. Our system will automatically provision an SSL certificate and activate your branded portal within minutes. Enterprise customers receive dedicated support for complex DNS configurations and multi-subdomain setups.",
  },
  {
    question: "What payment gateways and disbursement methods are supported?",
    answer:
      "We integrate with Stripe for credit/debit card processing, support ACH direct deposit for US-based disbursements, and offer wire transfer options for international grants. For university partners, we can integrate directly with registrar disbursement systems. All financial transactions are PCI-DSS Level 1 compliant with 256-bit encryption.",
  },
  {
    question: "Can I import existing scholarship data and applications?",
    answer:
      "Yes. ScholarCraft supports bulk import of existing applicant data via CSV/Excel uploads, and our API allows direct integration with legacy systems. Our onboarding team provides white-glove migration support for Enterprise customers to ensure zero data loss during transition.",
  },
  {
    question: "How does the AI application screening work?",
    answer:
      "Our AI screening engine uses natural language processing to automatically evaluate applicant essays, verify eligibility criteria, and score submissions against your custom rubric. It can flag incomplete applications, detect potential fraud, and provide summary profiles for each candidate. Reviewers can override AI recommendations, and all scoring decisions are logged for audit purposes.",
  },
  {
    question: "Is there a limit on the number of reviewers or committee members?",
    answer:
      "Starter plans support up to 3 reviewers per scholarship. Pro Foundation plans offer unlimited reviewers with role-based access control (Admin, Reviewer, Observer). Enterprise plans include advanced permissioning, reviewer assignment rules, and workload balancing features for large committees.",
  },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="enterprise" className="py-20 sm:py-28 bg-muted/30">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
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
            Frequently asked questions
          </motion.h2>
        </div>

        <div className="mt-12 space-y-3">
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
