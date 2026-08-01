"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Filter, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { sidebarCategories, featureTags, setupTimeFilters } from "./template-data";

interface SidebarProps {
  selectedCategories: string[];
  onCategoryChange: (cats: string[]) => void;
  selectedFeatures: string[];
  onFeatureChange: (feats: string[]) => void;
  selectedSetupTime: number | null;
  onSetupTimeChange: (time: number | null) => void;
}

export function TemplateSidebar({
  selectedCategories,
  onCategoryChange,
  selectedFeatures,
  onFeatureChange,
  selectedSetupTime,
  onSetupTimeChange,
}: SidebarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
    category: true,
    features: true,
    setup: true,
  });

  const toggleSection = (section: string) => {
    setExpandedSections((prev) => ({ ...prev, [section]: !prev[section] }));
  };

  const toggleCategory = (cat: string) => {
    onCategoryChange(
      selectedCategories.includes(cat)
        ? selectedCategories.filter((c) => c !== cat)
        : [...selectedCategories, cat]
    );
  };

  const toggleFeature = (feat: string) => {
    onFeatureChange(
      selectedFeatures.includes(feat)
        ? selectedFeatures.filter((f) => f !== feat)
        : [...selectedFeatures, feat]
    );
  };

  const activeCount =
    selectedCategories.length + selectedFeatures.length + (selectedSetupTime !== null ? 1 : 0);

  const sidebarContent = (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Filter className="h-4 w-4 text-primary" />
          <span className="text-sm font-semibold text-foreground">Filters</span>
          {activeCount > 0 && (
            <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-semibold text-primary">
              {activeCount}
            </span>
          )}
        </div>
        {activeCount > 0 && (
          <button
            onClick={() => {
              onCategoryChange([]);
              onFeatureChange([]);
              onSetupTimeChange(null);
            }}
            className="text-xs text-muted-foreground hover:text-foreground transition-colors"
          >
            Clear all
          </button>
        )}
      </div>

      <div>
        <button
          onClick={() => toggleSection("category")}
          className="flex w-full items-center justify-between py-2 text-sm font-semibold text-foreground"
        >
          Category
          <ChevronDown
            className={cn(
              "h-4 w-4 text-muted-foreground transition-transform",
              expandedSections.category && "rotate-180"
            )}
          />
        </button>
        <AnimatePresence>
          {expandedSections.category && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <div className="space-y-1 pt-2">
                {sidebarCategories.map((cat) => (
                  <label
                    key={cat}
                    onClick={() => toggleCategory(cat)}
                    className="flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                  >
                    <div
                      className={cn(
                        "flex h-4 w-4 items-center justify-center rounded border transition-colors",
                        selectedCategories.includes(cat)
                          ? "border-primary bg-primary"
                          : "border-border"
                      )}
                    >
                      {selectedCategories.includes(cat) && (
                        <svg className="h-3 w-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      )}
                    </div>
                    <span>{cat}</span>
                  </label>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="border-t border-border" />

      <div>
        <button
          onClick={() => toggleSection("features")}
          className="flex w-full items-center justify-between py-2 text-sm font-semibold text-foreground"
        >
          Features
          <ChevronDown
            className={cn(
              "h-4 w-4 text-muted-foreground transition-transform",
              expandedSections.features && "rotate-180"
            )}
          />
        </button>
        <AnimatePresence>
          {expandedSections.features && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <div className="space-y-1 pt-2">
                {featureTags.map((feat) => (
                  <label
                    key={feat}
                    onClick={() => toggleFeature(feat)}
                    className="flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                  >
                    <div
                      className={cn(
                        "flex h-4 w-4 items-center justify-center rounded border transition-colors",
                        selectedFeatures.includes(feat)
                          ? "border-primary bg-primary"
                          : "border-border"
                      )}
                    >
                      {selectedFeatures.includes(feat) && (
                        <svg className="h-3 w-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      )}
                    </div>
                    <span>{feat}</span>
                  </label>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="border-t border-border" />

      <div>
        <button
          onClick={() => toggleSection("setup")}
          className="flex w-full items-center justify-between py-2 text-sm font-semibold text-foreground"
        >
          Setup Time
          <ChevronDown
            className={cn(
              "h-4 w-4 text-muted-foreground transition-transform",
              expandedSections.setup && "rotate-180"
            )}
          />
        </button>
        <AnimatePresence>
          {expandedSections.setup && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <div className="space-y-1 pt-2">
                {setupTimeFilters.map((sf) => (
                  <button
                    key={sf.label}
                    onClick={() =>
                      onSetupTimeChange(
                        selectedSetupTime === sf.maxMinutes ? null : sf.maxMinutes
                      )
                    }
                    className={cn(
                      "flex w-full items-center rounded-lg px-3 py-2 text-sm transition-colors",
                      selectedSetupTime === sf.maxMinutes
                        ? "bg-primary/10 text-primary font-medium"
                        : "text-muted-foreground hover:bg-muted hover:text-foreground"
                    )}
                  >
                    {sf.label}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );

  return (
    <>
      <button
        onClick={() => setMobileOpen(true)}
        className="fixed bottom-6 right-6 z-40 flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/30 lg:hidden"
      >
        <Filter className="h-4 w-4" />
        Filters
        {activeCount > 0 && (
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white/20 text-[10px]">
            {activeCount}
          </span>
        )}
      </button>

      <div className="hidden lg:block">
        <div className="sticky top-32 rounded-2xl border border-border/60 bg-card p-5 shadow-sm">
          {sidebarContent}
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm lg:hidden"
            />
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="fixed left-0 top-0 bottom-0 z-50 w-80 overflow-y-auto bg-card p-6 shadow-2xl lg:hidden"
            >
              <div className="flex items-center justify-between mb-6">
                <span className="text-lg font-bold text-foreground">Filters</span>
                <button
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg p-2 text-muted-foreground hover:bg-muted"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              {sidebarContent}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
