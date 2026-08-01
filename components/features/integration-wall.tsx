"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const integrations = {
  "CRMs & SIS": [
    { name: "Canvas", abbr: "CV" },
    { name: "Blackboard", abbr: "BB" },
    { name: "Banner", abbr: "BN" },
    { name: "Workday", abbr: "WD" },
    { name: "Salesforce", abbr: "SF" },
  ],
  "Identity & Auth": [
    { name: "Okta", abbr: "OK" },
    { name: "Auth0", abbr: "A0" },
    { name: "Google Workspace", abbr: "GW" },
    { name: "Microsoft Entra", abbr: "ME" },
  ],
  "Payments & Finance": [
    { name: "Stripe", abbr: "ST" },
    { name: "Plaid", abbr: "PL" },
    { name: "ACH Network", abbr: "AC" },
    { name: "QuickBooks", abbr: "QB" },
  ],
};

const colorMap: Record<string, string> = {
  CV: "from-red-500 to-orange-500",
  BB: "from-blue-600 to-blue-400",
  BN: "from-green-600 to-green-400",
  WD: "from-blue-500 to-indigo-500",
  SF: "from-blue-400 to-cyan-400",
  OK: "from-blue-500 to-blue-700",
  A0: "from-orange-500 to-red-500",
  GW: "from-yellow-500 to-green-500",
  ME: "from-blue-600 to-purple-600",
  ST: "from-violet-600 to-indigo-600",
  PL: "from-teal-500 to-cyan-500",
  AC: "from-green-500 to-emerald-500",
  QB: "from-green-600 to-green-400",
};

export function IntegrationWall() {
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
            Integrations
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
          >
            Integrates With Your Institutional Tech Stack
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground"
          >
            Native connectors for the systems you already use — no custom development required.
          </motion.p>
        </div>

        <div className="space-y-12">
          {Object.entries(integrations).map(([category, items], catIdx) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: catIdx * 0.1 }}
            >
              <h3 className="text-sm font-semibold text-muted-foreground mb-4">
                {category}
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                {items.map((item) => (
                  <div
                    key={item.name}
                    className="group flex items-center gap-3 rounded-xl border border-border/60 bg-card px-4 py-3 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:border-primary/20 cursor-pointer"
                  >
                    <div className={cn(
                      "flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br text-xs font-bold text-white opacity-60 grayscale transition-all group-hover:opacity-100 group-hover:grayscale-0",
                      colorMap[item.abbr]
                    )}>
                      {item.abbr}
                    </div>
                    <span className="text-sm font-medium text-foreground">
                      {item.name}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
