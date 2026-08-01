"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Clock, TrendingUp, DollarSign, ShieldCheck } from "lucide-react";

const metrics = [
  {
    icon: Clock,
    value: "90%",
    label: "Reduction in manual application handling time",
    color: "text-primary",
  },
  {
    icon: TrendingUp,
    value: "3.5x",
    label: "Increase in qualified student submissions",
    color: "text-blue-500",
  },
  {
    icon: DollarSign,
    value: "$50M+",
    label: "Total funding managed securely",
    color: "text-amber-500",
  },
  {
    icon: ShieldCheck,
    value: "100%",
    label: "FERPA & SOC-2 Type II Compliant",
    color: "text-violet-500",
  },
];

export function Metrics() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-20 sm:py-28 bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" ref={ref}>
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-sm font-semibold uppercase tracking-wider text-primary"
          >
            Impact
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
          >
            Proven results for institutions
          </motion.h2>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {metrics.map((metric, i) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="group rounded-2xl border border-border/60 bg-card p-8 text-center shadow-sm transition-all duration-300 hover:shadow-xl hover:shadow-primary/5 hover:border-primary/20"
            >
              <div className="mx-auto mb-4 inline-flex items-center justify-center rounded-xl bg-primary/10 p-3">
                <metric.icon className={`h-6 w-6 ${metric.color}`} />
              </div>
              <div className="text-4xl font-bold text-foreground">{metric.value}</div>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                {metric.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
