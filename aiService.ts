import {
  ApplicationDraft,
  ApplicationDraftMode,
  CandidateProfile,
  DraftTone,
  SuitabilityAssessment,
  Vacancy,
} from "../types/career";

interface SuitabilityApiResponse {
  overallFitLevel: SuitabilityAssessment["overallFitLevel"];
  alignmentSummary: string;
  matchedQualifications: string[];
  missingOrGaps: string[];
  interviewFocusPoints: string[];
  error?: string;
}

interface ApplicationDraftApiResponse {
  draftTitle: string;
  content: string;
  groundedFactsUsed: string[];
  honestyCheckNote: string;
  error?: string;
}

export async function requestSuitabilityAssessment(
  candidateProfile: CandidateProfile,
  vacancy: Vacancy
): Promise<SuitabilityAssessment> {
  const response = await fetch("/api/ai/suitability", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ candidateProfile, vacancy }),
  });

  const data = (await response.json()) as SuitabilityApiResponse;
  if (!response.ok) {
    throw new Error(data.error || "Unable to complete suitability assessment.");
  }

  return {
    vacancyId: vacancy.id,
    assessedAt: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    overallFitLevel: data.overallFitLevel,
    alignmentSummary: data.alignmentSummary,
    matchedQualifications: data.matchedQualifications ?? [],
    missingOrGaps: data.missingOrGaps ?? [],
    interviewFocusPoints: data.interviewFocusPoints ?? [],
  };
}

export async function requestApplicationDraft(params: {
  candidateProfile: CandidateProfile;
  vacancy: Vacancy;
  mode: ApplicationDraftMode;
  tone: DraftTone;
  emphasisNotes: string;
}): Promise<ApplicationDraft> {
  const response = await fetch("/api/ai/application-draft", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(params),
  });

  const data = (await response.json()) as ApplicationDraftApiResponse;
  if (!response.ok) {
    throw new Error(data.error || "Unable to generate application draft.");
  }

  return {
    id: `draft-${Date.now()}`,
    vacancyId: params.vacancy.id,
    mode: params.mode,
    tone: params.tone,
    draftTitle: data.draftTitle,
    content: data.content,
    groundedFactsUsed: data.groundedFactsUsed ?? [],
    honestyCheckNote: data.honestyCheckNote ?? "",
    updatedAt: new Date().toISOString().slice(0, 10),
  };
}
