"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Users, Clock, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

const templates = [
  {
    id: "stem",
    name: "STEM Grant Portal",
    color: "from-blue-500 to-cyan-500",
    applicants: 1247,
    deadline: "14 days",
    description: "Designed for science, technology, engineering, and math scholarship programs with technical evaluation criteria.",
  },
  {
    id: "merit",
    name: "University Merit Fund",
    color: "from-primary to-emerald-400",
    applicants: 3420,
    deadline: "21 days",
    description: "Comprehensive merit-based scholarship portal with GPA verification, essay scoring, and recommendation letter management.",
  },
  {
    id: "diversity",
    name: "Corporate Diversity Grant",
    color: "from-violet-500 to-purple-400",
    applicants: 892,
    deadline: "30 days",
    description: "Enterprise-grade diversity and inclusion grant program with multi-level review workflows and impact tracking.",
  },
];

export function TemplateShowcase() {
  const [active, setActive] = useState(0);

  return (
    <section id="templates" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-sm font-semibold uppercase tracking-wider text-primary"
          >
            Templates
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
          >
            Launch with pre-built portal templates
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground"
          >
            Each template is fully customizable and comes with optimized application flows,
            review dashboards, and disbursement configurations.
          </motion.p>
        </div>

        <div className="mt-12 flex justify-center">
          <div className="inline-flex rounded-xl border border-border bg-muted/50 p-1">
            {templates.map((template, i) => (
              <button
                key={template.id}
                onClick={() => setActive(i)}
                className={cn(
                  "rounded-lg px-5 py-2.5 text-sm font-medium transition-all",
                  active === i
                    ? "bg-card text-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {template.name}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="mx-auto max-w-4xl"
            >
              <div className="overflow-hidden rounded-2xl border border-border/60 bg-card shadow-xl shadow-primary/5">
                <div className={`h-2 bg-gradient-to-r ${templates[active].color}`} />
                <div className="p-8 sm:p-10">
                  <div className="grid gap-8 sm:grid-cols-2">
                    <div>
                      <h3 className="text-2xl font-bold text-foreground">
                        {templates[active].name}
                      </h3>
                      <p className="mt-4 text-muted-foreground leading-relaxed">
                        {templates[active].description}
                      </p>
                      <div className="mt-8 flex items-center gap-6">
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <Users className="h-4 w-4" />
                          <span className="text-sm font-medium">
                            {templates[active].applicants.toLocaleString()} applicants
                          </span>
                        </div>
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <Clock className="h-4 w-4" />
                          <span className="text-sm font-medium">
                            {templates[active].deadline} left
                          </span>
                        </div>
                      </div>
                      <a
                        href="#"
                        className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary-dark transition-colors"
                      >
                        Use this template
                        <ArrowRight className="h-4 w-4" />
                      </a>
                    </div>
                    <div className="rounded-xl border border-border/60 bg-muted/30 p-6">
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-medium text-muted-foreground">
                            Applications Received
                          </span>
                          <span className="text-xs font-bold text-foreground">
                            {templates[active].applicants.toLocaleString()}
                          </span>
                        </div>
                        <div className="h-2 rounded-full bg-muted">
                          <div
                            className={`h-2 rounded-full bg-gradient-to-r ${templates[active].color}`}
                            style={{ width: `${Math.min((templates[active].applicants / 4000) * 100, 100)}%` }}
                          />
                        </div>
                        <div className="grid grid-cols-3 gap-4 pt-4">
                          {["Under Review", "Approved", "Pending"].map((label, j) => (
                            <div key={label} className="text-center">
                              <div className="text-lg font-bold text-foreground">
                                {Math.floor(templates[active].applicants * [0.4, 0.35, 0.25][j])}
                              </div>
                              <div className="text-xs text-muted-foreground">{label}</div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
