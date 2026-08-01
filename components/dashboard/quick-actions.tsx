"use client";

import { motion } from "framer-motion";
import { UserPlus, CreditCard, Code, ArrowRight } from "lucide-react";

const quickActions = [
  {
    icon: UserPlus,
    label: "Invite Review Panelist",
    color: "text-blue-400",
    bg: "bg-blue-500/10",
  },
  {
    icon: CreditCard,
    label: "Batch Disburse Funds",
    color: "text-primary",
    bg: "bg-primary/10",
  },
  {
    icon: Code,
    label: "Embed Portal Widget",
    color: "text-violet-400",
    bg: "bg-violet-500/10",
  },
];

const activities = [
  {
    text: "Sarah M. submitted an application for STEM Grant",
    time: "5m ago",
    color: "bg-primary",
  },
  {
    text: "Prof. Chen completed 5 evaluations in Engineering Fund",
    time: "1h ago",
    color: "bg-blue-500",
  },
  {
    text: "Stripe payout of $5,000 initiated for Award #402",
    time: "3h ago",
    color: "bg-violet-500",
  },
  {
    text: "New panelist Dr. Rivera joined Medical Scholars review",
    time: "5h ago",
    color: "bg-amber-500",
  },
  {
    text: "Community Impact Scholarship reached 90% application capacity",
    time: "8h ago",
    color: "bg-primary",
  },
];

export function QuickActionsAndFeed() {
  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5"
      >
        <span className="text-xs font-semibold text-white block mb-4">Quick Actions</span>
        <div className="space-y-2">
          {quickActions.map((action) => (
            <button
              key={action.label}
              className="flex w-full items-center gap-3 rounded-xl border border-slate-800 bg-slate-800/50 px-4 py-3 text-left transition-all duration-200 hover:border-primary/30 hover:bg-slate-800 hover:shadow-lg hover:shadow-primary/5 group"
            >
              <div className={`flex h-8 w-8 items-center justify-center rounded-lg ${action.bg}`}>
                <action.icon className={`h-4 w-4 ${action.color}`} />
              </div>
              <span className="flex-1 text-xs font-medium text-slate-300 group-hover:text-white transition-colors">
                {action.label}
              </span>
              <ArrowRight className="h-3.5 w-3.5 text-slate-600 group-hover:text-primary transition-colors" />
            </button>
          ))}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5"
      >
        <div className="flex items-center justify-between mb-4">
          <span className="text-xs font-semibold text-white">Live Activity</span>
          <div className="flex items-center gap-1.5">
            <div className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
            <span className="text-[10px] text-slate-500">Real-time</span>
          </div>
        </div>
        <div className="space-y-3">
          {activities.map((activity, i) => (
            <div key={i} className="flex items-start gap-3">
              <div className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${activity.color}`} />
              <div className="flex-1">
                <p className="text-xs text-slate-300 leading-relaxed">{activity.text}</p>
                <span className="text-[10px] text-slate-500">{activity.time}</span>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
