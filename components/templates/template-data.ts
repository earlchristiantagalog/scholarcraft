import {
  GraduationCap, FlaskConical, Users, Building2,
  HeartHandshake, BookOpen,
  Dumbbell, Zap
} from "lucide-react";

export interface Template {
  id: string;
  name: string;
  description: string;
  category: string;
  group: "higher-ed" | "community" | "corporate" | "emergency" | "need-based";
  setupTime: string;
  setupMinutes: number;
  icon: typeof GraduationCap;
  color: string;
  gradient: string;
  features: string[];
  fields: string[];
  rules: string[];
  rubric: { criteria: string; weight: number }[];
  stats: { institutions: string; disbursed: string };
}

export const templates: Template[] = [
  {
    id: "stem-innovators",
    name: "Future Innovators STEM Grant",
    description: "For STEM-focused scholarships targeting underrepresented students in science, technology, engineering, and mathematics.",
    category: "Academic & Merit",
    group: "higher-ed",
    setupTime: "5 Min Setup",
    setupMinutes: 5,
    icon: FlaskConical,
    color: "text-blue-500",
    gradient: "from-blue-500 to-cyan-400",
    features: ["Form Builder", "Blind Review", "AI Screening", "Stripe/ACH"],
    fields: ["GPA verification", "500-word research essay", "Faculty recommendation (2)", "STEM project portfolio"],
    rules: ["Auto-flag GPA < 3.0", "Require STEM major declaration", "Verify enrollment status"],
    rubric: [
      { criteria: "Academic Excellence", weight: 35 },
      { criteria: "Research Potential", weight: 30 },
      { criteria: "Community Impact", weight: 20 },
      { criteria: "Financial Need", weight: 15 },
    ],
    stats: { institutions: "85+", disbursed: "$4.2M" },
  },
  {
    id: "university-merit",
    name: "University Merit Fund",
    description: "Comprehensive merit-based scholarship portal with GPA verification, essay scoring, and recommendation management.",
    category: "Academic & Merit",
    group: "higher-ed",
    setupTime: "5 Min Setup",
    setupMinutes: 5,
    icon: GraduationCap,
    color: "text-primary",
    gradient: "from-primary to-emerald-400",
    features: ["Form Builder", "Multi-Stage Review", "SIS Sync", "Disbursement"],
    fields: ["Academic transcript upload", "Personal statement (750 words)", "3 reference letters", "Extracurricular activity log"],
    rules: ["Auto-verify GPA against registrar", "Flag incomplete applications", "Route to department committee"],
    rubric: [
      { criteria: "Leadership", weight: 30 },
      { criteria: "Financial Need", weight: 40 },
      { criteria: "Academic Merit", weight: 30 },
    ],
    stats: { institutions: "120+", disbursed: "$18M" },
  },
  {
    id: "community-impact",
    name: "Community Impact Scholarship",
    description: "Designed for local foundations supporting students with strong community service records and civic engagement.",
    category: "Socioeconomic & Need-Based",
    group: "community",
    setupTime: "10 Min Setup",
    setupMinutes: 10,
    icon: HeartHandshake,
    color: "text-rose-500",
    gradient: "from-rose-500 to-pink-400",
    features: ["Form Builder", "Blind Review", "ACH Disbursement"],
    fields: ["Community service log (200+ hours)", "500-word impact essay", "Letter from community org", "Household income verification"],
    rules: ["Verify community service hours", "Auto-flag income > threshold", "Require local residency proof"],
    rubric: [
      { criteria: "Community Impact", weight: 40 },
      { criteria: "Financial Need", weight: 35 },
      { criteria: "Academic Standing", weight: 25 },
    ],
    stats: { institutions: "45+", disbursed: "$2.1M" },
  },
  {
    id: "corporate-diversity",
    name: "Corporate Diversity & Inclusion Grant",
    description: "Enterprise-grade diversity grant portal with employee matching, ESG reporting, and multi-currency payouts.",
    category: "Corporate & Diversity",
    group: "corporate",
    setupTime: "15 Min Setup",
    setupMinutes: 15,
    icon: Building2,
    color: "text-violet-500",
    gradient: "from-violet-500 to-purple-400",
    features: ["Form Builder", "AI Screening", "Multi-Currency", "SSO/SAML"],
    fields: ["Employee ID verification", "Diversity essay (600 words)", "Manager endorsement", "Career goals statement"],
    rules: ["Verify employee eligibility", "Auto-match to matching program", "Flag duplicate applications"],
    rubric: [
      { criteria: "Diversity Contribution", weight: 35 },
      { criteria: "Career Alignment", weight: 30 },
      { criteria: "Academic Performance", weight: 20 },
      { criteria: "Leadership Potential", weight: 15 },
    ],
    stats: { institutions: "60+", disbursed: "$8.5M" },
  },
  {
    id: "first-generation",
    name: "First-Gen Scholars Program",
    description: "Supporting first-generation college students with simplified applications, offline saving, and mobile-first design.",
    category: "Socioeconomic & Need-Based",
    group: "need-based",
    setupTime: "5 Min Setup",
    setupMinutes: 5,
    icon: BookOpen,
    color: "text-amber-500",
    gradient: "from-amber-500 to-orange-400",
    features: ["Form Builder", "Mobile-First", "ACH Disbursement", "Multi-Language"],
    fields: ["Family education background", "Personal journey essay (400 words)", "High school transcript", "FAFSA summary upload"],
    rules: ["Verify first-gen status via FAFSA", "Auto-translate to 20+ languages", "Offline save for low-connectivity areas"],
    rubric: [
      { criteria: "Overcoming Adversity", weight: 35 },
      { criteria: "Academic Promise", weight: 30 },
      { criteria: "Financial Need", weight: 35 },
    ],
    stats: { institutions: "95+", disbursed: "$6.3M" },
  },
  {
    id: "research-fellowship",
    name: "Research & Fellowship Grant",
    description: "For graduate-level research funding with detailed proposal review, advisor sign-off, and milestone-based disbursement.",
    category: "Research & Fellowship",
    group: "higher-ed",
    setupTime: "15 Min Setup",
    setupMinutes: 15,
    icon: FlaskConical,
    color: "text-teal-500",
    gradient: "from-teal-500 to-emerald-400",
    features: ["Form Builder", "Multi-Stage Review", "Milestone Payouts", "Blind Review"],
    fields: ["Research proposal (2000 words)", "Budget justification", "Advisor recommendation", "Publication history"],
    rules: ["Verify graduate enrollment", "Require advisor approval", "Auto-schedule milestone payouts"],
    rubric: [
      { criteria: "Research Merit", weight: 40 },
      { criteria: "Feasibility", weight: 25 },
      { criteria: "Academic Record", weight: 20 },
      { criteria: "Broader Impact", weight: 15 },
    ],
    stats: { institutions: "40+", disbursed: "$5.8M" },
  },
  {
    id: "emergency-relief",
    name: "Emergency Student Relief Fund",
    description: "Rapid-deployment emergency fund for students facing unexpected financial hardship with expedited review.",
    category: "Emergency Student Support",
    group: "emergency",
    setupTime: "< 5 Min Setup",
    setupMinutes: 3,
    icon: Zap,
    color: "text-red-500",
    gradient: "from-red-500 to-rose-400",
    features: ["Form Builder", "Fast-Track Review", "ACH Disbursement", "Mobile-First"],
    fields: ["Emergency description (200 words)", "Supporting documentation", "Bank account details", "Enrollment verification"],
    rules: ["Expedited 48-hour review", "Auto-verify enrollment", "Direct-to-bank disbursement"],
    rubric: [
      { criteria: "Urgency of Need", weight: 50 },
      { criteria: "Financial Hardship", weight: 30 },
      { criteria: "Academic Standing", weight: 20 },
    ],
    stats: { institutions: "110+", disbursed: "$3.7M" },
  },
  {
    id: "athletic-excellence",
    name: "Athletic Excellence Award",
    description: "For athletic department scholarships with coach evaluation, performance metrics, and eligibility tracking.",
    category: "Athletic & Talent Awards",
    group: "higher-ed",
    setupTime: "10 Min Setup",
    setupMinutes: 10,
    icon: Dumbbell,
    color: "text-orange-500",
    gradient: "from-orange-500 to-amber-400",
    features: ["Form Builder", "Multi-Stage Review", "SIS Sync", "Disbursement"],
    fields: ["Athletic achievement record", "Coach evaluation form", "Physical fitness metrics", "Academic eligibility check"],
    rules: ["Verify NCAA eligibility", "Auto-check GPA minimum", "Require coach endorsement"],
    rubric: [
      { criteria: "Athletic Performance", weight: 40 },
      { criteria: "Academic Standing", weight: 30 },
      { criteria: "Team Leadership", weight: 20 },
      { criteria: "Character", weight: 10 },
    ],
    stats: { institutions: "70+", disbursed: "$7.1M" },
  },
  {
    id: "nonprofit-impact",
    name: "Nonprofit Community Grant",
    description: "Tailored for community foundations managing multiple donor-restricted funds with reporting dashboards.",
    category: "Socioeconomic & Need-Based",
    group: "community",
    setupTime: "10 Min Setup",
    setupMinutes: 10,
    icon: Users,
    color: "text-indigo-500",
    gradient: "from-indigo-500 to-blue-400",
    features: ["Form Builder", "Donor Reporting", "ACH Disbursement", "Multi-Fund"],
    fields: ["Grant purpose statement", "Budget outline", "Impact measurement plan", "Organization registration"],
    rules: ["Verify nonprofit 501(c)(3) status", "Match to donor restrictions", "Auto-generate impact reports"],
    rubric: [
      { criteria: "Community Impact", weight: 35 },
      { criteria: "Organizational Capacity", weight: 30 },
      { criteria: "Budget Justification", weight: 20 },
      { criteria: "Sustainability", weight: 15 },
    ],
    stats: { institutions: "55+", disbursed: "$2.9M" },
  },
];

export const quickFilters = [
  { id: "all", label: "All Templates" },
  { id: "higher-ed", label: "Higher Ed" },
  { id: "community", label: "Community Foundations" },
  { id: "corporate", label: "Corporate CSR" },
  { id: "emergency", label: "Emergency Relief" },
  { id: "need-based", label: "Need-Based" },
];

export const sidebarCategories = [
  "Academic & Merit",
  "Socioeconomic & Need-Based",
  "Corporate & Diversity",
  "Research & Fellowship",
  "Athletic & Talent Awards",
  "Emergency Student Support",
];

export const featureTags = [
  "AI Essay Screening",
  "Multi-Stage Panel Review",
  "Direct Bank Disbursement",
  "SIS / Banner Sync Ready",
];

export const setupTimeFilters = [
  { label: "< 5 mins", maxMinutes: 5 },
  { label: "< 15 mins", maxMinutes: 15 },
  { label: "Custom Setup", maxMinutes: Infinity },
];
