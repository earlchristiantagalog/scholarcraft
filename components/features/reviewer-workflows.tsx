"use client";

import { motion } from "framer-motion";
import { EyeOff, SlidersHorizontal, LayoutDashboard, MessageSquare, Star } from "lucide-react";
import { cn } from "@/lib/utils";

const capabilities = [
  {
    icon: EyeOff,
    title: "Blind Review Mode",
    description:
      "Strip demographic data, names, and photos to ensure unbiased grading across panel reviewers.",
  },
  {
    icon: SlidersHorizontal,
    title: "Custom Rubrics & Scoring Matrices",
    description:
      "Define weighted scoring criteria (e.g., Leadership 30%, Need 40%, Academics 30%) with per-reviewer overrides.",
  },
  {
    icon: LayoutDashboard,
    title: "Consolidated Panel Dashboards",
    description:
      "Real-time leaderboards showing reviewer completion rates and score distribution heatmaps.",
  },
  {
    icon: MessageSquare,
    title: "In-App Annotation & Discussion",
    description:
      "Reviewers can highlight transcript passages and leave confidential internal notes for committee discussion.",
  },
];

const reviewers = [
  { name: "Dr. Chen", score: 92, reviews: 24, rank: 1 },
  { name: "Prof. Adams", score: 88, reviews: 21, rank: 2 },
  { name: "Dr. Patel", score: 85, reviews: 19, rank: 3 },
  { name: "Ms. Rivera", score: 82, reviews: 18, rank: 4 },
];

const rubric = [
  { criteria: "Leadership", weight: 30, score: 88 },
  { criteria: "Financial Need", weight: 40, score: 91 },
  { criteria: "Academic Merit", weight: 30, score: 85 },
];

export function ReviewerWorkflows() {
  return (
    <section id="reviews" className="py-20 sm:py-28 bg-muted/30 scroll-mt-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-sm font-semibold uppercase tracking-wider text-primary"
          >
            Collaborative Review &amp; Evaluation Portal
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
          >
            Bias-Free Evaluation for Committees.
          </motion.h2>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {capabilities.map((cap, i) => (
            <motion.div
              key={cap.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group rounded-2xl border border-border/60 bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/5 hover:border-primary/20"
            >
              <div className="mb-4 inline-flex items-center justify-center rounded-xl bg-primary/10 p-3">
                <cap.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-lg font-bold text-foreground">{cap.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                {cap.description}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-2xl border border-border/60 bg-card p-6 shadow-sm"
          >
            <div className="flex items-center justify-between mb-5">
              <span className="text-sm font-semibold text-foreground">
                Reviewer Leaderboard
              </span>
              <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-[10px] font-medium text-primary">
                Live
              </span>
            </div>
            <div className="space-y-3">
              {reviewers.map((r, i) => (
                <div
                  key={r.name}
                  className="flex items-center gap-4 rounded-xl bg-muted/30 px-4 py-3"
                >
                  <div className={cn(
                    "flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold",
                    i === 0 ? "bg-primary/20 text-primary" :
                    i === 1 ? "bg-blue-500/20 text-blue-500" :
                    "bg-muted text-muted-foreground"
                  )}>
                    {r.rank}
                  </div>
                  <div className="flex-1">
                    <span className="text-sm font-semibold text-foreground">{r.name}</span>
                    <span className="ml-2 text-xs text-muted-foreground">
                      {r.reviews} reviews
                    </span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="h-3.5 w-3.5 fill-primary text-primary" />
                    <span className="text-sm font-bold text-foreground">{r.score}</span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="rounded-2xl border border-border/60 bg-card p-6 shadow-sm"
          >
            <div className="flex items-center justify-between mb-5">
              <span className="text-sm font-semibold text-foreground">
                Scoring Rubric — Weighted Matrix
              </span>
            </div>
            <div className="space-y-4">
              {rubric.map((r) => (
                <div key={r.criteria}>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xs font-medium text-foreground">
                      {r.criteria}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      Weight: {r.weight}% · Score: {r.score}/100
                    </span>
                  </div>
                  <div className="h-2.5 rounded-full bg-muted">
                    <div
                      className="h-2.5 rounded-full bg-gradient-to-r from-primary to-primary-light"
                      style={{ width: `${r.score}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 rounded-xl bg-accent p-4 flex items-center justify-between">
              <div>
                <span className="text-xs font-semibold text-accent-foreground">
                  Weighted Composite Score
                </span>
                <span className="block text-[10px] text-muted-foreground mt-0.5">
                  Based on current rubric configuration
                </span>
              </div>
              <span className="text-2xl font-bold text-primary">88.3</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
