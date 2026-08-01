"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, FileCode, Webhook, Gauge, Clock, Server, Database } from "lucide-react";
import { cn } from "@/lib/utils";

const specs = [
  {
    category: "API Access",
    icon: FileCode,
    items: [
      { label: "REST API", value: "Full CRUD operations on all resources" },
      { label: "GraphQL", value: "Query-optimized endpoint for complex reads" },
      { label: "Rate Limit", value: "10,000 requests/min (Enterprise: 50,000)" },
      { label: "API Versioning", value: "v1 (stable), v2 (beta)" },
      { label: "SDKs", value: "Python, Node.js, Ruby, Java" },
    ],
  },
  {
    category: "Webhooks",
    icon: Webhook,
    items: [
      { label: "Event Types", value: "application.submitted, award.disbursed, review.completed" },
      { label: "Retry Policy", value: "3 attempts with exponential backoff" },
      { label: "Signature Verification", value: "HMAC-SHA256 with rotating secrets" },
      { label: "Delivery SLA", value: "< 30 seconds for 99th percentile" },
    ],
  },
  {
    category: "Performance",
    icon: Gauge,
    items: [
      { label: "Uptime SLA", value: "99.99% (Enterprise)" },
      { label: "Page Load", value: "< 1.5s (LCP, P95)" },
      { label: "API Latency", value: "< 200ms (P95)" },
      { label: "Concurrent Users", value: "10,000+ per portal" },
    ],
  },
  {
    category: "Data Retention",
    icon: Clock,
    items: [
      { label: "Application Data", value: "Indefinite (configurable)" },
      { label: "Audit Logs", value: "7 years minimum" },
      { label: "File Storage", value: "99.999999999% durability (S3)" },
      { label: "Backup Frequency", value: "Every 6 hours, cross-region" },
    ],
  },
  {
    category: "Infrastructure",
    icon: Server,
    items: [
      { label: "Hosting", value: "AWS us-east-1, eu-west-1, ap-southeast-1" },
      { label: "CDN", value: "CloudFront global edge network" },
      { label: "Database", value: "PostgreSQL 16 (RDS Multi-AZ)" },
      { label: "Caching", value: "Redis 7 (ElastiCache)" },
    ],
  },
  {
    category: "Compliance",
    icon: Database,
    items: [
      { label: "Certifications", value: "SOC-2 Type II, ISO 27001" },
      { label: "Data Processing", value: "FERPA, GDPR, CCPA compliant" },
      { label: "Penetration Testing", value: "Annual third-party audit" },
      { label: "Incident Response", value: "< 1 hour acknowledgment SLA" },
    ],
  },
];

export function TechSpecModal() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-2xl border border-border/60 bg-card p-8 sm:p-12 text-center shadow-sm"
          >
            <h3 className="text-2xl font-bold text-foreground">
              Need a complete list of technical specifications?
            </h3>
            <p className="mt-3 text-muted-foreground max-w-xl mx-auto">
              Access our full API documentation, webhook reference, rate limits,
              uptime guarantees, and infrastructure details.
            </p>
            <button
              onClick={() => setOpen(true)}
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#0F172A] px-6 py-3 text-sm font-semibold text-white shadow-lg transition-all hover:bg-slate-800 hover:shadow-xl"
            >
              <FileCode className="h-4 w-4" />
              Open Full Tech Spec Sheet
            </button>
          </motion.div>
        </div>
      </section>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm"
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="fixed right-0 top-0 bottom-0 z-50 w-full max-w-2xl overflow-y-auto bg-card border-l border-border shadow-2xl"
            >
              <div className="sticky top-0 z-10 flex items-center justify-between border-b border-border bg-card/95 backdrop-blur-sm px-6 py-4">
                <div>
                  <h3 className="text-lg font-bold text-foreground">
                    Technical Specifications
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    ScholarCraft Platform v2.4
                  </p>
                </div>
                <button
                  onClick={() => setOpen(false)}
                  className="rounded-lg p-2 text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
                  aria-label="Close"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="p-6 space-y-8">
                {specs.map((section) => (
                  <div key={section.category}>
                    <div className="flex items-center gap-2 mb-4">
                      <section.icon className="h-5 w-5 text-primary" />
                      <h4 className="text-sm font-bold text-foreground">
                        {section.category}
                      </h4>
                    </div>
                    <div className="rounded-xl border border-border/60 overflow-hidden">
                      {section.items.map((item, i) => (
                        <div
                          key={item.label}
                          className={cn(
                            "flex items-start gap-4 px-4 py-3",
                            i !== section.items.length - 1 && "border-b border-border/40"
                          )}
                        >
                          <span className="text-xs font-semibold text-foreground min-w-[140px]">
                            {item.label}
                          </span>
                          <span className="text-xs text-muted-foreground">
                            {item.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
