"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Search, Sparkles, X } from "lucide-react";
import { cn } from "@/lib/utils";

const allFeatures = [
  "Drag & Drop Builder", "Conditional Logic", "White-Label Design", "Document Upload",
  "Multi-Language", "AI Essay Scoring", "Plagiarism Detection", "Smart Matching",
  "Blind Review", "Custom Rubrics", "Panel Dashboards", "In-App Annotation",
  "ACH Transfers", "Tax Documents", "Multi-Tranche Payouts", "Audit Ledger",
  "RBAC", "SSO / SAML", "CSV Export", "AES-256 Encryption",
  "FERPA", "SOC-2", "GDPR", "Stripe Integration",
];

export function FeaturesHero() {
  const [query, setQuery] = useState("");
  const [focused, setFocused] = useState(false);

  const filtered = query.length > 0
    ? allFeatures.filter((f) =>
        f.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  return (
    <section className="relative overflow-hidden pt-32 pb-16 sm:pt-40 sm:pb-20">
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
            Platform Capabilities Architecture
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mx-auto mt-8 max-w-4xl text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl"
          >
            Every Tool You Need to{" "}
            <span className="bg-gradient-to-r from-primary to-primary-light bg-clip-text text-transparent">
              Launch, Review, and Award.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-muted-foreground"
          >
            An enterprise-grade feature suite built to eliminate manual
            administration, enforce fair evaluations, and accelerate financial
            aid delivery.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="relative mx-auto mt-10 max-w-xl"
        >
          <div className={cn(
            "relative rounded-2xl border bg-card shadow-lg transition-all duration-200",
            focused ? "border-primary/40 shadow-primary/10" : "border-border/60"
          )}>
            <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search features (e.g. FERPA, Stripe, SSO, PDF Export)..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onFocus={() => setFocused(true)}
              onBlur={() => setTimeout(() => setFocused(false), 200)}
              className="w-full rounded-2xl bg-transparent py-4 pl-12 pr-12 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
            />
            {query && (
              <button
                onClick={() => setQuery("")}
                className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full p-1 hover:bg-muted"
              >
                <X className="h-4 w-4 text-muted-foreground" />
              </button>
            )}
          </div>

          {filtered.length > 0 && (
            <div className="absolute top-full left-0 right-0 z-50 mt-2 rounded-xl border border-border bg-card shadow-xl">
              <div className="p-2">
                {filtered.map((feat) => (
                  <div
                    key={feat}
                    className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-foreground hover:bg-muted transition-colors cursor-pointer"
                  >
                    <div className="flex h-6 w-6 items-center justify-center rounded bg-primary/10">
                      <Search className="h-3 w-3 text-primary" />
                    </div>
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
          {query && focused && filtered.length === 0 && (
            <div className="absolute top-full left-0 right-0 z-50 mt-2 rounded-xl border border-border bg-card shadow-xl p-4 text-center text-sm text-muted-foreground">
              No features match &ldquo;{query}&rdquo;
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
