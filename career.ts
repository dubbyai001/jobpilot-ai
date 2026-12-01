export type AppRoute =
  | "landing"
  | "dashboard"
  | "profile"
  | "jobs"
  | "job-detail"
  | "assistant"
  | "tracker";

export type EmploymentType = "Full-time" | "Contract" | "Part-time";
export type WorkArrangement = "Remote" | "Hybrid" | "On-site";
export type JobCategory =
  | "Product & Operations"
  | "Software Engineering"
  | "Design & Research"
  | "Data & Analytics"
  | "People & Talent";

export interface WorkExperience {
  id: string;
  roleTitle: string;
  company: string;
  location: string;
  startDate: string;
  endDate: string;
  isCurrent: boolean;
  summary: string;
  highlights: string[];
}

export interface EducationEntry {
  id: string;
  degree: string;
  institution: string;
  yearCompleted: string;
  notes?: string;
}

export interface CareerPreferences {
  desiredRoles: string[];
  preferredLocations: string[];
  workArrangements: WorkArrangement[];
  employmentTypes: EmploymentType[];
  minimumSalary: string;
  noticePeriod: string;
}

export interface CandidateProfile {
  fullName: string;
  headline: string;
  location: string;
  email: string;
  phone: string;
  linkedinUrl: string;
  summary: string;
  skills: string[];
  experience: WorkExperience[];
  education: EducationEntry[];
  preferences: CareerPreferences;
}

export interface Vacancy {
  id: string;
  title: string;
  company: string;
  companyIndustry: string;
  location: string;
  arrangement: WorkArrangement;
  employmentType: EmploymentType;
  category: JobCategory;
  salaryRange: string;
  postedAgo: string;
  overview: string;
  responsibilities: string[];
  requiredQualifications: string[];
  preferredQualifications: string[];
  keySkills: string[];
  isSampleListing: true;
}

export type FitLevel = "Strong Match" | "Good Match" | "Partial Match" | "Stretch Role";

export interface SuitabilityAssessment {
  vacancyId: string;
  assessedAt: string;
  overallFitLevel: FitLevel;
  alignmentSummary: string;
  matchedQualifications: string[];
  missingOrGaps: string[];
  interviewFocusPoints: string[];
}

export type ApplicationDraftMode = "cv-summary" | "cover-letter";
export type DraftTone = "Measured & Executive" | "Warm & Collaborative" | "Concise & Direct";

export interface ApplicationDraft {
  id: string;
  vacancyId: string;
  mode: ApplicationDraftMode;
  tone: DraftTone;
  draftTitle: string;
  content: string;
  groundedFactsUsed: string[];
  honestyCheckNote: string;
  updatedAt: string;
}

export type ApplicationStatus =
  | "Drafting"
  | "Applied"
  | "Interviewing"
  | "Offer"
  | "Archived";

export interface TrackedApplication {
  id: string;
  vacancyId: string | null;
  roleTitle: string;
  company: string;
  location: string;
  status: ApplicationStatus;
  appliedDate: string;
  nextStep: string;
  notes: string;
  savedDraftId?: string;
  updatedAt: string;
}

export interface ActivityLogEntry {
  id: string;
  action: string;
  detail: string;
  timestamp: string;
  routeTarget?: AppRoute;
  vacancyId?: string;
}

export interface JobFilterState {
  query: string;
  location: string;
  employmentType: EmploymentType | "All";
  category: JobCategory | "All";
  remoteOnly: boolean;
}
