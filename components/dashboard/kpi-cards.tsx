"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Globe, FileText, Users, DollarSign } from "lucide-react";
import { cn } from "@/lib/utils";

function AnimatedNumber({ value, prefix = "" }: { value: number; prefix?: string }) {
  const [display, setDisplay] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    const duration = 800;
    const startTime = performance.now();
    const animate = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(value * eased));
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [value, inView]);

  return (
    <span ref={ref}>
      {prefix}{display.toLocaleString()}
    </span>
  );
}

const stats = [
  {
    icon: Globe,
    label: "Total Active Portals",
    value: 4,
    subtext: "+1 launched this month",
    subtextColor: "text-primary",
    color: "text-primary",
    bg: "bg-primary/10",
  },
  {
    icon: FileText,
    label: "Total Applications",
    value: 1284,
    subtext: "+18% vs last cycle",
    subtextColor: "text-primary",
    color: "text-blue-400",
    bg: "bg-blue-500/10",
  },
  {
    icon: Users,
    label: "Pending Reviews",
    value: 42,
    subtext: "Deadline in 5 days",
    subtextColor: "text-amber-400",
    color: "text-amber-400",
    bg: "bg-amber-500/10",
  },
  {
    icon: DollarSign,
    label: "Funds Disbursed",
    value: 145000,
    prefix: "$",
    subtext: "72.5% of annual budget",
    subtextColor: "text-slate-400",
    color: "text-violet-400",
    bg: "bg-violet-500/10",
    progress: 72.5,
  },
];

export function KPICards() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat, i) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.08 }}
          className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6 transition-all duration-200 hover:border-slate-700 hover:bg-slate-800/50"
        >
          <div className="flex items-center justify-between mb-4">
            <div className={cn("flex h-10 w-10 items-center justify-center rounded-xl", stat.bg)}>
              <stat.icon className={cn("h-5 w-5", stat.color)} />
            </div>
          </div>
          <div className="text-3xl font-bold text-white">
            <AnimatedNumber value={stat.value} prefix={stat.prefix} />
          </div>
          <p className="mt-1 text-xs text-slate-500">{stat.label}</p>
          <div className="mt-3 flex items-center gap-2">
            <span className={cn("text-xs font-semibold", stat.subtextColor)}>
              {stat.subtext}
            </span>
          </div>
          {stat.progress !== undefined && (
            <div className="mt-3">
              <div className="h-1.5 rounded-full bg-slate-800">
                <div
                  className="h-1.5 rounded-full bg-gradient-to-r from-primary to-primary-light"
                  style={{ width: `${stat.progress}%` }}
                />
              </div>
            </div>
          )}
        </motion.div>
      ))}
    </div>
  );
}
