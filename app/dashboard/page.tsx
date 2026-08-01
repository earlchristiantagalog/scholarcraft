"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useUser } from "@clerk/nextjs";
import { Download, Plus } from "lucide-react";
import { Sidebar } from "@/components/dashboard/sidebar";
import { TopBar } from "@/components/dashboard/topbar";
import { KPICards } from "@/components/dashboard/kpi-cards";
import { PortalTable } from "@/components/dashboard/portal-table";
import { QuickActionsAndFeed } from "@/components/dashboard/quick-actions";
import { CreatePortalModal } from "@/components/dashboard/create-portal-modal";

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 18) return "Good afternoon";
  return "Good evening";
}

export default function DashboardPage() {
  const { user } = useUser();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [createModalOpen, setCreateModalOpen] = useState(false);

  const firstName = user?.firstName || "there";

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

      <div className={`flex flex-1 flex-col transition-all duration-300 ${sidebarCollapsed ? "lg:ml-[68px]" : "lg:ml-64"}`}>
        <TopBar onMenuToggle={() => setMobileMenuOpen(!mobileMenuOpen)} />

        <main className="flex-1 p-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between mb-8"
          >
            <div>
              <h1 className="text-2xl font-bold text-white">
                {getGreeting()}, {firstName} 👋
              </h1>
              <p className="mt-1 text-sm text-slate-400">
                Here is what is happening across your scholarship portals today.
              </p>
            </div>
            <div className="flex items-center gap-3 mt-4 sm:mt-0">
              <button className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900/50 px-4 py-2.5 text-sm font-medium text-slate-300 transition-all hover:border-slate-700 hover:bg-slate-800">
                <Download className="h-4 w-4" />
                Export Report
              </button>
              <button
                onClick={() => setCreateModalOpen(true)}
                className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-primary/20 transition-all hover:bg-primary-dark hover:shadow-xl"
              >
                <Plus className="h-4 w-4" />
                Create New Portal
              </button>
            </div>
          </motion.div>

          <div className="space-y-8">
            <KPICards />

            <div className="grid gap-8 lg:grid-cols-[1fr_340px]">
              <PortalTable />
              <QuickActionsAndFeed />
            </div>
          </div>
        </main>
      </div>

      <CreatePortalModal
        open={createModalOpen}
        onClose={() => setCreateModalOpen(false)}
      />
    </div>
  );
}
