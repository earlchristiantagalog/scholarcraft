"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X, Globe, Lock, Calendar, Users, Upload,
  Check, AlertTriangle, Settings,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { Portal } from "./portal-data";
import { STATUS_CONFIG } from "./portal-data";

interface QuickSettingsDrawerProps {
  portal: Portal | null;
  onClose: () => void;
}

type TabId = "info" | "domain" | "deadlines" | "reviewers";

const TABS: { id: TabId; label: string; icon: React.ElementType }[] = [
  { id: "info", label: "Basic Info", icon: Settings },
  { id: "domain", label: "Domain & Access", icon: Globe },
  { id: "deadlines", label: "Deadlines & Limits", icon: Calendar },
  { id: "reviewers", label: "Reviewers", icon: Users },
];

const MOCK_REVIEWERS = [
  { id: "1", name: "Dr. Sarah Chen", email: "schen@university.edu", assigned: true },
  { id: "2", name: "Prof. James Miller", email: "jmiller@university.edu", assigned: true },
  { id: "3", name: "Dr. Priya Patel", email: "ppatel@university.edu", assigned: false },
  { id: "4", name: "Prof. Michael Torres", email: "mtorres@university.edu", assigned: false },
];

export function QuickSettingsDrawer({ portal, onClose }: QuickSettingsDrawerProps) {
  const [activeTab, setActiveTab] = useState<TabId>("info");
  const [portalName, setPortalName] = useState(portal?.name ?? "");
  const [slug, setSlug] = useState(portal?.slug ?? "");
  const [customDomain, setCustomDomain] = useState(portal?.domain ?? "");
  const [sslEnabled, setSslEnabled] = useState(true);
  const [passwordProtected, setPasswordProtected] = useState(false);
  const [maxCapEnabled, setMaxCapEnabled] = useState(true);
  const [maxApps, setMaxApps] = useState(portal?.maxApplications.toString() ?? "300");
  const [autoClose, setAutoClose] = useState(portal?.deadline ?? "");
  const [reviewers, setReviewers] = useState(
    MOCK_REVIEWERS.map((r) => ({ ...r }))
  );

  if (!portal) return null;

  const statusConfig = STATUS_CONFIG[portal.status];

  const toggleReviewer = (id: string) => {
    setReviewers((prev) =>
      prev.map((r) => (r.id === id ? { ...r, assigned: !r.assigned } : r))
    );
  };

  return (
    <AnimatePresence>
      {portal && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 bottom-0 z-50 flex w-full max-w-lg flex-col border-l border-slate-800 bg-[#020617]"
          >
            <div className="flex items-center justify-between border-b border-slate-800 px-6 py-4">
              <div>
                <h2 className="text-lg font-semibold text-white">Quick Settings</h2>
                <p className="mt-0.5 text-sm text-slate-400">{portal.name}</p>
              </div>
              <button
                onClick={onClose}
                className="rounded-lg p-2 text-slate-400 transition-colors hover:bg-slate-800 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex border-b border-slate-800">
              {TABS.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    "flex items-center gap-2 border-b-2 px-5 py-3 text-sm font-medium transition-colors",
                    activeTab === tab.id
                      ? "border-emerald-500 text-emerald-400"
                      : "border-transparent text-slate-500 hover:text-slate-300"
                  )}
                >
                  <tab.icon className="h-4 w-4" />
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              {activeTab === "info" && (
                <div className="space-y-5">
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-1.5">
                      Portal Name
                    </label>
                    <input
                      type="text"
                      value={portalName}
                      onChange={(e) => setPortalName(e.target.value)}
                      className="w-full rounded-xl border border-slate-800 bg-slate-900/50 px-4 py-2.5 text-sm text-white outline-none transition-colors focus:border-emerald-500/50"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-1.5">
                      URL Slug
                    </label>
                    <div className="flex items-center rounded-xl border border-slate-800 bg-slate-900/50">
                      <span className="pl-4 text-sm text-slate-500">grants.edu/</span>
                      <input
                        type="text"
                        value={slug}
                        onChange={(e) => setSlug(e.target.value)}
                        className="flex-1 bg-transparent px-1 py-2.5 text-sm text-white outline-none"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-1.5">
                      Cover Banner
                    </label>
                    <div className="flex items-center justify-center rounded-xl border-2 border-dashed border-slate-800 bg-slate-900/30 px-6 py-8 transition-colors hover:border-slate-700">
                      <div className="text-center">
                        <Upload className="mx-auto h-8 w-8 text-slate-600" />
                        <p className="mt-2 text-sm text-slate-500">
                          Click to upload or drag and drop
                        </p>
                        <p className="mt-1 text-xs text-slate-600">
                          PNG, JPG up to 2MB
                        </p>
                      </div>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-1.5">
                      Status
                    </label>
                    <div className="flex items-center gap-2">
                      <span
                        className={cn(
                          "flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold",
                          statusConfig.bgColor,
                          statusConfig.color
                        )}
                      >
                        <span
                          className={cn(
                            "h-1.5 w-1.5 rounded-full",
                            statusConfig.dotColor
                          )}
                        />
                        {statusConfig.label}
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "domain" && (
                <div className="space-y-5">
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-1.5">
                      Custom Domain
                    </label>
                    <input
                      type="text"
                      value={customDomain}
                      onChange={(e) => setCustomDomain(e.target.value)}
                      className="w-full rounded-xl border border-slate-800 bg-slate-900/50 px-4 py-2.5 text-sm text-white outline-none transition-colors focus:border-emerald-500/50"
                    />
                  </div>
                  <div className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-900/50 px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/10">
                        <Check className="h-4 w-4 text-emerald-400" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-white">SSL Certificate</p>
                        <p className="text-xs text-slate-500">Secure connection enabled</p>
                      </div>
                    </div>
                    <button
                      onClick={() => setSslEnabled(!sslEnabled)}
                      className={cn(
                        "relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full transition-colors",
                        sslEnabled ? "bg-emerald-500" : "bg-slate-700"
                      )}
                    >
                      <span
                        className={cn(
                          "inline-block h-4 w-4 transform rounded-full bg-white shadow-sm transition-transform",
                          sslEnabled
                            ? "translate-x-4 translate-y-0.5"
                            : "translate-x-0.5 translate-y-0.5"
                        )}
                      />
                    </button>
                  </div>
                  <div className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-900/50 px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-500/10">
                        <Lock className="h-4 w-4 text-amber-400" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-white">Password Protection</p>
                        <p className="text-xs text-slate-500">Restrict access with a password</p>
                      </div>
                    </div>
                    <button
                      onClick={() => setPasswordProtected(!passwordProtected)}
                      className={cn(
                        "relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full transition-colors",
                        passwordProtected ? "bg-emerald-500" : "bg-slate-700"
                      )}
                    >
                      <span
                        className={cn(
                          "inline-block h-4 w-4 transform rounded-full bg-white shadow-sm transition-transform",
                          passwordProtected
                            ? "translate-x-4 translate-y-0.5"
                            : "translate-x-0.5 translate-y-0.5"
                        )}
                      />
                    </button>
                  </div>
                  {passwordProtected && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                    >
                      <label className="block text-sm font-medium text-slate-300 mb-1.5">
                        Access Password
                      </label>
                      <input
                        type="password"
                        placeholder="Enter a strong password"
                        className="w-full rounded-xl border border-slate-800 bg-slate-900/50 px-4 py-2.5 text-sm text-white outline-none transition-colors focus:border-emerald-500/50"
                      />
                    </motion.div>
                  )}
                </div>
              )}

              {activeTab === "deadlines" && (
                <div className="space-y-5">
                  <div className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-900/50 px-4 py-3">
                    <div>
                      <p className="text-sm font-medium text-white">Max Applicant Cap</p>
                      <p className="text-xs text-slate-500">
                        Automatically close when limit is reached
                      </p>
                    </div>
                    <button
                      onClick={() => setMaxCapEnabled(!maxCapEnabled)}
                      className={cn(
                        "relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full transition-colors",
                        maxCapEnabled ? "bg-emerald-500" : "bg-slate-700"
                      )}
                    >
                      <span
                        className={cn(
                          "inline-block h-4 w-4 transform rounded-full bg-white shadow-sm transition-transform",
                          maxCapEnabled
                            ? "translate-x-4 translate-y-0.5"
                            : "translate-x-0.5 translate-y-0.5"
                        )}
                      />
                    </button>
                  </div>
                  {maxCapEnabled && (
                    <div>
                      <label className="block text-sm font-medium text-slate-300 mb-1.5">
                        Maximum Applications
                      </label>
                      <input
                        type="number"
                        value={maxApps}
                        onChange={(e) => setMaxApps(e.target.value)}
                        className="w-full rounded-xl border border-slate-800 bg-slate-900/50 px-4 py-2.5 text-sm text-white outline-none transition-colors focus:border-emerald-500/50"
                      />
                    </div>
                  )}
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-1.5">
                      Automatic Close Date
                    </label>
                    <input
                      type="date"
                      value={autoClose}
                      onChange={(e) => setAutoClose(e.target.value)}
                      className="w-full rounded-xl border border-slate-800 bg-slate-900/50 px-4 py-2.5 text-sm text-white outline-none transition-colors focus:border-emerald-500/50"
                    />
                  </div>
                  <div className="rounded-xl border border-amber-500/20 bg-amber-500/5 p-4">
                    <div className="flex items-start gap-3">
                      <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                      <div>
                        <p className="text-sm font-medium text-amber-300">
                          Current Budget Usage
                        </p>
                        <p className="mt-1 text-xs text-slate-400">
                          {portal.allocatedBudget.toLocaleString()} of{" "}
                          {portal.totalBudget.toLocaleString()} allocated (
                          {Math.round(
                            (portal.allocatedBudget / portal.totalBudget) * 100
                          )}
                          %)
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "reviewers" && (
                <div className="space-y-4">
                  <p className="text-sm text-slate-400">
                    Assign review committee members to evaluate applications for this portal.
                  </p>
                  {reviewers.map((reviewer) => (
                    <div
                      key={reviewer.id}
                      className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-900/50 px-4 py-3"
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-800 text-sm font-semibold text-slate-300">
                          {reviewer.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </div>
                        <div>
                          <p className="text-sm font-medium text-white">
                            {reviewer.name}
                          </p>
                          <p className="text-xs text-slate-500">{reviewer.email}</p>
                        </div>
                      </div>
                      <button
                        onClick={() => toggleReviewer(reviewer.id)}
                        className={cn(
                          "rounded-lg px-3 py-1.5 text-xs font-medium transition-colors",
                          reviewer.assigned
                            ? "bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20"
                            : "bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-white"
                        )}
                      >
                        {reviewer.assigned ? "Assigned" : "Assign"}
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="flex items-center justify-end gap-3 border-t border-slate-800 px-6 py-4">
              <button
                onClick={onClose}
                className="rounded-xl border border-slate-800 bg-slate-900/50 px-4 py-2.5 text-sm font-medium text-slate-300 transition-colors hover:bg-slate-800"
              >
                Cancel
              </button>
              <button
                onClick={onClose}
                className="rounded-xl bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-emerald-500/20 transition-all hover:bg-emerald-600"
              >
                Save Changes
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
