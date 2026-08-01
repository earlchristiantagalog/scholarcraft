"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Upload } from "lucide-react";
import { Sidebar } from "@/components/dashboard/sidebar";
import { TopBar } from "@/components/dashboard/topbar";
import { StatusFilterTabs } from "@/components/dashboard/portals/status-filter-tabs";
import { UtilityToolbar, type SortOption } from "@/components/dashboard/portals/utility-toolbar";
import { PortalCard } from "@/components/dashboard/portals/portal-card";
import { PortalTable } from "@/components/dashboard/portals/portal-table";
import { QuickSettingsDrawer } from "@/components/dashboard/portals/quick-settings-drawer";
import { EmptyState } from "@/components/dashboard/portals/empty-state";
import { PortalSkeletonGrid } from "@/components/dashboard/portals/portal-skeleton";
import { CreateWizard } from "@/components/dashboard/portals/create-wizard";
import {
  mockPortals,
  type Portal,
  type PortalStatus,
  type PortalCategory,
} from "@/components/dashboard/portals/portal-data";

export default function PortalsPage() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [loading] = useState(false);

  const [activeStatus, setActiveStatus] = useState<PortalStatus | "all">("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<PortalCategory | "all">(
    "all"
  );
  const [sortBy, setSortBy] = useState<SortOption>("deadline");
  const [viewMode, setViewMode] = useState<"grid" | "table">("grid");
  const [selectedPortal, setSelectedPortal] = useState<Portal | null>(null);
  const [wizardOpen, setWizardOpen] = useState(false);

  const counts = useMemo(() => {
    const c: Record<PortalStatus | "all", number> = {
      all: mockPortals.length,
      live: 0,
      draft: 0,
      review: 0,
      closed: 0,
    };
    mockPortals.forEach((p) => c[p.status]++);
    return c;
  }, []);

  const filteredPortals = useMemo(() => {
    let result = [...mockPortals];

    if (activeStatus !== "all") {
      result = result.filter((p) => p.status === activeStatus);
    }
    if (categoryFilter !== "all") {
      result = result.filter((p) => p.category === categoryFilter);
    }
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.domain.toLowerCase().includes(q) ||
          p.tags.some((t) => t.toLowerCase().includes(q))
      );
    }

    switch (sortBy) {
      case "deadline":
        result.sort(
          (a, b) =>
            new Date(a.deadline).getTime() - new Date(b.deadline).getTime()
        );
        break;
      case "newest":
        result.sort(
          (a, b) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
        break;
      case "applicants":
        result.sort((a, b) => b.currentApplications - a.currentApplications);
        break;
    }

    return result;
  }, [activeStatus, categoryFilter, searchQuery, sortBy]);

  return (
    <div className="flex min-h-screen bg-[#020617]">
      <div className="hidden lg:block">
        <Sidebar
          collapsed={sidebarCollapsed}
          onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
        />
      </div>

      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="absolute left-0 top-0 bottom-0 w-64">
            <Sidebar
              collapsed={false}
              onToggle={() => setMobileMenuOpen(false)}
            />
          </div>
        </div>
      )}

      <div
        className={`flex flex-1 flex-col transition-all duration-300 ${
          sidebarCollapsed ? "lg:ml-[68px]" : "lg:ml-64"
        }`}
      >
        <TopBar onMenuToggle={() => setMobileMenuOpen(!mobileMenuOpen)} />

        <main className="flex-1 p-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h1 className="text-2xl font-bold text-white">
                  Scholarship Portals
                </h1>
                <p className="mt-1 text-sm text-slate-400">
                  Manage application portals, custom domains, eligibility rules,
                  and program statuses.
                </p>
              </div>
              <div className="flex items-center gap-3 mt-4 sm:mt-0">
                <button className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900/50 px-4 py-2.5 text-sm font-medium text-slate-300 transition-all hover:border-slate-700 hover:bg-slate-800">
                  <Upload className="h-4 w-4" />
                  Import Portal Config
                </button>
                <button
                  onClick={() => setWizardOpen(true)}
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-emerald-500/20 transition-all hover:bg-emerald-600 hover:shadow-xl"
                >
                  <Plus className="h-4 w-4" />
                  Create New Portal
                </button>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mb-6"
          >
            <StatusFilterTabs
              activeStatus={activeStatus}
              onStatusChange={setActiveStatus}
              counts={counts}
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="mb-6"
          >
            <UtilityToolbar
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              categoryFilter={categoryFilter}
              onCategoryChange={setCategoryFilter}
              sortBy={sortBy}
              onSortChange={setSortBy}
              viewMode={viewMode}
              onViewModeChange={setViewMode}
            />
          </motion.div>

          {loading ? (
            <PortalSkeletonGrid />
          ) : filteredPortals.length === 0 ? (
            <EmptyState onCreatePortal={() => setWizardOpen(true)} />
          ) : viewMode === "grid" ? (
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              <AnimatePresence mode="popLayout">
                {filteredPortals.map((portal) => (
                  <PortalCard
                    key={portal.id}
                    portal={portal}
                    onQuickSettings={setSelectedPortal}
                  />
                ))}
              </AnimatePresence>
            </div>
          ) : (
            <PortalTable
              portals={filteredPortals}
              onQuickSettings={setSelectedPortal}
            />
          )}
        </main>
      </div>

      <QuickSettingsDrawer
        portal={selectedPortal}
        onClose={() => setSelectedPortal(null)}
      />

      <CreateWizard
        open={wizardOpen}
        onClose={() => setWizardOpen(false)}
      />
    </div>
  );
}
