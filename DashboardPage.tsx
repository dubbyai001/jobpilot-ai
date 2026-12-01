import { useState } from "react";
import { ArrowRight, Bookmark, CheckCircle2, Circle, FileText, User } from "lucide-react";
import {
  ActivityLogEntry,
  AppRoute,
  CandidateProfile,
  TrackedApplication,
  Vacancy,
} from "../types/career";
import {
  calculateProfileCompletion,
  getRecommendedVacancies,
} from "../services/careerRepository";
import { buildPathForRoute } from "../services/router";
import { AppLink } from "../components/common/AppLink";
import { ApplicationStatusIndicator } from "../components/common/StatusLabel";

interface DashboardPageProps {
  profile: CandidateProfile;
  vacancies: Vacancy[];
  savedVacancyIds: string[];
  applications: TrackedApplication[];
  activityLog: ActivityLogEntry[];
  onNavigate: (route: AppRoute) => void;
  onSelectVacancy: (vacancyId: string) => void;
  onOpenAssistant: (vacancyId: string) => void;
}

export function DashboardPage({
  profile,
  vacancies,
  savedVacancyIds,
  applications,
  activityLog,
  onNavigate,
  onSelectVacancy,
  onOpenAssistant,
}: DashboardPageProps) {
  const [avatarFailed, setAvatarFailed] = useState(false);

  const completion = calculateProfileCompletion(profile);
  const recommended = getRecommendedVacancies(vacancies, profile, 3);

  const activeCount = applications.filter((a) => a.status !== "Archived").length;
  const interviewCount = applications.filter((a) => a.status === "Interviewing").length;
  const draftingCount = applications.filter((a) => a.status === "Drafting").length;
  const savedCount = savedVacancyIds.length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Personalised Candidate Header */}
      <section className="bg-white border border-[#E6E3DA] rounded-lg p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-5">
          {!avatarFailed ? (
            <img
              src="/src/assets/images/candidate_portrait_claire_1796134138958.jpg"
              alt={profile.fullName}
              referrerPolicy="no-referrer"
              onError={() => setAvatarFailed(true)}
              className="w-16 h-16 rounded-lg object-cover border border-[#E6E3DA] shrink-0"
            />
          ) : (
            <div className="w-16 h-16 rounded-lg bg-[#F4F2EC] border border-[#E6E3DA] flex items-center justify-center shrink-0">
              <User className="w-7 h-7 text-[#0F2342]" aria-hidden="true" />
            </div>
          )}
          <div>
            <p className="text-xs font-bold text-[#1D4ED8]">Candidate Workspace</p>
            <h1 className="text-2xl sm:text-3xl font-black text-[#0F2342] tracking-tight">
              Welcome back, {profile.fullName}
            </h1>
            <p className="text-sm text-[#475569] mt-0.5">
              {profile.headline} · {profile.location}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <AppLink
            href={buildPathForRoute("jobs")}
            onNavigate={() => onNavigate("jobs")}
            className="px-4 py-2.5 bg-[#0F2342] hover:bg-[#16325C] text-white text-sm font-bold rounded-md transition-colors whitespace-nowrap"
          >
            Discover Vacancies
          </AppLink>
          <AppLink
            href={buildPathForRoute("profile")}
            onNavigate={() => onNavigate("profile")}
            className="px-4 py-2.5 bg-white border border-[#D8D4CA] hover:bg-[#FAF9F6] text-[#0F2342] text-sm font-bold rounded-md transition-colors whitespace-nowrap"
          >
            Edit Profile
          </AppLink>
        </div>
      </section>

      {/* Application Statistics Strip */}
      <section
        aria-label="Application statistics"
        className="bg-white border border-[#E6E3DA] rounded-lg grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-[#E6E3DA]"
      >
        <div className="p-6">
          <p className="text-xs font-bold text-[#475569]">Active Applications</p>
          <p className="mt-2 text-3xl font-black text-[#0F2342] tabular-nums">
            {activeCount}
          </p>
          <p className="mt-1 text-xs text-[#64748B]">In progress across stages</p>
        </div>

        <div className="p-6">
          <p className="text-xs font-bold text-[#475569]">Interviews Scheduled</p>
          <p className="mt-2 text-3xl font-black text-[#1D4ED8] tabular-nums">
            {interviewCount}
          </p>
          <p className="mt-1 text-xs text-[#64748B]">Upcoming employer conversations</p>
        </div>

        <div className="p-6">
          <p className="text-xs font-bold text-[#475569]">Drafts in Progress</p>
          <p className="mt-2 text-3xl font-black text-[#0F2342] tabular-nums">
            {draftingCount}
          </p>
          <p className="mt-1 text-xs text-[#64748B]">Ready for final review</p>
        </div>

        <div className="p-6">
          <p className="text-xs font-bold text-[#475569]">Saved Roles</p>
          <p className="mt-2 text-3xl font-black text-[#0F2342] tabular-nums">
            {savedCount}
          </p>
          <p className="mt-1 text-xs text-[#64748B]">Bookmarked from sample directory</p>
        </div>
      </section>

      {/* Main Workspace Grid: Recommended Opportunities + Profile Completion / Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left 7 Columns: Recommended Opportunities + Active Tracker Snapshot */}
        <div className="lg:col-span-7 space-y-8">
          <section className="bg-white border border-[#E6E3DA] rounded-lg p-6">
            <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#E6E3DA]">
              <div>
                <h2 className="text-lg font-bold text-[#0F2342]">
                  Recommended Opportunities
                </h2>
                <p className="text-xs text-[#64748B] mt-0.5">
                  Matched from sample vacancies using your skills and work preferences
                </p>
              </div>
              <AppLink
                href={buildPathForRoute("jobs")}
                onNavigate={() => onNavigate("jobs")}
                className="text-xs font-bold text-[#1D4ED8] hover:underline whitespace-nowrap"
              >
                Browse all roles
              </AppLink>
            </div>

            <div className="divide-y divide-[#E6E3DA]">
              {recommended.map((vacancy) => {
                const isSaved = savedVacancyIds.includes(vacancy.id);
                return (
                  <article key={vacancy.id} className="py-5 first:pt-4 last:pb-1">
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                      <div>
                        <AppLink
                          href={buildPathForRoute("job-detail", { vacancyId: vacancy.id })}
                          onNavigate={() => onSelectVacancy(vacancy.id)}
                          className="text-left text-base font-bold text-[#0F2342] hover:text-[#1D4ED8] transition-colors"
                        >
                          {vacancy.title}
                        </AppLink>
                        <p className="mt-1 text-xs text-[#475569]">
                          {vacancy.company} · {vacancy.location} · {vacancy.arrangement} ·{" "}
                          {vacancy.employmentType}
                        </p>
                        <p className="mt-1 text-xs text-[#64748B] tabular-nums">
                          {vacancy.salaryRange} · Posted {vacancy.postedAgo}
                        </p>
                      </div>

                      {isSaved && (
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-[#1D4ED8] shrink-0">
                          <Bookmark className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                          <span>Saved</span>
                        </span>
                      )}
                    </div>

                    <p className="mt-3 text-sm text-[#475569] line-clamp-2">
                      {vacancy.overview}
                    </p>

                    <div className="mt-4 flex flex-wrap items-center gap-4">
                      <AppLink
                        href={buildPathForRoute("job-detail", { vacancyId: vacancy.id })}
                        onNavigate={() => onSelectVacancy(vacancy.id)}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F2342] hover:text-[#1D4ED8] transition-colors"
                      >
                        <span>Assess Suitability</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </AppLink>
                      <AppLink
                        href={buildPathForRoute("assistant", { assistantVacancyId: vacancy.id })}
                        onNavigate={() => onOpenAssistant(vacancy.id)}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1D4ED8] hover:text-[#0F2342] transition-colors"
                      >
                        <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Draft Application</span>
                      </AppLink>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>

          {/* Compact Pipeline Snapshot */}
          <section className="bg-white border border-[#E6E3DA] rounded-lg p-6">
            <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#E6E3DA]">
              <h2 className="text-lg font-bold text-[#0F2342]">Current Applications</h2>
              <AppLink
                href={buildPathForRoute("tracker")}
                onNavigate={() => onNavigate("tracker")}
                className="text-xs font-bold text-[#1D4ED8] hover:underline whitespace-nowrap"
              >
                Open Tracker
              </AppLink>
            </div>

            <div className="divide-y divide-[#E6E3DA]">
              {applications.slice(0, 3).map((app) => (
                <div
                  key={app.id}
                  className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div>
                    <p className="text-sm font-bold text-[#0F2342]">{app.roleTitle}</p>
                    <p className="text-xs text-[#475569] mt-0.5">
                      {app.company} · Updated{" "}
                      <span className="tabular-nums">{app.updatedAt}</span>
                    </p>
                  </div>
                  <ApplicationStatusIndicator status={app.status} />
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Right 5 Columns: Profile Completion + Recent Activity */}
        <div className="lg:col-span-5 space-y-8">
          <section className="bg-white border border-[#E6E3DA] rounded-lg p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-lg font-bold text-[#0F2342]">Profile Completion</h2>
                <p className="text-xs text-[#64748B] mt-0.5">
                  A complete profile improves suitability accuracy and CV grounding
                </p>
              </div>
              <span className="text-xl font-black text-[#0F2342] tabular-nums">
                {completion.percentage}%
              </span>
            </div>

            <div
              className="mt-4 w-full h-2 bg-[#F4F2EC] rounded-full overflow-hidden"
              role="progressbar"
              aria-valuenow={completion.percentage}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Profile completion percentage"
            >
              <div
                className="h-full bg-[#1D4ED8] transition-all duration-200"
                style={{ width: `${completion.percentage}%` }}
              />
            </div>

            <ul className="mt-5 space-y-2.5">
              {completion.checks.map((item) => (
                <li
                  key={item.label}
                  className="flex items-center justify-between gap-3 text-xs"
                >
                  <span className="flex items-center gap-2 text-[#0F2342]">
                    {item.complete ? (
                      <CheckCircle2
                        className="w-4 h-4 text-[#16A34A] shrink-0"
                        aria-hidden="true"
                      />
                    ) : (
                      <Circle
                        className="w-4 h-4 text-[#94A3B8] shrink-0"
                        aria-hidden="true"
                      />
                    )}
                    <span className={item.complete ? "text-[#0F2342]" : "text-[#475569]"}>
                      {item.label}
                    </span>
                  </span>
                  <span className="text-[#64748B] shrink-0">{item.sectionHint}</span>
                </li>
              ))}
            </ul>

            <AppLink
              href={buildPathForRoute("profile")}
              onNavigate={() => onNavigate("profile")}
              className="mt-6 block text-center w-full py-2.5 px-4 bg-[#FAF9F6] hover:bg-[#F4F2EC] border border-[#D8D4CA] text-[#0F2342] text-sm font-bold rounded-md transition-colors"
            >
              Manage Profile Details
            </AppLink>
          </section>

          <section className="bg-white border border-[#E6E3DA] rounded-lg p-6">
            <h2 className="text-lg font-bold text-[#0F2342] pb-4 border-b border-[#E6E3DA]">
              Recent Activity
            </h2>

            <ul className="divide-y divide-[#E6E3DA]">
              {activityLog.slice(0, 5).map((entry) => (
                <li key={entry.id} className="py-3.5 first:pt-3 last:pb-0">
                  <p className="text-sm font-bold text-[#0F2342]">{entry.action}</p>
                  <p className="text-xs text-[#475569] mt-0.5">{entry.detail}</p>
                  <p className="text-xs text-[#64748B] mt-1 tabular-nums">
                    {entry.timestamp}
                  </p>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
