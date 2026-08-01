"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search, Bell, Menu, HelpCircle, FileText,
  Activity, ExternalLink
} from "lucide-react";
import { UserButton } from "@clerk/nextjs";
import { cn } from "@/lib/utils";

export function TopBar({ onMenuToggle }: { onMenuToggle: () => void }) {
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);

  const notifications = [
    { text: "Sarah M. submitted an application for STEM Grant", time: "5m ago", color: "bg-primary" },
    { text: "12 new applications received today", time: "1h ago", color: "bg-blue-500" },
    { text: "Review deadline approaching for Engineering Fund", time: "2h ago", color: "bg-amber-500" },
    { text: "Stripe payout of $5,000 initiated", time: "3h ago", color: "bg-violet-500" },
    { text: "Prof. Chen completed 5 evaluations", time: "4h ago", color: "bg-primary" },
  ];

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-slate-800 bg-[#020617]/90 px-6 backdrop-blur-md">
      <div className="flex items-center gap-4">
        <button
          onClick={onMenuToggle}
          className="rounded-lg p-2 text-slate-400 hover:bg-slate-800 hover:text-white lg:hidden"
          aria-label="Toggle menu"
        >
          <Menu className="h-5 w-5" />
        </button>

        <nav className="hidden items-center gap-2 text-sm text-slate-400 sm:flex">
          <span>Dashboard</span>
          <span className="text-slate-600">/</span>
          <span className="text-white">Overview</span>
        </nav>

        <button className="hidden items-center gap-2 rounded-xl border border-slate-800 bg-slate-900/50 px-4 py-2 text-sm text-slate-500 transition-colors hover:border-slate-700 hover:text-slate-300 md:flex">
          <Search className="h-4 w-4" />
          <span>Search...</span>
          <kbd className="ml-4 rounded border border-slate-700 bg-slate-800 px-1.5 py-0.5 text-[10px] text-slate-500">
            Cmd+K
          </kbd>
        </button>
      </div>

      <div className="flex items-center gap-3">
        <div className="hidden items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 sm:flex">
          <div className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
          <span className="text-[10px] font-semibold text-primary">Live Mode</span>
        </div>

        <div className="relative">
          <button
            onClick={() => {
              setNotificationsOpen(!notificationsOpen);
              setHelpOpen(false);
            }}
            className="relative rounded-xl p-2.5 text-slate-400 transition-colors hover:bg-slate-800 hover:text-white"
          >
            <Bell className="h-4.5 w-4.5" />
            <span className="absolute -top-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[9px] font-bold text-white">
              5
            </span>
          </button>

          <AnimatePresence>
            {notificationsOpen && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                className="absolute right-0 top-full mt-2 w-80 rounded-xl border border-slate-800 bg-[#0F172A] shadow-2xl overflow-hidden"
              >
                <div className="border-b border-slate-800 px-4 py-3">
                  <span className="text-sm font-semibold text-white">Notifications</span>
                  <span className="ml-2 rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-semibold text-primary">
                    5 new
                  </span>
                </div>
                <div className="max-h-72 overflow-y-auto">
                  {notifications.map((n, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-3 border-b border-slate-800/50 px-4 py-3 transition-colors hover:bg-slate-800/30"
                    >
                      <div className={cn("mt-1 h-2 w-2 shrink-0 rounded-full", n.color)} />
                      <div className="flex-1">
                        <p className="text-xs text-slate-300">{n.text}</p>
                        <span className="text-[10px] text-slate-500">{n.time}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="relative">
          <button
            onClick={() => {
              setHelpOpen(!helpOpen);
              setNotificationsOpen(false);
            }}
            className="rounded-xl p-2.5 text-slate-400 transition-colors hover:bg-slate-800 hover:text-white"
          >
            <HelpCircle className="h-4.5 w-4.5" />
          </button>

          <AnimatePresence>
            {helpOpen && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                className="absolute right-0 top-full mt-2 w-56 rounded-xl border border-slate-800 bg-[#0F172A] shadow-2xl overflow-hidden"
              >
                <div className="p-2">
                  <a href="#" className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-slate-300 hover:bg-slate-800 hover:text-white transition-colors">
                    <FileText className="h-4 w-4 text-slate-500" />
                    Documentation
                    <ExternalLink className="ml-auto h-3 w-3 text-slate-600" />
                  </a>
                  <a href="#" className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-slate-300 hover:bg-slate-800 hover:text-white transition-colors">
                    <Activity className="h-4 w-4 text-slate-500" />
                    API Status
                    <div className="ml-auto h-2 w-2 rounded-full bg-primary" />
                  </a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="h-6 w-px bg-slate-800" />

        <UserButton
          appearance={{
            elements: {
              avatarBox: {
                width: "2.25rem",
                height: "2.25rem",
                border: "2px solid rgba(16, 185, 129, 0.3)",
                borderRadius: "0.75rem",
              },
            },
          }}
        />
      </div>
    </header>
  );
}
