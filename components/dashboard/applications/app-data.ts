export type ApplicationStatus =
  | "new"
  | "review"
  | "shortlisted"
  | "awarded"
  | "rejected"
  | "flagged";

export interface Application {
  id: string;
  applicantName: string;
  email: string;
  university: string;
  major: string;
  gpa: number;
  portalName: string;
  portalId: string;
  aiScore: number | null;
  aiFlag: string | null;
  reviewerScore: number | null;
  reviewCount: number;
  status: ApplicationStatus;
  submittedAt: string;
  essayExcerpt: string;
  hasTranscript: boolean;
  hasLetters: boolean;
  demographics: {
    country: string;
    year: string;
    income: string;
  };
  eligibilityChecks: {
    gpa: boolean;
    major: boolean;
    residency: boolean;
    financial: boolean;
  };
  activityLog: { time: string; action: string; actor: string }[];
  scoringRubric: {
    academic: number;
    leadership: number;
    financial: number;
    maxAcademic: number;
    maxLeadership: number;
    maxFinancial: number;
  };
  reviewerComments: { author: string; text: string; time: string }[];
}

export const STATUS_CONFIG: Record<
  ApplicationStatus,
  { label: string; color: string; bgColor: string; borderColor: string; dotColor: string }
> = {
  new: {
    label: "New",
    color: "text-blue-400",
    bgColor: "bg-blue-500/10",
    borderColor: "border-blue-500/20",
    dotColor: "bg-blue-400",
  },
  review: {
    label: "Under Review",
    color: "text-amber-400",
    bgColor: "bg-amber-500/10",
    borderColor: "border-amber-500/20",
    dotColor: "bg-amber-400",
  },
  shortlisted: {
    label: "Shortlisted",
    color: "text-purple-400",
    bgColor: "bg-purple-500/10",
    borderColor: "border-purple-500/20",
    dotColor: "bg-purple-400",
  },
  awarded: {
    label: "Awarded",
    color: "text-emerald-400",
    bgColor: "bg-emerald-500/10",
    borderColor: "border-emerald-500/20",
    dotColor: "bg-emerald-400",
  },
  rejected: {
    label: "Rejected",
    color: "text-rose-400",
    bgColor: "bg-rose-500/10",
    borderColor: "border-rose-500/20",
    dotColor: "bg-rose-400",
  },
  flagged: {
    label: "Flagged by AI",
    color: "text-orange-400",
    bgColor: "bg-orange-500/10",
    borderColor: "border-orange-500/20",
    dotColor: "bg-orange-400",
  },
};

export const PORTAL_OPTIONS = [
  "STEM Diversity Leaders Grant",
  "First-Generation College Scholarship",
  "TechCorp Future Innovators Fellowship",
  "Emergency Hardship Relief Fund",
];

export const KANBAN_COLUMNS: { status: ApplicationStatus; label: string; color: string }[] = [
  { status: "new", label: "New Submissions", color: "border-blue-500/40" },
  { status: "review", label: "AI Screened", color: "border-amber-500/40" },
  { status: "shortlisted", label: "In Committee Review", color: "border-purple-500/40" },
  { status: "awarded", label: "Shortlisted", color: "border-emerald-500/40" },
];

function daysAgo(d: number): string {
  const date = new Date();
  date.setDate(date.getDate() - d);
  return date.toISOString();
}

