"use client";

import { motion } from "framer-motion";
import { Building2, Users, Clock, ShieldCheck, Quote } from "lucide-react";

const metrics = [
  { icon: Building2, value: "12", label: "Campuses Unified", color: "text-primary" },
  { icon: Users, value: "45,000+", label: "Applications Processed Annually", color: "text-blue-400" },
  { icon: Clock, value: "99.99%", label: "Uptime During Peak Deadlines", color: "text-amber-400" },
  { icon: ShieldCheck, value: "0", label: "Security Compliance Infractions", color: "text-violet-400" },
];

export function CaseStudy() {
  return (
    <section className="py-20 sm:py-28 bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-sm font-semibold uppercase tracking-wider text-primary"
          >
            Case Study
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl max-w-3xl mx-auto"
          >
            How a Top-Tier University System Managed $40M in Grants Across 12
            Campuses.
          </motion.h2>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 mb-12">
          {metrics.map((m, i) => (
            <motion.div
              key={m.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="rounded-2xl border border-border/60 bg-card p-6 text-center shadow-sm"
            >
              <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
                <m.icon className={`h-5 w-5 ${m.color}`} />
              </div>
              <div className="text-3xl font-bold text-foreground">{m.value}</div>
              <p className="mt-1 text-xs text-muted-foreground">{m.label}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-2xl border border-border/60 bg-card p-8 sm:p-10 shadow-sm"
        >
          <Quote className="h-8 w-8 text-primary/20 mb-4" />
          <blockquote className="text-lg text-foreground leading-relaxed italic">
            &ldquo;ScholarCraft enabled us to consolidate 12 separate campus
            scholarship portals into a single governed platform in under 90 days.
            The FERPA compliance framework and SSO integration meant our legal
            and IT teams could approve with confidence. We now process 45,000
            applications annually with zero compliance incidents.&rdquo;
          </blockquote>
          <div className="mt-6 flex items-center gap-4">
            <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
              <span className="text-sm font-bold text-primary">DR</span>
            </div>
            <div>
              <span className="text-sm font-semibold text-foreground">
                Dr. Rebecca Torres
              </span>
              <span className="block text-xs text-muted-foreground">
                Chief Information Officer — State University System
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
