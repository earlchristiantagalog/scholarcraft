"use client";

import { motion } from "framer-motion";
import { GraduationCap, HeartHandshake, Building2, ArrowRight, Quote } from "lucide-react";

const caseStudies = [
  {
    icon: GraduationCap,
    tag: "University",
    title: "State University",
    quote:
      "How State University reduced application processing time by 80% across 45 departments.",
    metric: "80%",
    metricLabel: "faster processing",
    description:
      "By consolidating 45 separate departmental scholarship programs into a single ScholarCraft portal, State University eliminated redundant workflows and achieved full FERPA compliance.",
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: HeartHandshake,
    tag: "Foundation",
    title: "Community Trust",
    quote:
      "Community Trust disbursed $4M in emergency student relief funds in under 14 days.",
    metric: "14 days",
    metricLabel: "to full disbursement",
    description:
      "When the emergency fund launched, Community Trust used ScholarCraft's Smart Match engine to identify and fund 2,100 qualifying students — a process that previously took 6 months.",
    color: "from-primary to-emerald-400",
  },
  {
    icon: Building2,
    tag: "Corporate",
    title: "TechCorp",
    quote:
      "TechCorp expanded their STEM diversity pipeline with automated candidate screening.",
    metric: "3.5x",
    metricLabel: "more qualified candidates",
    description:
      "TechCorp's employee matching program grew from 200 to 700 annual participants after implementing ScholarCraft's automated eligibility verification and brand-first portal design.",
    color: "from-violet-500 to-purple-400",
  },
];

export function CaseStudies() {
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
            Case Studies
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
          >
            Real results from real institutions
          </motion.h2>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {caseStudies.map((study, i) => (
            <motion.div
              key={study.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group relative rounded-2xl border border-border/60 bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/5 hover:border-primary/20 overflow-hidden"
            >
              <div className={`h-1.5 bg-gradient-to-r ${study.color}`} />
              <div className="p-8">
                <div className="mb-4 flex items-center gap-3">
                  <div className="inline-flex items-center justify-center rounded-xl bg-primary/10 p-2.5">
                    <study.icon className="h-5 w-5 text-primary" />
                  </div>
                  <span className="rounded-full bg-muted px-3 py-1 text-xs font-semibold text-muted-foreground">
                    {study.tag}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-foreground">{study.title}</h3>

                <div className="mt-4 relative">
                  <Quote className="absolute -top-1 -left-1 h-6 w-6 text-primary/20" />
                  <p className="pl-6 text-sm text-muted-foreground leading-relaxed italic">
                    {study.quote}
                  </p>
                </div>

                <div className="mt-6 rounded-xl bg-muted/30 p-4">
                  <div className="text-2xl font-bold text-foreground">{study.metric}</div>
                  <div className="text-xs text-muted-foreground">{study.metricLabel}</div>
                </div>

                <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
                  {study.description}
                </p>

                <a
                  href="#"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary-dark transition-colors"
                >
                  Read full case study
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <div className="inline-flex items-center gap-3 rounded-2xl border border-border bg-card px-8 py-5 shadow-sm">
            <div className="text-3xl font-bold text-foreground">100,000+</div>
            <div className="h-8 w-px bg-border" />
            <div className="text-sm text-muted-foreground leading-tight">
              Students funded globally<br />across all platform solutions
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
