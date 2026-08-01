"use client";

import { useState, useMemo } from "react";
import { AnimatePresence } from "framer-motion";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { TemplatesHero } from "@/components/templates/templates-hero";
import { TemplateSidebar } from "@/components/templates/template-sidebar";
import { TemplateCard } from "@/components/templates/template-card";
import { TemplatePreviewModal } from "@/components/templates/template-preview-modal";
import { FeaturedBanner } from "@/components/templates/featured-banner";
import { BuildOwn } from "@/components/templates/build-own";
import { TemplatesCTA } from "@/components/templates/templates-cta";
import { EmptyState } from "@/components/templates/empty-state";
import { templates, type Template } from "@/components/templates/template-data";

export default function TemplatesPage() {
  const [search, setSearch] = useState("");
  const [quickFilter, setQuickFilter] = useState("all");
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([]);
  const [selectedSetupTime, setSelectedSetupTime] = useState<number | null>(null);
  const [previewTemplate, setPreviewTemplate] = useState<Template | null>(null);

  const filtered = useMemo(() => {
    return templates.filter((t) => {
      if (search) {
        const q = search.toLowerCase();
        const match =
          t.name.toLowerCase().includes(q) ||
          t.description.toLowerCase().includes(q) ||
          t.category.toLowerCase().includes(q) ||
          t.features.some((f) => f.toLowerCase().includes(q));
        if (!match) return false;
      }
      if (quickFilter !== "all" && t.group !== quickFilter) return false;
      if (selectedCategories.length > 0 && !selectedCategories.includes(t.category)) return false;
      if (selectedFeatures.length > 0) {
        const hasAll = selectedFeatures.every((f) =>
          t.features.some((tf) => tf.includes(f.replace("AI Essay Screening", "AI Screening").replace("Multi-Stage Panel Review", "Multi-Stage Review").replace("Direct Bank Disbursement", "ACH Disbursement").replace("SIS / Banner Sync Ready", "SIS Sync")))
        );
        if (!hasAll) return false;
      }
      if (selectedSetupTime !== null) {
        if (selectedSetupTime === Infinity && t.setupMinutes >= 15) return false;
        if (selectedSetupTime !== Infinity && t.setupMinutes > selectedSetupTime) return false;
      }
      return true;
    });
  }, [search, quickFilter, selectedCategories, selectedFeatures, selectedSetupTime]);

  const resetFilters = () => {
    setSearch("");
    setQuickFilter("all");
    setSelectedCategories([]);
    setSelectedFeatures([]);
    setSelectedSetupTime(null);
  };

  return (
    <>
      <Header activePage="templates" />
      <main className="flex-1">
        <TemplatesHero
          search={search}
          onSearchChange={setSearch}
          activeFilter={quickFilter}
          onFilterChange={setQuickFilter}
        />

        <section className="py-8 sm:py-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex gap-8">
              <div className="w-64 shrink-0">
                <TemplateSidebar
                  selectedCategories={selectedCategories}
                  onCategoryChange={setSelectedCategories}
                  selectedFeatures={selectedFeatures}
                  onFeatureChange={setSelectedFeatures}
                  selectedSetupTime={selectedSetupTime}
                  onSetupTimeChange={setSelectedSetupTime}
                />
              </div>

              <div className="flex-1">
                <div className="mb-6 flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">
                    {filtered.length} template{filtered.length !== 1 ? "s" : ""} found
                  </span>
                </div>

                <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                  <AnimatePresence mode="popLayout">
                    {filtered.length > 0 ? (
                      filtered.map((t) => (
                        <TemplateCard
                          key={t.id}
                          template={t}
                          onPreview={setPreviewTemplate}
                        />
                      ))
                    ) : (
                      <EmptyState onReset={resetFilters} />
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </div>
        </section>

        <FeaturedBanner />
        <BuildOwn />
        <TemplatesCTA />
      </main>
      <Footer />

      <TemplatePreviewModal
        template={previewTemplate}
        onClose={() => setPreviewTemplate(null)}
      />
    </>
  );
}
