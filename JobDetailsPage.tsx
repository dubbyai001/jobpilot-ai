import { useState } from "react";
import {
  AlertCircle,
  ArrowLeft,
  Bookmark,
  Check,
  CheckCircle2,
  ClipboardList,
  FileText,
  HelpCircle,
  Loader2,
  RefreshCw,
} from "lucide-react";
import {
  CandidateProfile,
  SuitabilityAssessment,
  TrackedApplication,
  Vacancy,
} from "../types/career";
import { requestSuitabilityAssessment } from "../services/aiService";
import { buildPathForRoute } from "../services/router";
import { AppLink } from "../components/common/AppLink";
import { FitLevelIndicator } from "../components/common/StatusLabel";

interface JobDetailsPageProps {
  vacancy: Vacancy;
  profile: CandidateProfile;
  isSaved: boolean;
  existingTrackedApp?: TrackedApplication;
  cachedAssessment?: SuitabilityAssessment;
  onBack: () => void;
  onToggleSave: (vacancyId: string) => void;
  onSaveAssessment: (assessment: SuitabilityAssessment) => void;
  onTrackApplication: (vacancy: Vacancy) => void;
  onOpenAssistant: (vacancyId: string) => void;
  onGoToTracker: () => void;
}

export function JobDetailsPage({
  vacancy,
  profile,
  isSaved,
  existingTrackedApp,
  cachedAssessment,
  onBack,
  onToggleSave,
  onSaveAssessment,
  onTrackApplication,
  onOpenAssistant,
  onGoToTracker,
}: JobDetailsPageProps) {
  const [assessment, setAssessment] = useState<SuitabilityAssessment | undefined>(
    cachedAssessment
  );
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleRunAssessment = async () => {
    setLoading(true);
    setErrorMsg(null);
    try {
      const result = await requestSuitabilityAssessment(profile, vacancy);
      setAssessment(result);
      onSaveAssessment(result);
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : "Unable to complete suitability assessment right now."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div>
        <AppLink
          href={buildPathForRoute("jobs")}
          onNavigate={onBack}
          className="inline-flex items-center gap-2 text-sm font-bold text-[#475569] hover:text-[#0F2342] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to Discover Jobs</span>
        </AppLink>
      </div>

      {/* Vacancy Header */}
      <section className="bg-white border border-[#E6E3DA] rounded-lg p-6 sm:p-8">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
          <div className="space-y-2 max-w-3xl">
            <p className="text-xs font-bold text-[#1D4ED8]">
              {vacancy.category} · Sample Vacancy
            </p>
            <h1 className="text-2xl sm:text-3xl font-black text-[#0F2342] tracking-tight">
              {vacancy.title}
            </h1>
            <p className="text-sm text-[#475569]">
              <span className="font-bold text-[#0F2342]">{vacancy.company}</span>
              {" · "}
              {vacancy.companyIndustry}
              {" · "}
              {vacancy.location}
              {" · "}
              {vacancy.arrangement}
              {" · "}
              {vacancy.employmentType}
            </p>
            <p className="text-sm font-bold text-[#0F2342] tabular-nums pt-1">
              {vacancy.salaryRange}{" "}
              <span className="font-normal text-[#64748B]">
                · Posted {vacancy.postedAgo}
              </span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onToggleSave(vacancy.id)}
              className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-md border text-sm font-bold transition-colors cursor-pointer ${
                isSaved
                  ? "bg-[#EFF6FF] border-[#BFDBFE] text-[#1D4ED8]"
                  : "bg-white border-[#D8D4CA] text-[#0F2342] hover:bg-[#FAF9F6]"
              }`}
            >
              <Bookmark
                className={`w-4 h-4 ${isSaved ? "fill-current" : ""}`}
                aria-hidden="true"
              />
              <span>{isSaved ? "Saved" : "Save Role"}</span>
            </button>

            {existingTrackedApp ? (
              <AppLink
                href={buildPathForRoute("tracker")}
                onNavigate={onGoToTracker}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-md border border-[#D8D4CA] bg-[#FAF9F6] hover:bg-[#F4F2EC] text-[#0F2342] text-sm font-bold transition-colors"
              >
                <Check className="w-4 h-4 text-[#16A34A]" aria-hidden="true" />
                <span>Tracked ({existingTrackedApp.status})</span>
              </AppLink>
            ) : (
              <button
                type="button"
                onClick={() => onTrackApplication(vacancy)}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-md border border-[#D8D4CA] bg-white hover:bg-[#FAF9F6] text-[#0F2342] text-sm font-bold transition-colors cursor-pointer"
              >
                <ClipboardList className="w-4 h-4" aria-hidden="true" />
                <span>Track Application</span>
              </button>
            )}

            <AppLink
              href={buildPathForRoute("assistant", { assistantVacancyId: vacancy.id })}
              onNavigate={() => onOpenAssistant(vacancy.id)}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-md bg-[#0F2342] hover:bg-[#16325C] text-white text-sm font-bold transition-colors"
            >
              <FileText className="w-4 h-4" aria-hidden="true" />
              <span>Prepare Application</span>
            </AppLink>
          </div>
        </div>
      </section>

      {/* Main Content Split: Specification (7 cols) + AI Suitability Assessment (5 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 bg-white border border-[#E6E3DA] rounded-lg p-6 sm:p-8 space-y-8">
          <div>
            <h2 className="text-lg font-bold text-[#0F2342]">Role Overview</h2>
            <p className="mt-3 text-sm text-[#334155] leading-relaxed">
              {vacancy.overview}
            </p>
          </div>

          <div className="pt-6 border-t border-[#E6E3DA]">
            <h2 className="text-lg font-bold text-[#0F2342]">Key Responsibilities</h2>
            <ul className="mt-3 space-y-2.5 list-disc list-inside text-sm text-[#334155]">
              {vacancy.responsibilities.map((item, idx) => (
                <li key={idx} className="leading-relaxed">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-6 border-t border-[#E6E3DA]">
            <h2 className="text-lg font-bold text-[#0F2342]">Required Qualifications</h2>
            <ul className="mt-3 space-y-2.5 list-disc list-inside text-sm text-[#334155]">
              {vacancy.requiredQualifications.map((item, idx) => (
                <li key={idx} className="leading-relaxed">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-6 border-t border-[#E6E3DA]">
            <h2 className="text-lg font-bold text-[#0F2342]">Preferred Criteria</h2>
            <ul className="mt-3 space-y-2.5 list-disc list-inside text-sm text-[#475569]">
              {vacancy.preferredQualifications.map((item, idx) => (
                <li key={idx} className="leading-relaxed">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-6 border-t border-[#E6E3DA]">
            <p className="text-xs text-[#64748B]">
              Focus areas: {vacancy.keySkills.join(" · ")}
            </p>
          </div>
        </div>

        {/* AI Suitability Assessment */}
        <aside className="lg:col-span-5 bg-white border border-[#E6E3DA] rounded-lg p-6 sm:p-8 space-y-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs font-bold text-[#1D4ED8]">
                Gemini Suitability Evaluation
              </p>
              <h2 className="text-lg font-bold text-[#0F2342] mt-0.5">
                Role Alignment Review
              </h2>
            </div>
            {assessment && <FitLevelIndicator level={assessment.overallFitLevel} />}
          </div>

          <p className="text-xs text-[#475569] leading-relaxed">
            Compares <span className="font-bold text-[#0F2342]">{profile.fullName}</span>'s
            verified profile directly against this vacancy specification without inventing
            qualifications.
          </p>

          {!assessment && !loading && (
            <div className="bg-[#FAF9F6] border border-[#E6E3DA] rounded-md p-5 space-y-4">
              <p className="text-sm text-[#334155] leading-relaxed">
                Run an objective suitability check to inspect verified qualification matches,
                honest requirement gaps, and recommended interview talking points.
              </p>
              <button
                type="button"
                onClick={handleRunAssessment}
                className="w-full py-2.5 px-4 bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-sm font-bold rounded-md transition-colors cursor-pointer"
              >
                Assess My Suitability
              </button>
            </div>
          )}

          {loading && (
            <div
              className="bg-[#FAF9F6] border border-[#E6E3DA] rounded-md p-6 space-y-3"
              aria-live="polite"
            >
              <div className="flex items-center gap-2 text-sm font-bold text-[#0F2342]">
                <Loader2 className="w-4 h-4 animate-spin text-[#1D4ED8]" aria-hidden="true" />
                <span>Evaluating profile against vacancy requirements…</span>
              </div>
              <div className="space-y-2 pt-2">
                <div className="h-3 bg-[#E6E3DA] rounded w-full animate-pulse" />
                <div className="h-3 bg-[#E6E3DA] rounded w-5/6 animate-pulse" />
                <div className="h-3 bg-[#E6E3DA] rounded w-4/6 animate-pulse" />
              </div>
            </div>
          )}

          {errorMsg && (
            <div
              role="alert"
              className="bg-[#FEF2F2] border border-[#FECACA] rounded-md p-4 space-y-3"
            >
              <div className="flex items-start gap-2.5 text-sm text-[#991B1B]">
                <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-bold">Assessment could not be completed</p>
                  <p className="text-xs mt-1">{errorMsg}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={handleRunAssessment}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#991B1B] underline cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Try again</span>
              </button>
            </div>
          )}

          {assessment && !loading && (
            <div className="space-y-6 pt-2">
              <div className="bg-[#FAF9F6] border border-[#E6E3DA] rounded-md p-4">
                <p className="text-sm text-[#0F2342] leading-relaxed">
                  {assessment.alignmentSummary}
                </p>
                <p className="text-xs text-[#64748B] mt-2 tabular-nums">
                  Evaluated at {assessment.assessedAt}
                </p>
              </div>

              <div className="space-y-2.5">
                <h3 className="text-xs font-bold text-[#0F2342] uppercase tracking-wider">
                  Verified Matches
                </h3>
                <ul className="space-y-2">
                  {assessment.matchedQualifications.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-[#334155]">
                      <CheckCircle2
                        className="w-4 h-4 text-[#16A34A] mt-0.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-2.5 pt-4 border-t border-[#E6E3DA]">
                <h3 className="text-xs font-bold text-[#0F2342] uppercase tracking-wider">
                  Honest Gaps &amp; Considerations
                </h3>
                <ul className="space-y-2">
                  {assessment.missingOrGaps.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-[#334155]">
                      <HelpCircle
                        className="w-4 h-4 text-[#D97706] mt-0.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-2.5 pt-4 border-t border-[#E6E3DA]">
                <h3 className="text-xs font-bold text-[#0F2342] uppercase tracking-wider">
                  Interview Preparation Points
                </h3>
                <ul className="space-y-1.5 list-disc list-inside text-sm text-[#334155]">
                  {assessment.interviewFocusPoints.map((point, idx) => (
                    <li key={idx}>{point}</li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-[#E6E3DA] flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={handleRunAssessment}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#475569] hover:text-[#0F2342] cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Re-run evaluation</span>
                </button>
                <AppLink
                  href={buildPathForRoute("assistant", { assistantVacancyId: vacancy.id })}
                  onNavigate={() => onOpenAssistant(vacancy.id)}
                  className="px-4 py-2 bg-[#0F2342] hover:bg-[#16325C] text-white text-xs font-bold rounded-md transition-colors"
                >
                  Draft Tailored Materials
                </AppLink>
              </div>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
