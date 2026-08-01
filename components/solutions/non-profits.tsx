"use client";

import { motion } from "framer-motion";
import { BarChart3, Wand2, Smartphone } from "lucide-react";
import { cn } from "@/lib/utils";

const features = [
  {
    icon: BarChart3,
    title: "Donor Reporting Dashboards",
    description:
      "Real-time impact metrics and fund disbursement summaries ready to share with board members and benefactors.",
  },
  {
    icon: Wand2,
    title: "Smart Match Engine",
    description:
      "Automatically match students to niche grants based on socio-economic, location, or field-of-study parameters.",
  },
  {
    icon: Smartphone,
    title: "Low-Barrier Applications",
    description:
      "Mobile-first, offline-saved application forms designed for accessibility across underrepresented student demographics.",
  },
];

export function NonProfits() {
  return (
    <div className="space-y-16">
      <div>
        <p className="text-sm font-semibold uppercase tracking-wider text-primary">
          Foundations &amp; Philanthropy
        </p>
        <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Maximize Donor Impact while Minimizing Overhead.
        </h2>
      </div>

      <div className="grid gap-6 sm:grid-cols-3">
        {features.map((feat, i) => (
          <motion.div
            key={feat.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="group rounded-2xl border border-border/60 bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/5 hover:border-primary/20"
          >
            <div className="mb-4 inline-flex items-center justify-center rounded-xl bg-primary/10 p-3">
              <feat.icon className="h-6 w-6 text-primary" />
            </div>
            <h3 className="text-lg font-bold text-foreground">{feat.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
              {feat.description}
            </p>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="rounded-2xl border border-border/60 bg-card p-2 shadow-xl shadow-primary/5"
      >
        <div className="rounded-xl bg-muted/30 p-6 sm:p-8">
          <div className="flex items-center gap-2 mb-6">
            <div className="h-3 w-3 rounded-full bg-destructive/60" />
            <div className="h-3 w-3 rounded-full bg-yellow-400/60" />
            <div className="h-3 w-3 rounded-full bg-green-400/60" />
            <span className="ml-3 text-xs font-medium text-muted-foreground">
              Community Trust — Impact Dashboard
            </span>
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            <div className="rounded-xl border border-border/60 bg-card p-5">
              <span className="text-xs font-semibold text-foreground block mb-4">
                Fund Utilization Rate
              </span>
              <div className="relative h-32 flex items-end gap-1">
                {[65, 72, 80, 75, 90, 88, 95].map((height, i) => (
                  <div
                    key={i}
                    className="flex-1 rounded-t bg-gradient-to-t from-primary to-primary-light"
                    style={{ height: `${height}%` }}
                  />
                ))}
              </div>
              <div className="mt-3 flex items-center justify-between">
                <span className="text-[10px] text-muted-foreground">Jan</span>
                <span className="text-[10px] text-muted-foreground">Jul</span>
              </div>
              <div className="mt-4 flex items-center gap-2">
                <span className="text-2xl font-bold text-foreground">94.2%</span>
                <span className="text-xs text-primary font-medium">+12% from last quarter</span>
              </div>
            </div>
            <div className="rounded-xl border border-border/60 bg-card p-5">
              <span className="text-xs font-semibold text-foreground block mb-4">
                Applicant Demographics
              </span>
              <div className="space-y-3">
                {[
                  { label: "First-Generation Students", value: 42, color: "bg-primary" },
                  { label: "Underrepresented Minorities", value: 35, color: "bg-blue-500" },
                  { label: "Low-Income Background", value: 28, color: "bg-violet-500" },
                  { label: "Rural Communities", value: 18, color: "bg-amber-500" },
                ].map((demo) => (
                  <div key={demo.label} className="flex items-center gap-3">
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs text-foreground">{demo.label}</span>
                        <span className="text-xs font-semibold text-foreground">{demo.value}%</span>
                      </div>
                      <div className="h-1.5 rounded-full bg-muted">
                        <div
                          className={cn("h-1.5 rounded-full", demo.color)}
                          style={{ width: `${demo.value}%` }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="mt-6 grid grid-cols-3 gap-4">
            {[
              { label: "Total Disbursed", value: "$4.2M" },
              { label: "Students Funded", value: "2,847" },
              { label: "Grant Programs", value: "18" },
            ].map((stat) => (
              <div key={stat.label} className="rounded-lg border border-border/40 bg-muted/20 p-4 text-center">
                <div className="text-xl font-bold text-foreground">{stat.value}</div>
                <div className="text-xs text-muted-foreground mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
}


