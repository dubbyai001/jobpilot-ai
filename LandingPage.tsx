import { FormEvent, useState } from "react";
import { ArrowRight, Briefcase, Check, MapPin, Search } from "lucide-react";
import { AppRoute, JobFilterState, Vacancy } from "../types/career";
import { buildPathForRoute } from "../services/router";
import { AppLink } from "../components/common/AppLink";

interface LandingPageProps {
  sampleVacancies: Vacancy[];
  onNavigate: (route: AppRoute) => void;
  onSearchJobs: (filters: Partial<JobFilterState>) => void;
  onSelectVacancy: (vacancyId: string) => void;
}

export function LandingPage({
  sampleVacancies,
  onNavigate,
  onSearchJobs,
  onSelectVacancy,
}: LandingPageProps) {
  const [query, setQuery] = useState("");
  const [location, setLocation] = useState("");
  const [remoteOnly, setRemoteOnly] = useState(false);
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  const handleHeroSearch = (e: FormEvent) => {
    e.preventDefault();
    onSearchJobs({
      query,
      location,
      remoteOnly,
    });
  };

  const featuredRoles = sampleVacancies.slice(0, 3);

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-white border-b border-[#E6E3DA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left Dominant Content */}
            <div className="lg:col-span-7 flex flex-col justify-center">
              <p className="text-xs font-bold tracking-wide text-[#1D4ED8] mb-3">
                Career Management &amp; Recruitment Platform
              </p>
              <h1
                className="font-black text-[#0F2342] tracking-tight leading-[1.12] max-w-2xl"
                style={{ fontSize: "clamp(2.25rem, 4vw, 3.5rem)" }}
              >
                Career clarity for thoughtful job seekers.
              </h1>
              <p className="mt-5 text-lg text-[#475569] leading-relaxed max-w-xl">
                Discover relevant roles, evaluate how your verified background aligns with
                each specification, and prepare truthful CVs and cover letters in one calm
                workspace.
              </p>

              {/* Prominent Job-Search Bar */}
              <form
                onSubmit={handleHeroSearch}
                className="mt-8 bg-[#FAF9F6] border border-[#E6E3DA] rounded-lg p-3 sm:p-4"
              >
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                  <div className="sm:col-span-5 relative">
                    <Search
                      className="w-4 h-4 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                      aria-hidden="true"
                    />
                    <label htmlFor="hero-job-query" className="sr-only">
                      Role title, skill, or company
                    </label>
                    <input
                      id="hero-job-query"
                      type="text"
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      placeholder="Role, skill, or company"
                      className="w-full h-11 pl-9 pr-3 bg-white border border-[#D8D4CA] rounded-md text-sm text-[#0F2342] placeholder:text-[#64748B] focus:outline-none focus:border-[#1D4ED8]"
                    />
                  </div>

                  <div className="sm:col-span-4 relative">
                    <MapPin
                      className="w-4 h-4 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                      aria-hidden="true"
                    />
                    <label htmlFor="hero-job-location" className="sr-only">
                      Location
                    </label>
                    <input
                      id="hero-job-location"
                      type="text"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder="London, Manchester, Remote"
                      className="w-full h-11 pl-9 pr-3 bg-white border border-[#D8D4CA] rounded-md text-sm text-[#0F2342] placeholder:text-[#64748B] focus:outline-none focus:border-[#1D4ED8]"
                    />
                  </div>

                  <div className="sm:col-span-3">
                    <button
                      type="submit"
                      className="w-full h-11 px-4 bg-[#0F2342] hover:bg-[#16325C] text-white text-sm font-bold rounded-md transition-colors whitespace-nowrap cursor-pointer"
                    >
                      Search Roles
                    </button>
                  </div>
                </div>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-3 text-xs text-[#475569]">
                  <label className="inline-flex items-center gap-2 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={remoteOnly}
                      onChange={(e) => setRemoteOnly(e.target.checked)}
                      className="w-4 h-4 rounded border-[#CBD5E1] text-[#1D4ED8] focus:ring-[#1D4ED8]"
                    />
                    <span className="font-bold text-[#0F2342]">Remote opportunities only</span>
                  </label>
                  <span>Sample vacancy directory for prototype demonstration</span>
                </div>
              </form>

              <div className="mt-6 flex flex-wrap items-center gap-6">
                <AppLink
                  href={buildPathForRoute("dashboard")}
                  onNavigate={() => onNavigate("dashboard")}
                  className="inline-flex items-center gap-2 text-sm font-bold text-[#1D4ED8] hover:text-[#0F2342] transition-colors"
                >
                  <span>Open Candidate Dashboard</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </AppLink>
                <AppLink
                  href={buildPathForRoute("assistant")}
                  onNavigate={() => onNavigate("assistant")}
                  className="text-sm font-bold text-[#475569] hover:text-[#0F2342] transition-colors"
                >
                  Prepare CV &amp; Cover Letter
                </AppLink>
              </div>
            </div>

            {/* Right Editorial Image */}
            <div className="lg:col-span-5">
              {!heroImgFailed ? (
                <div className="h-full min-h-[280px] lg:min-h-[420px] rounded-lg overflow-hidden border border-[#E6E3DA] bg-[#F4F2EC]">
                  <img
                    src="/src/assets/images/hero_career_study_1796134139686.jpg"
                    alt="Candidate reviewing role specifications and application notes at a sunlit desk"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgFailed(true)}
                    className="w-full h-full object-cover"
                  />
                </div>
              ) : (
                <div className="h-full min-h-[280px] lg:min-h-[420px] rounded-lg border border-[#E6E3DA] bg-[#F4F2EC] flex flex-col items-center justify-center p-8 text-center">
                  <Briefcase className="w-10 h-10 text-[#0F2342] mb-3" aria-hidden="true" />
                  <p className="text-base font-bold text-[#0F2342]">
                    Thoughtful Career Workspace
                  </p>
                  <p className="text-sm text-[#475569] mt-1 max-w-xs">
                    Structured suitability reviews, grounded drafting, and application tracking.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 4-Column Workflow Strip */}
      <section className="bg-[#FAF9F6] border-b border-[#E6E3DA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="space-y-2">
              <p className="text-xs font-bold text-[#1D4ED8] tabular-nums">01. Verified Profile</p>
              <h2 className="text-base font-bold text-[#0F2342]">Structured Career Record</h2>
              <p className="text-sm text-[#475569] leading-relaxed">
                Keep your experience, measurable outcomes, education, and work preferences
                organised in one portable record.
              </p>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-bold text-[#1D4ED8] tabular-nums">02. Suitability Review</p>
              <h2 className="text-base font-bold text-[#0F2342]">Honest Role Alignment</h2>
              <p className="text-sm text-[#475569] leading-relaxed">
                Identify verified matches, genuine gaps, and interview discussion points before
                investing hours in an application.
              </p>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-bold text-[#1D4ED8] tabular-nums">03. Truthful Drafting</p>
              <h2 className="text-base font-bold text-[#0F2342]">Zero-Fabrication AI Writing</h2>
              <p className="text-sm text-[#475569] leading-relaxed">
                Generate tailored CV summaries and cover letters grounded strictly in facts from
                your profile—never invented credentials.
              </p>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-bold text-[#1D4ED8] tabular-nums">04. Pipeline Clarity</p>
              <h2 className="text-base font-bold text-[#0F2342]">Calm Application Tracking</h2>
              <p className="text-sm text-[#475569] leading-relaxed">
                Monitor every active role from initial draft through interviews and offers with
                linked notes and saved correspondence.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities Asymmetric Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-2xl mb-10">
          <h2 className="text-2xl sm:text-3xl font-black text-[#0F2342] tracking-tight">
            Built around accuracy rather than volume
          </h2>
          <p className="mt-3 text-base text-[#475569] leading-relaxed">
            Generic automated tools encourage mass applications and inflated phrasing. JobPilot AI
            helps you choose the right vacancies and present your real experience clearly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Primary Asymmetric Card (8 cols) */}
          <div className="lg:col-span-7 bg-white border border-[#E6E3DA] rounded-lg p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <p className="text-xs font-bold text-[#1D4ED8] mb-2">
                Candidate-Grounded Drafting
              </p>
              <h3 className="text-xl font-bold text-[#0F2342]">
                Every tailored draft traces back to your verified experience
              </h3>
              <p className="mt-3 text-sm text-[#475569] leading-relaxed">
                When preparing a CV summary or cover letter for a specific vacancy, the
                Application Assistant cites only employers, dates, outcomes, and skills recorded
                in your profile, paired with a transparent fact-check summary.
              </p>

              <ul className="mt-6 space-y-3 text-sm text-[#0F2342]">
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#1D4ED8] mt-0.5 shrink-0" aria-hidden="true" />
                  <span>Compares vacancy criteria directly against your recorded career history</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#1D4ED8] mt-0.5 shrink-0" aria-hidden="true" />
                  <span>Surfaces missing requirements openly instead of fabricating skills</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#1D4ED8] mt-0.5 shrink-0" aria-hidden="true" />
                  <span>Saves finalised drafts directly alongside your application tracker record</span>
                </li>
              </ul>
            </div>

            <div className="mt-8 pt-6 border-t border-[#E6E3DA] flex flex-wrap items-center gap-4">
              <AppLink
                href={buildPathForRoute("assistant")}
                onNavigate={() => onNavigate("assistant")}
                className="px-4 py-2.5 bg-[#0F2342] hover:bg-[#16325C] text-white text-sm font-bold rounded-md transition-colors"
              >
                Open Application Assistant
              </AppLink>
              <AppLink
                href={buildPathForRoute("profile")}
                onNavigate={() => onNavigate("profile")}
                className="text-sm font-bold text-[#475569] hover:text-[#0F2342] transition-colors"
              >
                Review Sample Profile
              </AppLink>
            </div>
          </div>

          {/* Secondary Asymmetric Card (5 cols): Featured Sample Vacancies */}
          <div className="lg:col-span-5 bg-white border border-[#E6E3DA] rounded-lg p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-4">
                <h3 className="text-lg font-bold text-[#0F2342]">
                  Sample Opportunities
                </h3>
                <AppLink
                  href={buildPathForRoute("jobs")}
                  onNavigate={() => onNavigate("jobs")}
                  className="text-xs font-bold text-[#1D4ED8] hover:underline"
                >
                  View all {sampleVacancies.length}
                </AppLink>
              </div>

              <div className="divide-y divide-[#E6E3DA]">
                {featuredRoles.map((role) => (
                  <div key={role.id} className="py-4 first:pt-0 last:pb-0">
                    <AppLink
                      href={buildPathForRoute("job-detail", { vacancyId: role.id })}
                      onNavigate={() => onSelectVacancy(role.id)}
                      className="block text-left w-full group"
                    >
                      <p className="text-sm font-bold text-[#0F2342] group-hover:text-[#1D4ED8] transition-colors">
                        {role.title}
                      </p>
                      <p className="mt-1 text-xs text-[#475569]">
                        {role.company} · {role.location} · {role.arrangement}
                      </p>
                      <p className="mt-1 text-xs text-[#64748B] tabular-nums">
                        {role.salaryRange} · {role.employmentType}
                      </p>
                    </AppLink>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-[#E6E3DA]">
              <p className="text-xs text-[#64748B]">
                Illustrative sample vacancies included for workflow demonstration.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Final Call to Action */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-6">
        <div className="bg-[#0F2342] text-white rounded-lg px-6 py-10 sm:px-10 sm:py-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-xl">
            <h2 className="text-2xl font-black tracking-tight">
              Manage your next career move in one place
            </h2>
            <p className="mt-2 text-sm text-slate-200 leading-relaxed">
              Review your candidate dashboard, test an AI suitability assessment on a sample
              vacancy, or track active applications.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <AppLink
              href={buildPathForRoute("jobs")}
              onNavigate={() => onNavigate("jobs")}
              className="px-5 py-2.5 bg-white text-[#0F2342] hover:bg-[#FAF9F6] text-sm font-bold rounded-md transition-colors whitespace-nowrap"
            >
              Browse Sample Vacancies
            </AppLink>
            <AppLink
              href={buildPathForRoute("tracker")}
              onNavigate={() => onNavigate("tracker")}
              className="px-5 py-2.5 border border-white/30 text-white hover:bg-white/10 text-sm font-bold rounded-md transition-colors whitespace-nowrap"
            >
              View Tracker
            </AppLink>
          </div>
        </div>
      </section>
    </div>
  );
}