export const mockApplications: Application[] = [
  {
    id: "APP-84920",
    applicantName: "Sarah Mitchell",
    email: "s.mitchell@stanford.edu",
    university: "Stanford University",
    major: "Computer Science",
    gpa: 3.92,
    portalName: "STEM Diversity Leaders Grant",
    portalId: "1",
    aiScore: 94,
    aiFlag: null,
    reviewerScore: 88,
    reviewCount: 3,
    status: "shortlisted",
    submittedAt: daysAgo(5),
    essayExcerpt:
      "Growing up in a rural community, I witnessed firsthand how technology could bridge educational gaps. My research in distributed systems aims to make cloud computing accessible to underserved schools...",
    hasTranscript: true,
    hasLetters: true,
    demographics: { country: "United States", year: "Senior", income: "$42,000" },
    eligibilityChecks: { gpa: true, major: true, residency: true, financial: true },
    activityLog: [
      { time: daysAgo(5), action: "Application submitted", actor: "System" },
      { time: daysAgo(4), action: "AI screening completed — 94% match", actor: "AI Engine" },
      { time: daysAgo(3), action: "Assigned to Dr. Sarah Chen", actor: "Admin" },
      { time: daysAgo(2), action: "Status changed to Shortlisted", actor: "Dr. Sarah Chen" },
    ],
    scoringRubric: { academic: 38, leadership: 23, financial: 28, maxAcademic: 40, maxLeadership: 30, maxFinancial: 30 },
    reviewerComments: [
      { author: "Dr. Sarah Chen", text: "Exceptional academic record with strong research experience. The distributed systems project demonstrates real-world impact.", time: daysAgo(2) },
      { author: "Prof. James Miller", text: "Impressive leadership as president of Women in CS. Strong recommendation letters.", time: daysAgo(1) },
    ],
  },
  {
    id: "APP-84921",
    applicantName: "James Okafor",
    email: "j.okafor@mit.edu",
    university: "MIT",
    major: "Electrical Engineering",
    gpa: 3.87,
    portalName: "STEM Diversity Leaders Grant",
    portalId: "1",
    aiScore: 91,
    aiFlag: null,
    reviewerScore: 82,
    reviewCount: 2,
    status: "review",
    submittedAt: daysAgo(3),
    essayExcerpt:
      "As a first-generation college student from Nigeria, I am passionate about renewable energy solutions for developing nations. My work on solar microgrids has been deployed in three communities...",
    hasTranscript: true,
    hasLetters: true,
    demographics: { country: "Nigeria", year: "Junior", income: "$28,000" },
    eligibilityChecks: { gpa: true, major: true, residency: true, financial: true },
    activityLog: [
      { time: daysAgo(3), action: "Application submitted", actor: "System" },
      { time: daysAgo(2), action: "AI screening completed — 91% match", actor: "AI Engine" },
      { time: daysAgo(1), action: "Assigned to Prof. James Miller", actor: "Admin" },
    ],
    scoringRubric: { academic: 35, leadership: 22, financial: 25, maxAcademic: 40, maxLeadership: 30, maxFinancial: 30 },
    reviewerComments: [
      { author: "Prof. James Miller", text: "Strong technical background. The solar microgrid project shows genuine passion and impact.", time: daysAgo(1) },
    ],
  },
  {
    id: "APP-84922",
    applicantName: "Emily Zhang",
    email: "e.zhang@berkeley.edu",
    university: "UC Berkeley",
    major: "Data Science",
    gpa: 3.95,
    portalName: "STEM Diversity Leaders Grant",
    portalId: "1",
    aiScore: 97,
    aiFlag: null,
    reviewerScore: null,
    reviewCount: 0,
    status: "new",
    submittedAt: daysAgo(1),
    essayExcerpt:
      "Machine learning has the potential to revolutionize healthcare diagnostics in underserved communities. My research focuses on developing low-cost ML models for early disease detection...",
    hasTranscript: true,
    hasLetters: false,
    demographics: { country: "United States", year: "Senior", income: "$55,000" },
    eligibilityChecks: { gpa: true, major: true, residency: true, financial: false },
    activityLog: [
      { time: daysAgo(1), action: "Application submitted", actor: "System" },
      { time: daysAgo(1), action: "AI screening completed — 97% match", actor: "AI Engine" },
    ],
    scoringRubric: { academic: 0, leadership: 0, financial: 0, maxAcademic: 40, maxLeadership: 30, maxFinancial: 30 },
    reviewerComments: [],
  },
  {
    id: "APP-84923",
    applicantName: "Marcus Johnson",
    email: "m.johnson@harvard.edu",
    university: "Harvard University",
    major: "Economics",
    gpa: 3.78,
    portalName: "First-Generation College Scholarship",
    portalId: "2",
    aiScore: 85,
    aiFlag: null,
    reviewerScore: 76,
    reviewCount: 2,
    status: "review",
    submittedAt: daysAgo(7),
    essayExcerpt:
      "As the first person in my family to attend college, I understand the transformative power of education. My goal is to develop financial literacy programs for underserved communities...",
    hasTranscript: true,
    hasLetters: true,
    demographics: { country: "United States", year: "Junior", income: "$31,000" },
    eligibilityChecks: { gpa: true, major: false, residency: true, financial: true },
    activityLog: [
      { time: daysAgo(7), action: "Application submitted", actor: "System" },
      { time: daysAgo(6), action: "AI screening completed — 85% match", actor: "AI Engine" },
      { time: daysAgo(5), action: "Assigned to Dr. Priya Patel", actor: "Admin" },
    ],
    scoringRubric: { academic: 30, leadership: 20, financial: 26, maxAcademic: 40, maxLeadership: 30, maxFinancial: 30 },
    reviewerComments: [
      { author: "Dr. Priya Patel", text: "Good academic performance but major is not in the preferred list. Financial need is well documented.", time: daysAgo(4) },
    ],
  },
  {
    id: "APP-84924",
    applicantName: "Aisha Patel",
    email: "a.patel@caltech.edu",
    university: "Caltech",
    major: "Biomedical Engineering",
    gpa: 3.89,
    portalName: "TechCorp Future Innovators Fellowship",
    portalId: "3",
    aiScore: 92,
    aiFlag: null,
    reviewerScore: 91,
    reviewCount: 3,
    status: "awarded",
    submittedAt: daysAgo(14),
    essayExcerpt:
      "Developing affordable medical devices for resource-limited settings is my life's mission. My prototype for a low-cost pulse oximeter has been tested in clinics across rural India...",
    hasTranscript: true,
    hasLetters: true,
    demographics: { country: "India", year: "Senior", income: "$22,000" },
    eligibilityChecks: { gpa: true, major: true, residency: true, financial: true },
    activityLog: [
      { time: daysAgo(14), action: "Application submitted", actor: "System" },
      { time: daysAgo(13), action: "AI screening completed — 92% match", actor: "AI Engine" },
      { time: daysAgo(10), action: "Assigned to review committee", actor: "Admin" },
      { time: daysAgo(5), action: "Status changed to Shortlisted", actor: "Committee" },
      { time: daysAgo(2), action: "Award decision approved", actor: "Dr. Emily Watson" },
    ],
    scoringRubric: { academic: 39, leadership: 28, financial: 24, maxAcademic: 40, maxLeadership: 30, maxFinancial: 30 },
    reviewerComments: [
      { author: "Dr. Emily Watson", text: "Outstanding candidate. The pulse oximeter project demonstrates both technical excellence and social impact.", time: daysAgo(3) },
      { author: "Dr. Sarah Chen", text: "Strongest applicant in this cohort. Unanimous recommendation for award.", time: daysAgo(2) },
    ],
  },
  {
    id: "APP-84925",
    applicantName: "David Kim",
    email: "d.kim@columbia.edu",
    university: "Columbia University",
    major: "Computer Science",
    gpa: 3.21,
    portalName: "STEM Diversity Leaders Grant",
    portalId: "1",
    aiScore: 62,
    aiFlag: "GPA below minimum threshold",
    reviewerScore: null,
    reviewCount: 0,
    status: "flagged",
    submittedAt: daysAgo(2),
    essayExcerpt:
      "I am passionate about artificial intelligence and its applications in natural language processing. My projects include a chatbot for mental health support...",
    hasTranscript: true,
    hasLetters: true,
    demographics: { country: "United States", year: "Junior", income: "$68,000" },
    eligibilityChecks: { gpa: false, major: true, residency: true, financial: false },
    activityLog: [
      { time: daysAgo(2), action: "Application submitted", actor: "System" },
      { time: daysAgo(2), action: "AI screening — flagged: GPA below minimum", actor: "AI Engine" },
    ],
    scoringRubric: { academic: 0, leadership: 0, financial: 0, maxAcademic: 40, maxLeadership: 30, maxFinancial: 30 },
    reviewerComments: [],
  },
  {
    id: "APP-84926",
    applicantName: "Maria Garcia",
    email: "m.garcia@nyu.edu",
    university: "NYU",
    major: "Public Health",
    gpa: 3.67,
    portalName: "First-Generation College Scholarship",
    portalId: "2",
    aiScore: 78,
    aiFlag: null,
    reviewerScore: 72,
    reviewCount: 1,
    status: "rejected",
    submittedAt: daysAgo(10),
    essayExcerpt:
      "Community health is my calling. Working in free clinics during undergrad showed me the disparities in healthcare access for immigrant communities...",
    hasTranscript: true,
    hasLetters: false,
    demographics: { country: "Brazil", year: "Senior", income: "$35,000" },
    eligibilityChecks: { gpa: true, major: true, residency: false, financial: true },
    activityLog: [
      { time: daysAgo(10), action: "Application submitted", actor: "System" },
      { time: daysAgo(9), action: "AI screening completed — 78% match", actor: "AI Engine" },
      { time: daysAgo(6), action: "Assigned to Prof. Michael Torres", actor: "Admin" },
      { time: daysAgo(3), action: "Status changed to Rejected — residency requirement", actor: "Prof. Michael Torres" },
    ],
    scoringRubric: { academic: 28, leadership: 18, financial: 26, maxAcademic: 40, maxLeadership: 30, maxFinancial: 30 },
    reviewerComments: [
      { author: "Prof. Michael Torres", text: "Residency requirement not met. Applicant is an international student without permanent residency status.", time: daysAgo(3) },
    ],
  },
  {
    id: "APP-84927",
    applicantName: "Jordan Brooks",
    email: "j.brooks@gatech.edu",
    university: "Georgia Tech",
    major: "Mechanical Engineering",
    gpa: 3.84,
    portalName: "TechCorp Future Innovators Fellowship",
    portalId: "3",
    aiScore: 88,
    aiFlag: null,
    reviewerScore: 85,
    reviewCount: 2,
    status: "shortlisted",
    submittedAt: daysAgo(8),
    essayExcerpt:
      "Robotics and automation are transforming manufacturing. My capstone project on collaborative robots for small businesses demonstrates how advanced automation can be democratized...",
    hasTranscript: true,
    hasLetters: true,
    demographics: { country: "United States", year: "Senior", income: "$48,000" },
    eligibilityChecks: { gpa: true, major: true, residency: true, financial: true },
    activityLog: [
      { time: daysAgo(8), action: "Application submitted", actor: "System" },
      { time: daysAgo(7), action: "AI screening completed — 88% match", actor: "AI Engine" },
      { time: daysAgo(5), action: "Assigned to Dr. Emily Watson", actor: "Admin" },
      { time: daysAgo(3), action: "Status changed to Shortlisted", actor: "Dr. Emily Watson" },
    ],
    scoringRubric: { academic: 34, leadership: 24, financial: 27, maxAcademic: 40, maxLeadership: 30, maxFinancial: 30 },
    reviewerComments: [
      { author: "Dr. Emily Watson", text: "Strong engineering background. The collaborative robot project is innovative and well-executed.", time: daysAgo(3) },
    ],
  },
  {
    id: "APP-84928",
    applicantName: "Fatima Al-Hassan",
    email: "f.alhassan@umich.edu",
    university: "University of Michigan",
    major: "Computer Science",
    gpa: 3.91,
    portalName: "STEM Diversity Leaders Grant",
    portalId: "1",
    aiScore: 93,
    aiFlag: null,
    reviewerScore: null,
    reviewCount: 0,
    status: "new",
    submittedAt: daysAgo(1),
    essayExcerpt:
      "Cybersecurity is critical for national infrastructure. My research on post-quantum cryptography aims to prepare systems for the quantum computing era...",
    hasTranscript: true,
    hasLetters: true,
    demographics: { country: "United States", year: "Junior", income: "$39,000" },
    eligibilityChecks: { gpa: true, major: true, residency: true, financial: true },
    activityLog: [
      { time: daysAgo(1), action: "Application submitted", actor: "System" },
      { time: daysAgo(1), action: "AI screening completed — 93% match", actor: "AI Engine" },
    ],
    scoringRubric: { academic: 0, leadership: 0, financial: 0, maxAcademic: 40, maxLeadership: 30, maxFinancial: 30 },
    reviewerComments: [],
  },
  {
    id: "APP-84929",
    applicantName: "Carlos Rodriguez",
    email: "c.rodriguez@utexas.edu",
    university: "UT Austin",
    major: "Finance",
    gpa: 3.56,
    portalName: "First-Generation College Scholarship",
    portalId: "2",
    aiScore: 74,
    aiFlag: null,
    reviewerScore: 68,
    reviewCount: 1,
    status: "review",
    submittedAt: daysAgo(6),
    essayExcerpt:
      "Financial literacy in underserved communities is an issue I care deeply about. Growing up watching my parents struggle with debt inspired me to pursue finance and give back...",
    hasTranscript: true,
    hasLetters: false,
    demographics: { country: "United States", year: "Senior", income: "$29,000" },
    eligibilityChecks: { gpa: true, major: false, residency: true, financial: true },
    activityLog: [
      { time: daysAgo(6), action: "Application submitted", actor: "System" },
      { time: daysAgo(5), action: "AI screening completed — 74% match", actor: "AI Engine" },
      { time: daysAgo(4), action: "Assigned to Dr. Priya Patel", actor: "Admin" },
    ],
    scoringRubric: { academic: 26, leadership: 19, financial: 23, maxAcademic: 40, maxLeadership: 30, maxFinancial: 30 },
    reviewerComments: [
      { author: "Dr. Priya Patel", text: "Personal statement is compelling but major is outside preferred fields. Missing recommendation letters.", time: daysAgo(3) },
    ],
  },
  {
    id: "APP-84930",
    applicantName: "Priya Sharma",
    email: "p.sharma@purdue.edu",
    university: "Purdue University",
    major: "Aerospace Engineering",
    gpa: 3.96,
    portalName: "TechCorp Future Innovators Fellowship",
    portalId: "3",
    aiScore: 96,
    aiFlag: null,
    reviewerScore: 93,
    reviewCount: 3,
    status: "awarded",
    submittedAt: daysAgo(20),
    essayExcerpt:
      "Space exploration must become sustainable. My research on biodegradable satellite components addresses the growing problem of orbital debris while maintaining structural integrity...",
    hasTranscript: true,
    hasLetters: true,
    demographics: { country: "India", year: "Senior", income: "$34,000" },
    eligibilityChecks: { gpa: true, major: true, residency: true, financial: true },
    activityLog: [
      { time: daysAgo(20), action: "Application submitted", actor: "System" },
      { time: daysAgo(19), action: "AI screening completed — 96% match", actor: "AI Engine" },
      { time: daysAgo(15), action: "Assigned to review committee", actor: "Admin" },
      { time: daysAgo(8), action: "Status changed to Shortlisted", actor: "Committee" },
      { time: daysAgo(4), action: "Award decision approved", actor: "Dr. Emily Watson" },
    ],
    scoringRubric: { academic: 40, leadership: 27, financial: 26, maxAcademic: 40, maxLeadership: 30, maxFinancial: 30 },
    reviewerComments: [
      { author: "Dr. Emily Watson", text: "Perfect academic score. The biodegradable satellite research is genuinely groundbreaking.", time: daysAgo(6) },
      { author: "Dr. Sarah Chen", text: "Unanimous decision. This is the strongest application across all portals this cycle.", time: daysAgo(4) },
    ],
  },
  {
    id: "APP-84931",
    applicantName: "Alex Thompson",
    email: "a.thompson@ufl.edu",
    university: "University of Florida",
    major: "Nursing",
    gpa: 3.45,
    portalName: "Emergency Hardship Relief Fund",
    portalId: "4",
    aiScore: 71,
    aiFlag: null,
    reviewerScore: 65,
    reviewCount: 1,
    status: "review",
    submittedAt: daysAgo(4),
    essayExcerpt:
      "As a nursing student and single parent, I face significant financial challenges. Despite these hardships, I maintain a strong GPA and volunteer at the campus health clinic...",
    hasTranscript: true,
    hasLetters: true,
    demographics: { country: "United States", year: "Junior", income: "$18,000" },
    eligibilityChecks: { gpa: true, major: true, residency: true, financial: true },
    activityLog: [
      { time: daysAgo(4), action: "Application submitted", actor: "System" },
      { time: daysAgo(3), action: "AI screening completed — 71% match", actor: "AI Engine" },
      { time: daysAgo(2), action: "Assigned to Dr. Sarah Chen", actor: "Admin" },
    ],
    scoringRubric: { academic: 24, leadership: 15, financial: 26, maxAcademic: 40, maxLeadership: 30, maxFinancial: 30 },
    reviewerComments: [
      { author: "Dr. Sarah Chen", text: "Strong financial need demonstrated. Being a single parent while maintaining GPA shows resilience.", time: daysAgo(1) },
    ],
  },
  {
    id: "APP-84932",
    applicantName: "Nina Williams",
    email: "n.williams@emory.edu",
    university: "Emory University",
    major: "Biology",
    gpa: 3.72,
    portalName: "STEM Diversity Leaders Grant",
    portalId: "1",
    aiScore: 82,
    aiFlag: null,
    reviewerScore: null,
    reviewCount: 0,
    status: "new",
    submittedAt: daysAgo(0),
    essayExcerpt:
      "Biomedical research in infectious diseases is my passion. After COVID-19 impacted my community disproportionately, I committed to studying epidemiology and public health intervention...",
    hasTranscript: true,
    hasLetters: false,
    demographics: { country: "United States", year: "Junior", income: "$44,000" },
    eligibilityChecks: { gpa: true, major: true, residency: true, financial: true },
    activityLog: [
      { time: daysAgo(0), action: "Application submitted", actor: "System" },
      { time: daysAgo(0), action: "AI screening completed — 82% match", actor: "AI Engine" },
    ],
    scoringRubric: { academic: 0, leadership: 0, financial: 0, maxAcademic: 40, maxLeadership: 30, maxFinancial: 30 },
    reviewerComments: [],
  },
];
