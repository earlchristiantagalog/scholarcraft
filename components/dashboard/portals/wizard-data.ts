export type WizardStep = 1 | 2 | 3 | 4;

export type FieldType = "short_text" | "long_text" | "multiple_choice" | "file_upload" | "date";

export interface CustomField {
  id: string;
  label: string;
  type: FieldType;
  required: boolean;
  anonymize: boolean;
  options?: string[];
}

export interface EligibilityRule {
  id: string;
  field: string;
  operator: string;
  value: string;
}

export interface WizardData {
  step1: {
    name: string;
    category: string;
    slug: string;
    description: string;
    logoUrl: string;
    primaryColor: string;
  };
  step2: {
    minGpaEnabled: boolean;
    minGpa: string;
    targetMajors: string[];
    residency: string;
    financialNeedEnabled: boolean;
    incomeCeiling: string;
    customRules: EligibilityRule[];
  };
  step3: {
    basicInfo: boolean;
    transcripts: boolean;
    statementEnabled: boolean;
    statementWordLimit: string;
    recommendationsEnabled: boolean;
    recommendationCount: string;
    customFields: CustomField[];
  };
  step4: {
    totalBudget: string;
    awardPerStudent: string;
    applicationCap: string;
    openingDate: string;
    closingDate: string;
    reviewDeadline: string;
    assignedReviewers: string[];
    scoringRubric: string;
  };
}

export const INITIAL_WIZARD_DATA: WizardData = {
  step1: {
    name: "",
    category: "",
    slug: "",
    description: "",
    logoUrl: "",
    primaryColor: "#10B981",
  },
  step2: {
    minGpaEnabled: false,
    minGpa: "3.0",
    targetMajors: [],
    residency: "",
    financialNeedEnabled: false,
    incomeCeiling: "",
    customRules: [],
  },
  step3: {
    basicInfo: true,
    transcripts: true,
    statementEnabled: true,
    statementWordLimit: "500",
    recommendationsEnabled: true,
    recommendationCount: "2",
    customFields: [],
  },
  step4: {
    totalBudget: "",
    awardPerStudent: "",
    applicationCap: "",
    openingDate: "",
    closingDate: "",
    reviewDeadline: "",
    assignedReviewers: [],
    scoringRubric: "standard",
  },
};

export const CATEGORIES = [
  "Merit-Based",
  "Need-Based",
  "Corporate CSR",
  "Research Fellowship",
  "Emergency Relief",
];

export const MAJOR_OPTIONS = [
  "Computer Science",
  "Engineering",
  "Business",
  "Health Sciences",
  "Liberal Arts",
  "Natural Sciences",
  "Education",
  "Law",
  "Arts & Design",
  "Mathematics",
];

export const COUNTRY_OPTIONS = [
  "United States",
  "Canada",
  "United Kingdom",
  "India",
  "Nigeria",
  "Brazil",
  "Germany",
  "Australia",
  "Japan",
  "Global (No Restriction)",
];

export const MOCK_REVIEWERS = [
  { id: "1", name: "Dr. Sarah Chen", email: "schen@university.edu" },
  { id: "2", name: "Prof. James Miller", email: "jmiller@university.edu" },
  { id: "3", name: "Dr. Priya Patel", email: "ppatel@university.edu" },
  { id: "4", name: "Prof. Michael Torres", email: "mtorres@university.edu" },
  { id: "5", name: "Dr. Emily Watson", email: "ewatson@university.edu" },
];

export const RUBRIC_OPTIONS = [
  { value: "standard", label: "Standard 100-pt Scale" },
  { value: "passfail", label: "Pass / Fail" },
  { value: "custom", label: "Custom Weighted Matrix" },
];

export const STEP_LABELS: { step: WizardStep; label: string }[] = [
  { step: 1, label: "Program Details" },
  { step: 2, label: "Eligibility & Logic" },
  { step: 3, label: "Form Fields & Requirements" },
  { step: 4, label: "Funding & Reviewers" },
];
