import {
  AppRoute,
  EmploymentType,
  JobCategory,
  JobFilterState,
} from "../types/career";

export interface ParsedRoute {
  route: AppRoute;
  vacancyId?: string;
  assistantVacancyId?: string;
  filters?: Partial<JobFilterState>;
}

export function buildPathForRoute(
  route: AppRoute,
  options?: {
    vacancyId?: string;
    assistantVacancyId?: string;
    filters?: Partial<JobFilterState>;
  }
): string {
  switch (route) {
    case "landing":
      return "/";
    case "dashboard":
      return "/dashboard";
    case "profile":
      return "/profile";
    case "jobs": {
      const params = new URLSearchParams();
      if (options?.filters?.query) params.set("q", options.filters.query);
      if (
        options?.filters?.location &&
        options.filters.location !== "All locations"
      ) {
        params.set("location", options.filters.location);
      }
      if (
        options?.filters?.employmentType &&
        options.filters.employmentType !== "All"
      ) {
        params.set("type", options.filters.employmentType);
      }
      if (
        options?.filters?.category &&
        options.filters.category !== "All"
      ) {
        params.set("category", options.filters.category);
      }
      if (options?.filters?.remoteOnly) params.set("remote", "1");
      const qs = params.toString();
      return qs ? `/jobs?${qs}` : "/jobs";
    }
    case "job-detail":
      return options?.vacancyId ? `/jobs/${encodeURIComponent(options.vacancyId)}` : "/jobs";
    case "assistant": {
      if (options?.assistantVacancyId) {
        return `/assistant?vacancy=${encodeURIComponent(options.assistantVacancyId)}`;
      }
      return "/assistant";
    }
    case "tracker":
      return "/tracker";
    default:
      return "/";
  }
}

export function parseLocation(
  pathname: string,
  search: string
): ParsedRoute {
  const cleanPath = pathname.replace(/\/+$/, "") || "/";
  const params = new URLSearchParams(search);

  if (cleanPath === "/") {
    return { route: "landing" };
  }
  if (cleanPath === "/dashboard") {
    return { route: "dashboard" };
  }
  if (cleanPath === "/profile") {
    return { route: "profile" };
  }
  if (cleanPath === "/tracker") {
    return { route: "tracker" };
  }
  if (cleanPath === "/assistant") {
    return {
      route: "assistant",
      assistantVacancyId: params.get("vacancy") || undefined,
    };
  }
  if (cleanPath === "/jobs") {
    const filters: Partial<JobFilterState> = {};
    const q = params.get("q");
    const loc = params.get("location");
    const type = params.get("type");
    const cat = params.get("category");
    const remote = params.get("remote");
    if (q) filters.query = q;
    if (loc) filters.location = loc;
    if (type === "Full-time" || type === "Contract" || type === "Part-time") {
      filters.employmentType = type as EmploymentType;
    }
    if (
      cat === "Product & Operations" ||
      cat === "Software Engineering" ||
      cat === "Design & Research" ||
      cat === "Data & Analytics" ||
      cat === "People & Talent"
    ) {
      filters.category = cat as JobCategory;
    }
    if (remote === "1" || remote === "true") filters.remoteOnly = true;
    return { route: "jobs", filters };
  }
  if (cleanPath.startsWith("/jobs/")) {
    const vacancyId = decodeURIComponent(cleanPath.slice("/jobs/".length));
    if (vacancyId) {
      return { route: "job-detail", vacancyId };
    }
    return { route: "jobs" };
  }

  return { route: "landing" };
}

export function getPageTitle(
  route: AppRoute,
  vacancyTitle?: string
): string {
  switch (route) {
    case "landing":
      return "JobPilot AI — Career Management & Recruitment Platform";
    case "dashboard":
      return "Dashboard — JobPilot AI";
    case "profile":
      return "My Profile — JobPilot AI";
    case "jobs":
      return "Discover Jobs — JobPilot AI";
    case "job-detail":
      return vacancyTitle ? `${vacancyTitle} — JobPilot AI` : "Vacancy Details — JobPilot AI";
    case "assistant":
      return "Application Assistant — JobPilot AI";
    case "tracker":
      return "Application Tracker — JobPilot AI";
  }
}
