import {
  ActivityLogEntry,
  ApplicationDraft,
  ApplicationStatus,
  CandidateProfile,
  JobFilterState,
  SuitabilityAssessment,
  TrackedApplication,
  Vacancy,
} from "../types/career";
import {
  INITIAL_ACTIVITY_LOG,
  INITIAL_CANDIDATE_PROFILE,
  INITIAL_DRAFTS,
  INITIAL_TRACKED_APPLICATIONS,
  SAMPLE_VACANCIES,
} from "../data/sampleData";

/**
 * Abstracted repository contract so an external REST / n8n backend
 * can be connected later without modifying UI components.
 */
export interface CareerDataProvider {
  getProfile(): CandidateProfile;
  saveProfile(profile: CandidateProfile): CandidateProfile;
  listVacancies(): Vacancy[];
  getVacancyById(id: string): Vacancy | undefined;
  listSavedVacancyIds(): string[];
  toggleSavedVacancy(vacancyId: string): string[];
  listTrackedApplications(): TrackedApplication[];
  upsertTrackedApplication(app: TrackedApplication): TrackedApplication[];
  updateApplicationStatus(id: string, status: ApplicationStatus): TrackedApplication[];
  deleteTrackedApplication(id: string): TrackedApplication[];
  listDrafts(): ApplicationDraft[];
  saveDraft(draft: ApplicationDraft): ApplicationDraft[];
  getCachedAssessment(vacancyId: string): SuitabilityAssessment | undefined;
  saveAssessment(assessment: SuitabilityAssessment): void;
  listActivity(): ActivityLogEntry[];
  appendActivity(entry: Omit<ActivityLogEntry, "id" | "timestamp">): ActivityLogEntry[];
}

export class LocalCareerRepository implements CareerDataProvider {
  private profile: CandidateProfile;
  private vacancies: Vacancy[];
  private savedVacancyIds: string[];
  private trackedApplications: TrackedApplication[];
  private drafts: ApplicationDraft[];
  private assessments: Map<string, SuitabilityAssessment>;
  private activityLog: ActivityLogEntry[];

  constructor() {
    this.profile = structuredClone(INITIAL_CANDIDATE_PROFILE);
    this.vacancies = structuredClone(SAMPLE_VACANCIES);
    this.savedVacancyIds = ["vac-101", "vac-102", "vac-106"];
    this.trackedApplications = structuredClone(INITIAL_TRACKED_APPLICATIONS);
    this.drafts = structuredClone(INITIAL_DRAFTS);
    this.assessments = new Map();
    this.activityLog = structuredClone(INITIAL_ACTIVITY_LOG);
  }

  getProfile(): CandidateProfile {
    return this.profile;
  }

  saveProfile(profile: CandidateProfile): CandidateProfile {
    this.profile = structuredClone(profile);
    return this.profile;
  }

  listVacancies(): Vacancy[] {
    return this.vacancies;
  }

  getVacancyById(id: string): Vacancy | undefined {
    return this.vacancies.find((v) => v.id === id);
  }

  listSavedVacancyIds(): string[] {
    return this.savedVacancyIds;
  }

  toggleSavedVacancy(vacancyId: string): string[] {
    if (this.savedVacancyIds.includes(vacancyId)) {
      this.savedVacancyIds = this.savedVacancyIds.filter((id) => id !== vacancyId);
    } else {
      this.savedVacancyIds = [vacancyId, ...this.savedVacancyIds];
    }
    return this.savedVacancyIds;
  }

  listTrackedApplications(): TrackedApplication[] {
    return this.trackedApplications;
  }

  upsertTrackedApplication(app: TrackedApplication): TrackedApplication[] {
    const idx = this.trackedApplications.findIndex((item) => item.id === app.id);
    if (idx >= 0) {
      this.trackedApplications = this.trackedApplications.map((item, i) =>
        i === idx ? app : item
      );
    } else {
      this.trackedApplications = [app, ...this.trackedApplications];
    }
    return this.trackedApplications;
  }

  updateApplicationStatus(id: string, status: ApplicationStatus): TrackedApplication[] {
    const today = new Date().toISOString().slice(0, 10);
    this.trackedApplications = this.trackedApplications.map((item) =>
      item.id === id ? { ...item, status, updatedAt: today } : item
    );
    return this.trackedApplications;
  }

  deleteTrackedApplication(id: string): TrackedApplication[] {
    this.trackedApplications = this.trackedApplications.filter((item) => item.id !== id);
    return this.trackedApplications;
  }

  listDrafts(): ApplicationDraft[] {
    return this.drafts;
  }

