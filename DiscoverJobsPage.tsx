import { ArrowRight, Bookmark, FileText, RotateCcw, Search } from "lucide-react";
import {
  EmploymentType,
  JobCategory,
  JobFilterState,
  Vacancy,
} from "../types/career";
import { filterVacancies } from "../services/careerRepository";
import { buildPathForRoute } from "../services/router";
import { AppLink } from "../components/common/AppLink";

interface DiscoverJobsPageProps {
  vacancies: Vacancy[];
  savedVacancyIds: string[];
  filters: JobFilterState;
  onChangeFilters: (filters: JobFilterState) => void;
  onToggleSave: (vacancyId: string) => void;
  onSelectVacancy: (vacancyId: string) => void;
  onOpenAssistant: (vacancyId: string) => void;
}

const CATEGORIES: (JobCategory | "All")[] = [
  "All",
  "Product & Operations",
  "Software Engineering",
  "Data & Analytics",
  "Design & Research",
  "People & Talent",
];

const EMPLOYMENT_TYPES: (EmploymentType | "All")[] = [
  "All",
  "Full-time",
  "Contract",
  "Part-time",
];

const LOCATIONS = ["All locations", "London", "Manchester", "Edinburgh", "Remote"];

export function DiscoverJobsPage({
  vacancies,
  savedVacancyIds,
  filters,
  onChangeFilters,
  onToggleSave,
  onSelectVacancy,
  onOpenAssistant,
}: DiscoverJobsPageProps) {
  const results = filterVacancies(vacancies, filters);

  const resetFilters = () => {
    onChangeFilters({
      query: "",
      location: "All locations",
      employmentType: "All",
      category: "All",
      remoteOnly: false,
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#E6E3DA] pb-6">
        <div>
          <p className="text-xs font-bold text-[#1D4ED8]">Sample Opportunity Directory</p>
          <h1 className="text-2xl sm:text-3xl font-black text-[#0F2342] tracking-tight mt-1">
            Discover Jobs
          </h1>
          <p className="text-sm text-[#475569] mt-1">
            Filter sample vacancies by location, employment type, category, or remote
            availability.
          </p>
        </div>
        <p className="text-xs text-[#64748B] shrink-0 tabular-nums">
          Showing {results.length} of {vacancies.length} sample vacancies
        </p>
      </div>

      {/* Filter Toolbar */}
      <section
        aria-label="Vacancy filters"
        className="bg-white border border-[#E6E3DA] rounded-lg p-5 space-y-4"
      >
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          <div className="md:col-span-5 relative">
            <Search
              className="w-4 h-4 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <label htmlFor="discover-search" className="sr-only">
              Search vacancies
            </label>
            <input
              id="discover-search"
              type="text"
              value={filters.query}
              onChange={(e) => onChangeFilters({ ...filters, query: e.target.value })}
              placeholder="Search role title, skill, or company"
              className="w-full h-11 pl-9 pr-3 border border-[#D8D4CA] rounded-md text-sm text-[#0F2342] placeholder:text-[#64748B] focus:outline-none focus:border-[#1D4ED8]"
            />
          </div>

          <div className="md:col-span-2">
            <label htmlFor="filter-location" className="sr-only">
              Location
            </label>
            <select
              id="filter-location"
              value={filters.location || "All locations"}
              onChange={(e) => onChangeFilters({ ...filters, location: e.target.value })}
              className="w-full h-11 px-3 border border-[#D8D4CA] rounded-md text-sm text-[#0F2342] bg-white focus:outline-none focus:border-[#1D4ED8]"
            >
              {LOCATIONS.map((loc) => (
                <option key={loc} value={loc}>
                  {loc}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2">
            <label htmlFor="filter-type" className="sr-only">
              Employment Type
            </label>
            <select
              id="filter-type"
              value={filters.employmentType}
              onChange={(e) =>
                onChangeFilters({
                  ...filters,
                  employmentType: e.target.value as EmploymentType | "All",
                })
              }
              className="w-full h-11 px-3 border border-[#D8D4CA] rounded-md text-sm text-[#0F2342] bg-white focus:outline-none focus:border-[#1D4ED8]"
            >
              {EMPLOYMENT_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type === "All" ? "All types" : type}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-3">
            <label htmlFor="filter-category" className="sr-only">
              Job Category
            </label>
            <select
              id="filter-category"
              value={filters.category}
              onChange={(e) =>
                onChangeFilters({
                  ...filters,
                  category: e.target.value as JobCategory | "All",
                })
              }
              className="w-full h-11 px-3 border border-[#D8D4CA] rounded-md text-sm text-[#0F2342] bg-white focus:outline-none focus:border-[#1D4ED8]"
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat === "All" ? "All categories" : cat}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-[#E6E3DA]">
          <label className="inline-flex items-center gap-2 text-sm font-bold text-[#0F2342] cursor-pointer select-none">
            <input
              type="checkbox"
              checked={filters.remoteOnly}
              onChange={(e) =>
                onChangeFilters({ ...filters, remoteOnly: e.target.checked })
              }
              className="w-4 h-4 rounded border-[#CBD5E1]"
            />
            <span>Remote opportunities only</span>
          </label>

          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#475569] hover:text-[#0F2342] cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Reset filters</span>
          </button>
        </div>
      </section>

      {/* Results List */}
      {results.length === 0 ? (
        <div className="bg-white border border-[#E6E3DA] rounded-lg p-12 text-center space-y-3">
          <h2 className="text-lg font-bold text-[#0F2342]">
            No matching sample vacancies found
          </h2>
          <p className="text-sm text-[#475569] max-w-md mx-auto">
            No listings match your current search terms or filter criteria. Clear filters to
            browse all available sample opportunities.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-2 px-4 py-2 bg-[#0F2342] hover:bg-[#16325C] text-white text-sm font-bold rounded-md cursor-pointer"
          >
            Clear All Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {results.map((vacancy) => {
            const isSaved = savedVacancyIds.includes(vacancy.id);
            return (
              <article
                key={vacancy.id}
                className="bg-white border border-[#E6E3DA] rounded-lg p-6 flex flex-col justify-between hover:border-[#CBD5E1] transition-colors"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-bold text-[#1D4ED8]">{vacancy.category}</p>
                      <AppLink
                        href={buildPathForRoute("job-detail", { vacancyId: vacancy.id })}
                        onNavigate={() => onSelectVacancy(vacancy.id)}
                        className="mt-1 block text-left text-lg font-bold text-[#0F2342] hover:text-[#1D4ED8] transition-colors"
                      >
                        {vacancy.title}
                      </AppLink>
                    </div>

                    <button
                      type="button"
                      aria-label={isSaved ? "Remove from saved roles" : "Save role"}
                      onClick={() => onToggleSave(vacancy.id)}
                      className={`p-2 rounded-md border transition-colors shrink-0 cursor-pointer ${
                        isSaved
                          ? "bg-[#EFF6FF] border-[#BFDBFE] text-[#1D4ED8]"
                          : "bg-white border-[#E6E3DA] text-[#64748B] hover:text-[#0F2342]"
                      }`}
                    >
                      <Bookmark
                        className={`w-4 h-4 ${isSaved ? "fill-current" : ""}`}
                        aria-hidden="true"
                      />
                    </button>
                  </div>

                  {/* Unboxed Metadata Line */}
                  <p className="mt-2 text-xs text-[#475569]">
                    <span className="font-bold text-[#0F2342]">{vacancy.company}</span>
                    {" · "}
                    {vacancy.location}
                    {" · "}
                    {vacancy.arrangement}
                    {" · "}
                    {vacancy.employmentType}
                  </p>

                  <p className="mt-1 text-xs text-[#64748B] tabular-nums">
                    {vacancy.salaryRange} · Posted {vacancy.postedAgo} · Sample listing
                  </p>

                  <p className="mt-4 text-sm text-[#475569] leading-relaxed line-clamp-3">
                    {vacancy.overview}
                  </p>

                  <p className="mt-4 text-xs text-[#64748B]">
                    <span className="font-bold text-[#0F2342]">Key areas:</span>{" "}
                    {vacancy.keySkills.join(" · ")}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#E6E3DA] flex flex-wrap items-center justify-between gap-3">
                  <AppLink
                    href={buildPathForRoute("job-detail", { vacancyId: vacancy.id })}
                    onNavigate={() => onSelectVacancy(vacancy.id)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#0F2342] hover:bg-[#16325C] text-white text-xs font-bold rounded-md transition-colors"
                  >
                    <span>View Role &amp; Fit</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </AppLink>

                  <AppLink
                    href={buildPathForRoute("assistant", { assistantVacancyId: vacancy.id })}
                    onNavigate={() => onOpenAssistant(vacancy.id)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1D4ED8] hover:text-[#0F2342] transition-colors"
                  >
                    <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Draft CV / Cover Letter</span>
                  </AppLink>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
