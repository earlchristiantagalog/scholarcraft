"use client";

import { motion } from "framer-motion";
import { Plus, WandSparkles, ArrowRight } from "lucide-react";

export function BuildOwn() {
  return (
    <section className="py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 p-8 sm:p-12 text-center transition-colors hover:border-primary/40 hover:bg-accent/30 dark:border-slate-700 dark:bg-slate-900/50"
        >
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10">
            <WandSparkles className="h-8 w-8 text-primary" />
          </div>
          <h3 className="mt-6 text-2xl font-bold text-foreground">
            Don&apos;t see what you need? Build from scratch.
          </h3>
          <p className="mx-auto mt-3 max-w-lg text-muted-foreground">
            Start with a clean canvas using our drag-and-drop form builder and
            custom logic engine. No templates required.
          </p>
          <button className="mt-6 inline-flex items-center gap-2 rounded-xl border border-border bg-card px-6 py-3 text-sm font-semibold text-foreground shadow-sm transition-all hover:bg-muted hover:shadow-md">
            <Plus className="h-4 w-4" />
            Start Blank Canvas
            <ArrowRight className="h-4 w-4" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
