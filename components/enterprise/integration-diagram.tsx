"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  KeyRound, Database, Banknote, BarChart3,
  ShieldCheck, ArrowRight
} from "lucide-react";
import { cn } from "@/lib/utils";

const tabs = [
  {
    id: "identity",
    label: "Identity & Auth (SSO)",
    icon: KeyRound,
    color: "text-blue-400",
    nodes: [
      "SAML 2.0 Federation",
      "Okta SSO",
      "Azure AD / Microsoft Entra ID",
      "Auth0",
      "Canvas LMS SSO",
    ],
  },
  {
    id: "sis",
    label: "SIS & Student Records",
    icon: Database,
    color: "text-primary",
    nodes: [
      "Ellucian Banner",
      "Workday Education",
      "Oracle PeopleSoft",
      "Salesforce Education Cloud",
    ],
  },
  {
    id: "finance",
    label: "Finance & ERP",
    icon: Banknote,
    color: "text-amber-400",
    nodes: [
      "SAP Integration",
      "Workday Financials",
      "QuickBooks Enterprise",
      "ACH / SWIFT Wire Networks",
    ],
  },
  {
    id: "analytics",
    label: "Data & Analytics",
    icon: BarChart3,
    color: "text-violet-400",
    nodes: [
      "Snowflake",
      "Google BigQuery",
      "Tableau",
      "PowerBI Export Pipelines",
    ],
  },
];

export function IntegrationDiagram() {
  const [active, setActive] = useState("identity");
  const activeTab = tabs.find((t) => t.id === active)!;

  return (
    <section className="py-20 sm:py-28 bg-slate-950">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-sm font-semibold uppercase tracking-wider text-primary"
          >
            Integrations
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl"
          >
            Seamless Integration into Your Existing Ecosystem
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mx-auto mt-4 max-w-2xl text-lg text-slate-400"
          >
            No isolated data silos. ScholarCraft connects natively with your
            identity providers, student information systems, and core financial
            ledgers.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActive(tab.id)}
                className={cn(
                  "inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-medium transition-all duration-200",
                  active === tab.id
                    ? "bg-primary/10 text-primary border border-primary/30 shadow-lg shadow-primary/10"
                    : "text-slate-400 border border-slate-800 hover:text-white hover:border-slate-700 hover:bg-slate-800/50"
                )}
              >
                <tab.icon className="h-4 w-4" />
                {tab.label}
              </button>
            ))}
          </div>

          <div className="relative rounded-2xl border border-slate-800 bg-slate-900/50 p-8 sm:p-12 overflow-hidden">
            <div className="absolute inset-0 opacity-[0.02]" style={{
              backgroundImage: "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
              backgroundSize: "40px 40px",
            }} />

            <div className="relative flex flex-col lg:flex-row items-center gap-12">
              <div className="flex-1 flex justify-center">
                <div className="relative">
                  <div className="flex h-32 w-32 items-center justify-center rounded-2xl bg-primary/10 border border-primary/30 shadow-2xl shadow-primary/20">
                    <div className="text-center">
                      <ShieldCheck className="h-8 w-8 text-primary mx-auto" />
                      <span className="text-[10px] font-bold text-primary mt-1 block">ENTERPRISE</span>
                    </div>
                  </div>

                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 flex items-center gap-1">
                    {[0, 1, 2].map((i) => (
                      <motion.div
                        key={i}
                        animate={{ opacity: [0.3, 1, 0.3] }}
                        transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.3 }}
                        className="h-1.5 w-1.5 rounded-full bg-primary"
                      />
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex-1 w-full">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={active}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.25 }}
                  >
                    <div className="flex items-center gap-3 mb-6">
                      <div className={cn("flex h-10 w-10 items-center justify-center rounded-xl bg-slate-800 border border-slate-700", activeTab.color)}>
                        <activeTab.icon className="h-5 w-5" />
                      </div>
                      <span className="text-lg font-bold text-white">{activeTab.label}</span>
                    </div>

                    <div className="space-y-3">
                      {activeTab.nodes.map((node, i) => (
                        <motion.div
                          key={node}
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.08 }}
                          className="flex items-center gap-4 rounded-xl border border-slate-800 bg-slate-800/50 px-5 py-3.5 transition-all duration-200 hover:border-primary/30 hover:bg-slate-800 group cursor-pointer"
                        >
                          <div className="flex items-center gap-2">
                            <div className="h-2 w-2 rounded-full bg-slate-600 group-hover:bg-primary transition-colors" />
                            <div className="h-px w-6 bg-slate-700 group-hover:bg-primary/50 transition-colors" />
                          </div>
                          <span className="text-sm font-medium text-slate-300 group-hover:text-white transition-colors">
                            {node}
                          </span>
                          <ArrowRight className="h-3.5 w-3.5 text-slate-600 group-hover:text-primary ml-auto transition-colors" />
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
