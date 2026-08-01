"use client";

import { motion, AnimatePresence } from "framer-motion";
import { GraduationCap, Building2, HeartHandshake, Sparkles, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

const personas = [
  {
    id: "higher-ed",
    label: "Higher Education",
    icon: GraduationCap,
    preview: "Centralized SSO-authenticated portals for departmental grants and financial aid.",
  },
  {
    id: "nonprofit",
    label: "Non-Profits & Foundations",
    icon: HeartHandshake,
    preview: "Maximize donor impact with smart matching and low-barrier applications.",
  },
  {
    id: "corporate",
    label: "Corporate CSR & Grants",
    icon: Building2,
    preview: "Turn corporate giving into verifiable social impact with enterprise governance.",
  },
];

export function SolutionsHero({ activePersona, onPersonaChange }: {
  activePersona: string;
  onPersonaChange: (id: string) => void;
}) {
  return (
    <section className="relative overflow-hidden pt-32 pb-16 sm:pt-40 sm:pb-20">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute top-20 right-0 w-[400px] h-[400px] bg-primary/3 rounded-full blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-accent px-4 py-1.5 text-sm font-medium text-accent-foreground"
          >
            <Sparkles className="h-3.5 w-3.5 text-primary" />
            Tailored Workflows for Every Grantor
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mx-auto mt-8 max-w-4xl text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl"
          >
            Purpose-Built Solutions for{" "}
            <span className="bg-gradient-to-r from-primary to-primary-light bg-clip-text text-transparent">
              How You Fund the Future.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-muted-foreground"
          >
            Whether you administer a $10K community grant or manage a $50M
            university endowment, ScholarCraft adapts to your governance, review,
            and disbursement workflows.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-12"
        >
          <div className="flex justify-center">
            <div className="inline-flex flex-wrap justify-center gap-2 rounded-2xl border border-border bg-muted/50 p-1.5">
              {personas.map((persona) => (
                <button
                  key={persona.id}
                  onClick={() => onPersonaChange(persona.id)}
                  className={cn(
                    "inline-flex items-center gap-2.5 rounded-xl px-5 py-3 text-sm font-medium transition-all duration-200",
                    activePersona === persona.id
                      ? "bg-card text-foreground shadow-md shadow-primary/10 border border-primary/20"
                      : "text-muted-foreground hover:text-foreground hover:bg-card/50"
                  )}
                >
                  <persona.icon className={cn(
                    "h-4 w-4",
                    activePersona === persona.id ? "text-primary" : ""
                  )} />
                  {persona.label}
                </button>
              ))}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activePersona}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="mt-8 mx-auto max-w-2xl text-center"
            >
              <p className="text-muted-foreground text-sm">
                {personas.find(p => p.id === activePersona)?.preview}
              </p>
              <div className="mt-4 flex items-center justify-center gap-4">
                <a
                  href="#segment-content"
                  className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition-all hover:bg-primary-dark hover:shadow-xl hover:shadow-primary/30"
                >
                  Explore Your Solution
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="#"
                  className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-6 py-3 text-sm font-semibold text-card-foreground shadow-sm transition-all hover:bg-muted hover:shadow-md"
                >
                  Book Persona Demo
                </a>
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