  saveDraft(draft: ApplicationDraft): ApplicationDraft[] {
    const idx = this.drafts.findIndex((d) => d.id === draft.id);
    if (idx >= 0) {
      this.drafts = this.drafts.map((d, i) => (i === idx ? draft : d));
    } else {
      this.drafts = [draft, ...this.drafts];
    }
    return this.drafts;
  }

  getCachedAssessment(vacancyId: string): SuitabilityAssessment | undefined {
    return this.assessments.get(vacancyId);
  }

  saveAssessment(assessment: SuitabilityAssessment): void {
    this.assessments.set(assessment.vacancyId, assessment);
  }

  listActivity(): ActivityLogEntry[] {
    return this.activityLog;
  }

  appendActivity(entry: Omit<ActivityLogEntry, "id" | "timestamp">): ActivityLogEntry[] {
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, "0");
    const mins = String(now.getMinutes()).padStart(2, "0");
    const newEntry: ActivityLogEntry = {
      ...entry,
      id: `act-${Date.now()}`,
      timestamp: `Just now · ${hours}:${mins}`,
    };
    this.activityLog = [newEntry, ...this.activityLog].slice(0, 12);
    return this.activityLog;
  }
}

export interface ProfileCompletionResult {
  percentage: number;
  completedSections: number;
  totalSections: number;
  checks: { label: string; complete: boolean; sectionHint: string }[];
}

export function calculateProfileCompletion(profile: CandidateProfile): ProfileCompletionResult {
  const checks = [
    {
      label: "Core contact details & headline",
      complete: Boolean(profile.fullName.trim() && profile.headline.trim() && profile.email.trim()),
      sectionHint: "Basic Info",
    },
    {
      label: "Professional summary (40+ characters)",
      complete: profile.summary.trim().length >= 40,
      sectionHint: "Summary",
    },
    {
      label: "At least 5 verified skills",
      complete: profile.skills.length >= 5,
      sectionHint: "Skills",
    },
    {
      label: "Work experience history",
      complete: profile.experience.length >= 1,
      sectionHint: "Experience",
    },
    {
      label: "Education or certification record",
      complete: profile.education.length >= 1,
      sectionHint: "Education",
    },
    {
      label: "Target roles & work preferences",
      complete:
        profile.preferences.desiredRoles.length >= 1 &&
        profile.preferences.workArrangements.length >= 1,
      sectionHint: "Preferences",
    },
  ];

  const completedSections = checks.filter((c) => c.complete).length;
  const totalSections = checks.length;
  const percentage = Math.round((completedSections / totalSections) * 100);

  return {
    percentage,
    completedSections,
    totalSections,
    checks,
  };
}

export function filterVacancies(vacancies: Vacancy[], filters: JobFilterState): Vacancy[] {
  const q = filters.query.trim().toLowerCase();
  const loc = filters.location.trim().toLowerCase();

  return vacancies.filter((vacancy) => {
    if (filters.remoteOnly && vacancy.arrangement !== "Remote") {
      return false;
    }
    if (filters.employmentType !== "All" && vacancy.employmentType !== filters.employmentType) {
      return false;
    }
    if (filters.category !== "All" && vacancy.category !== filters.category) {
      return false;
    }
    if (loc && loc !== "all locations") {
      const matchesLoc =
        vacancy.location.toLowerCase().includes(loc) ||
        (loc === "remote" && vacancy.arrangement === "Remote");
      if (!matchesLoc) return false;
    }
    if (q) {
      const haystack = [
        vacancy.title,
        vacancy.company,
        vacancy.companyIndustry,
        vacancy.overview,
        vacancy.category,
        ...vacancy.keySkills,
      ]
        .join(" ")
        .toLowerCase();
      if (!haystack.includes(q)) return false;
    }
    return true;
  });
}

export function getRecommendedVacancies(
  vacancies: Vacancy[],
  profile: CandidateProfile,
  limit = 3
): Vacancy[] {
  const skillSet = new Set(profile.skills.map((s) => s.toLowerCase()));
  const roleTokens = profile.preferences.desiredRoles
    .join(" ")
    .toLowerCase()
    .split(/\s+/)
    .filter((w) => w.length > 3);

  return [...vacancies]
    .map((vacancy) => {
      let score = 0;
      vacancy.keySkills.forEach((skill) => {
        if (skillSet.has(skill.toLowerCase())) score += 3;
      });
      if (profile.preferences.workArrangements.includes(vacancy.arrangement)) {
        score += 2;
      }
      if (profile.preferences.employmentTypes.includes(vacancy.employmentType)) {
        score += 2;
      }
      const titleLower = vacancy.title.toLowerCase();
      roleTokens.forEach((token) => {
        if (titleLower.includes(token)) score += 1;
      });
      return { vacancy, score };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((entry) => entry.vacancy);
}

export const careerRepository = new LocalCareerRepository();
