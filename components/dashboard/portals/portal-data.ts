export type PortalStatus = "live" | "draft" | "review" | "closed";

export type PortalCategory =
  | "Merit-Based"
  | "Need-Based"
  | "Corporate CSR"
  | "Emergency Fund";

export interface Portal {
  id: string;
  name: string;
  slug: string;
  domain: string;
  category: PortalCategory;
  status: PortalStatus;
  totalBudget: number;
  allocatedBudget: number;
  maxApplications: number;
  currentApplications: number;
  unreadApplications: number;
  deadline: string;
  coverImage?: string;
  tags: string[];
  createdAt: string;
}

export const STATUS_CONFIG: Record<
  PortalStatus,
  { label: string; color: string; dotColor: string; bgColor: string }
> = {
  live: {
    label: "Live",
    color: "text-emerald-400",
    dotColor: "bg-emerald-400",
    bgColor: "bg-emerald-500/10",
  },
  draft: {
    label: "Draft",
    color: "text-slate-400",
    dotColor: "bg-slate-400",
    bgColor: "bg-slate-500/10",
  },
  review: {
    label: "Review Phase",
    color: "text-amber-400",
    dotColor: "bg-amber-400",
    bgColor: "bg-amber-500/10",
  },
  closed: {
    label: "Archived",
    color: "text-red-400",
    dotColor: "bg-red-400",
    bgColor: "bg-red-500/10",
  },
};

export const CATEGORY_OPTIONS: PortalCategory[] = [
  "Merit-Based",
  "Need-Based",
  "Corporate CSR",
  "Emergency Fund",
];

export const mockPortals: Portal[] = [
  {
    id: "1",
    name: "2026 STEM Diversity Leaders Grant",
    slug: "stem-2026",
    domain: "grants.youruniversity.edu/stem-2026",
    category: "Merit-Based",
    status: "live",
    totalBudget: 50000,
    allocatedBudget: 35000,
    maxApplications: 300,
    currentApplications: 248,
    unreadApplications: 12,
    deadline: "2026-09-15",
    tags: ["STEM", "Diversity", "Graduate"],
    createdAt: "2026-01-15",
  },
  {
    id: "2",
    name: "First-Generation College Scholarship",
    slug: "first-gen-2026",
    domain: "grants.youruniversity.edu/first-gen",
    category: "Need-Based",
    status: "live",
    totalBudget: 75000,
    allocatedBudget: 62000,
    maxApplications: 500,
    currentApplications: 412,
    unreadApplications: 28,
    deadline: "2026-08-30",
    tags: ["First-Gen", "Undergraduate", "Financial Need"],
    createdAt: "2026-02-01",
  },
  {
    id: "3",
    name: "TechCorp Future Innovators Fellowship",
    slug: "techcorp-innovators",
    domain: "scholarships.techcorp.com/innovators-2026",
    category: "Corporate CSR",
    status: "review",
    totalBudget: 120000,
    allocatedBudget: 85000,
    maxApplications: 200,
    currentApplications: 187,
    unreadApplications: 45,
    deadline: "2026-10-01",
    tags: ["Technology", "Innovation", "Corporate"],
    createdAt: "2026-03-10",
  },
  {
    id: "4",
    name: "Emergency Hardship Relief Fund",
    slug: "emergency-relief",
    domain: "grants.youruniversity.edu/emergency",
    category: "Emergency Fund",
    status: "live",
    totalBudget: 30000,
    allocatedBudget: 18500,
    maxApplications: 150,
    currentApplications: 89,
    unreadApplications: 7,
    deadline: "2026-12-31",
    tags: ["Emergency", "Hardship", "Immediate"],
    createdAt: "2026-04-05",
  },
  {
    id: "5",
    name: "Global Health Equity Scholarship",
    slug: "global-health-2026",
    domain: "grants.youruniversity.edu/global-health",
    category: "Merit-Based",
    status: "draft",
    totalBudget: 45000,
    allocatedBudget: 0,
    maxApplications: 100,
    currentApplications: 0,
    unreadApplications: 0,
    deadline: "2026-11-15",
    tags: ["Health", "Global", "Graduate"],
    createdAt: "2026-06-20",
  },
  {
    id: "6",
    name: "Sustainable Energy Innovation Award",
    slug: "sustainable-energy-2025",
    domain: "grants.youruniversity.edu/sustainable-energy",
    category: "Corporate CSR",
    status: "closed",
    totalBudget: 60000,
    allocatedBudget: 58000,
    maxApplications: 120,
    currentApplications: 120,
    unreadApplications: 0,
    deadline: "2025-12-15",
    tags: ["Sustainability", "Energy", "Innovation"],
    createdAt: "2025-08-01",
  },
];
