"use client";

import { useState, useMemo, useCallback } from "react";
import { motion } from "framer-motion";
import { Download, Sparkles, Plus } from "lucide-react";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { PipelineStatusTabs } from "@/components/dashboard/applications/pipeline-tabs";
import { Toolbar } from "@/components/dashboard/applications/toolbar";
import { BatchActionBar } from "@/components/dashboard/applications/batch-actions";
import { DataTable } from "@/components/dashboard/applications/data-table";
import { KanbanBoard } from "@/components/dashboard/applications/kanban-board";
import { ReviewDrawer } from "@/components/dashboard/applications/review-drawer";
import { ApplicationsSkeleton, EmptyFilterState } from "@/components/dashboard/applications/states";
import {
  mockApplications,
  type Application,
  type ApplicationStatus,
} from "@/components/dashboard/applications/app-data";

export default function ApplicationsPage() {
  const [loading] = useState(false);
  const [activeStatus, setActiveStatus] = useState<ApplicationStatus | "all">("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [portalFilter, setPortalFilter] = useState("");
  const [gpaFilter, setGpaFilter] = useState("");
  const [scoreFilter, setScoreFilter] = useState("");
  const [blindMode, setBlindMode] = useState(false);
  const [viewMode, setViewMode] = useState<"table" | "kanban">("table");
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [selectedApplicant, setSelectedApplicant] = useState<Application | null>(null);

  const counts = useMemo(() => {
    const c: Record<ApplicationStatus | "all", number> = {
      all: mockApplications.length,
      new: 0,
      review: 0,
      shortlisted: 0,
      awarded: 0,
      rejected: 0,
      flagged: 0,
    };
    mockApplications.forEach((a) => c[a.status]++);
    return c;
  }, []);

  const filtered = useMemo(() => {
    let result = [...mockApplications];

    if (activeStatus !== "all") {
      result = result.filter((a) => a.status === activeStatus);
    }
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (a) =>
          a.applicantName.toLowerCase().includes(q) ||
          a.email.toLowerCase().includes(q) ||
          a.university.toLowerCase().includes(q) ||
          a.id.toLowerCase().includes(q)
      );
    }
    if (portalFilter) {
      result = result.filter((a) => a.portalName === portalFilter);
    }
    if (gpaFilter) {
      result = result.filter((a) => a.gpa >= parseFloat(gpaFilter));
    }
    if (scoreFilter) {
      result = result.filter((a) => a.aiScore !== null && a.aiScore >= parseInt(scoreFilter));
    }

    return result;
  }, [activeStatus, searchQuery, portalFilter, gpaFilter, scoreFilter]);

  const toggleSelect = useCallback((id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  }, []);

  const toggleAll = useCallback(() => {
    if (selectedIds.length === filtered.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(filtered.map((a) => a.id));
    }
  }, [selectedIds, filtered]);

  const clearFilters = () => {
    setActiveStatus("all");
    setSearchQuery("");
    setPortalFilter("");
    setGpaFilter("");
    setScoreFilter("");
  };

  return (
    <DashboardShell>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-white">Applicant Submissions</h1>
            <p className="mt-1 text-sm text-slate-400">
              Review, score, filter, and disburse awards across all applicant submissions.
            </p>
          </div>
          <div className="flex items-center gap-3 mt-4 sm:mt-0">
            <button className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900/50 px-4 py-2.5 text-sm font-medium text-slate-300 transition-all hover:border-slate-700 hover:bg-slate-800">
              <Download className="h-4 w-4" />
              Export CSV
            </button>
            <button className="inline-flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-2.5 text-sm font-medium text-emerald-400 transition-all hover:bg-emerald-500/20">
              <Sparkles className="h-4 w-4" />
              Batch AI Screening
            </button>
            <button className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-emerald-500/20 transition-all hover:bg-emerald-600 hover:shadow-xl">
              <Plus className="h-4 w-4" />
              Add Manual Submission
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
        <PipelineStatusTabs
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
        <Toolbar
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          portalFilter={portalFilter}
          onPortalChange={setPortalFilter}
          gpaFilter={gpaFilter}
          onGpaChange={setGpaFilter}
          scoreFilter={scoreFilter}
          onScoreChange={setScoreFilter}
          blindMode={blindMode}
          onBlindModeToggle={() => setBlindMode(!blindMode)}
          viewMode={viewMode}
          onViewModeChange={setViewMode}
        />
      </motion.div>

      {loading ? (
        <ApplicationsSkeleton />
      ) : filtered.length === 0 ? (
        <EmptyFilterState onClear={clearFilters} />
      ) : viewMode === "table" ? (
        <DataTable
          applications={filtered}
          blindMode={blindMode}
          selectedIds={selectedIds}
          onToggleSelect={toggleSelect}
          onToggleAll={toggleAll}
          onSelectApplicant={setSelectedApplicant}
        />
      ) : (
        <KanbanBoard
          applications={filtered}
          blindMode={blindMode}
          onSelectApplicant={setSelectedApplicant}
        />
      )}

      <BatchActionBar
        selectedCount={selectedIds.length}
        onClearSelection={() => setSelectedIds([])}
      />

      <ReviewDrawer
        application={selectedApplicant}
        onClose={() => setSelectedApplicant(null)}
        blindMode={blindMode}
      />
    </DashboardShell>
  );
}
