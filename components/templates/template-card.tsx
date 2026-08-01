"use client";

import { motion } from "framer-motion";
import {
  FileText, EyeOff, Zap, CreditCard,
  Clock, Eye
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { Template } from "./template-data";

const featureIcons: Record<string, typeof FileText> = {
  "Form Builder": FileText,
  "Blind Review": EyeOff,
  "AI Screening": Zap,
  "Stripe/ACH": CreditCard,
  "Multi-Stage Review": EyeOff,
  "SIS Sync": FileText,
  "Disbursement": CreditCard,
  "ACH Disbursement": CreditCard,
  "Mobile-First": Eye,
  "Multi-Language": FileText,
  "Fast-Track Review": Zap,
  "Milestone Payouts": CreditCard,
  "Donor Reporting": FileText,
  "Multi-Fund": FileText,
  "Multi-Currency": CreditCard,
  "SSO/SAML": EyeOff,
};

export function TemplateCard({
  template,
  onPreview,
}: {
  template: Template;
  onPreview: (t: Template) => void;
}) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.3 }}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-border/60 bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/5 hover:border-primary/20"
    >
      <div className="relative h-48 overflow-hidden">
        <div className={cn("absolute inset-0 bg-gradient-to-br opacity-10", template.gradient)} />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="relative w-[85%] rounded-lg border border-border/60 bg-card shadow-lg">
            <div className="flex items-center gap-1.5 border-b border-border/40 px-3 py-2">
              <div className="h-2 w-2 rounded-full bg-destructive/60" />
              <div className="h-2 w-2 rounded-full bg-yellow-400/60" />
              <div className="h-2 w-2 rounded-full bg-green-400/60" />
            </div>
            <div className="p-4 space-y-2">
              <div className="h-3 w-1/3 rounded bg-muted" />
              <div className="h-2 w-2/3 rounded bg-muted/60" />
              <div className="grid grid-cols-2 gap-2 mt-3">
                <div className="h-12 rounded bg-muted/40" />
                <div className="h-12 rounded bg-muted/40" />
              </div>
              <div className="h-8 rounded bg-primary/10 mt-2" />
            </div>
          </div>
        </div>
        <div className="absolute inset-0 flex items-center justify-center bg-black/0 opacity-0 transition-all duration-300 group-hover:bg-black/40 group-hover:opacity-100">
          <button
            onClick={() => onPreview(template)}
            className="flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-foreground shadow-lg transition-transform hover:scale-105"
          >
            <Eye className="h-4 w-4" />
            Quick Preview
          </button>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center gap-2 mb-3">
          <span className="rounded-full bg-muted px-2.5 py-0.5 text-[10px] font-semibold text-muted-foreground">
            {template.category}
          </span>
          <span className="flex items-center gap-1 rounded-full bg-primary/10 px-2.5 py-0.5 text-[10px] font-semibold text-primary">
            <Clock className="h-2.5 w-2.5" />
            {template.setupTime}
          </span>
        </div>

        <h3 className="text-lg font-bold text-foreground">{template.name}</h3>
        <p className="mt-2 flex-1 text-sm text-muted-foreground leading-relaxed line-clamp-2">
          {template.description}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {template.features.map((feat) => {
            const FeatIcon = featureIcons[feat] || FileText;
            return (
              <span
                key={feat}
                className="inline-flex items-center gap-1 rounded-md bg-muted/60 px-2 py-1 text-[10px] font-medium text-muted-foreground"
              >
                <FeatIcon className="h-2.5 w-2.5" />
                {feat}
              </span>
            );
          })}
        </div>

        <div className="mt-5 flex items-center gap-3 border-t border-border/40 pt-4">
          <button
            onClick={() => onPreview(template)}
            className="flex-1 rounded-xl border border-border bg-card py-2.5 text-sm font-medium text-foreground transition-all hover:bg-muted hover:shadow-sm"
          >
            Preview Live
          </button>
          <button className="flex-1 rounded-xl bg-primary py-2.5 text-sm font-semibold text-primary-foreground shadow-sm transition-all hover:bg-primary-dark hover:shadow-lg hover:shadow-primary/20">
            Use Template
          </button>
        </div>
      </div>
    </motion.div>
  );
}
