import { useEffect, useState } from "react";
import {
  ActivityLogEntry,
  ApplicationDraft,
  ApplicationStatus,
  AppRoute,
  CandidateProfile,
  JobFilterState,
  SuitabilityAssessment,
  TrackedApplication,
  Vacancy,
} from "./types/career";
import { careerRepository } from "./services/careerRepository";
import {
  buildPathForRoute,
  getPageTitle,
  parseLocation,
} from "./services/router";
import { TopNav } from "./components/layout/TopNav";
import { Footer } from "./components/layout/Footer";
import { LandingPage } from "./pages/LandingPage";
import { DashboardPage } from "./pages/DashboardPage";
import { ProfilePage } from "./pages/ProfilePage";
import { DiscoverJobsPage } from "./pages/DiscoverJobsPage";
import { JobDetailsPage } from "./pages/JobDetailsPage";
import { AssistantPage } from "./pages/AssistantPage";
import { TrackerPage } from "./pages/TrackerPage";

const DEFAULT_FILTERS: JobFilterState = {
  query: "",
  location: "All locations",
  employmentType: "All",
  category: "All",
  remoteOnly: false,
};

export default function App() {
  const initialParsed = parseLocation(
    window.location.pathname,
    window.location.search
  );

  const [route, setRoute] = useState<AppRoute>(initialParsed.route);
  const [profile, setProfile] = useState<CandidateProfile>(() =>
    careerRepository.getProfile()
  );
  const [vacancies] = useState<Vacancy[]>(() => careerRepository.listVacancies());
  const [savedVacancyIds, setSavedVacancyIds] = useState<string[]>(() =>
    careerRepository.listSavedVacancyIds()
  );
  const [applications, setApplications] = useState<TrackedApplication[]>(() =>
    careerRepository.listTrackedApplications()
  );
  const [drafts, setDrafts] = useState<ApplicationDraft[]>(() =>
    careerRepository.listDrafts()
  );
  const [activityLog, setActivityLog] = useState<ActivityLogEntry[]>(() =>
    careerRepository.listActivity()
  );

  const [selectedVacancyId, setSelectedVacancyId] = useState<string>(
    initialParsed.vacancyId ?? vacancies[0]?.id ?? "vac-101"
  );
  const [assistantVacancyId, setAssistantVacancyId] = useState<string>(
    initialParsed.assistantVacancyId ?? vacancies[0]?.id ?? "vac-101"
  );
  const [filters, setFilters] = useState<JobFilterState>({
    ...DEFAULT_FILTERS,
    ...initialParsed.filters,
  });

  useEffect(() => {
    const handlePopState = () => {
      const parsed = parseLocation(
        window.location.pathname,
        window.location.search
      );
      setRoute(parsed.route);
      if (parsed.vacancyId) setSelectedVacancyId(parsed.vacancyId);
      if (parsed.assistantVacancyId) setAssistantVacancyId(parsed.assistantVacancyId);
      if (parsed.route === "jobs") {
        setFilters({ ...DEFAULT_FILTERS, ...parsed.filters });
      }
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const pushPath = (nextPath: string) => {
    const current = `${window.location.pathname}${window.location.search}`;
    if (current !== nextPath) {
      window.history.pushState(null, "", nextPath);
    }
  };

  const navigate = (
    nextRoute: AppRoute,
    options?: {
      vacancyId?: string;
      assistantVacancyId?: string;
      filters?: JobFilterState;
    }
  ) => {
    const nextPath = buildPathForRoute(nextRoute, options);
    pushPath(nextPath);
    setRoute(nextRoute);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleHeroSearch = (partial: Partial<JobFilterState>) => {
    const nextFilters: JobFilterState = {
      query: partial.query ?? "",
      location: partial.location?.trim() || "All locations",
      employmentType: "All",
      category: "All",
      remoteOnly: Boolean(partial.remoteOnly),
    };
    setFilters(nextFilters);
    navigate("jobs", { filters: nextFilters });
  };

  const handleChangeFilters = (nextFilters: JobFilterState) => {
    setFilters(nextFilters);
    const nextPath = buildPathForRoute("jobs", { filters: nextFilters });
    window.history.replaceState(null, "", nextPath);
  };

  const handleSelectVacancy = (vacancyId: string) => {
    setSelectedVacancyId(vacancyId);
    navigate("job-detail", { vacancyId });
  };

  const handleOpenAssistant = (vacancyId: string) => {
    setAssistantVacancyId(vacancyId);
    navigate("assistant", { assistantVacancyId: vacancyId });
  };

  const handleSaveProfile = (updated: CandidateProfile) => {
    const saved = careerRepository.saveProfile(updated);
    setProfile(saved);
    setActivityLog(
      careerRepository.appendActivity({
        action: "Updated candidate profile",
        detail: `${saved.fullName} · ${saved.skills.length} skills, ${saved.experience.length} roles`,
        routeTarget: "profile",
      })
    );
  };

  const handleToggleSaveVacancy = (vacancyId: string) => {
    const nextIds = careerRepository.toggleSavedVacancy(vacancyId);
    setSavedVacancyIds([...nextIds]);
    const vac = careerRepository.getVacancyById(vacancyId);
    if (vac) {
      const savedNow = nextIds.includes(vacancyId);
      setActivityLog(
        careerRepository.appendActivity({
          action: savedNow ? "Saved vacancy" : "Removed saved vacancy",
          detail: `${vac.title} at ${vac.company}`,
          routeTarget: "job-detail",
          vacancyId,
        })
      );
    }
  };

  const handleSaveAssessment = (assessment: SuitabilityAssessment) => {
    careerRepository.saveAssessment(assessment);
    const vac = careerRepository.getVacancyById(assessment.vacancyId);
    if (vac) {
      setActivityLog(
        careerRepository.appendActivity({
          action: `Completed suitability review (${assessment.overallFitLevel})`,
          detail: `${vac.title} at ${vac.company}`,
          routeTarget: "job-detail",
          vacancyId: vac.id,
        })
      );
    }
  };

  const handleTrackApplication = (vacancy: Vacancy) => {
    const today = new Date().toISOString().slice(0, 10);
    const newApp: TrackedApplication = {
      id: `app-${Date.now()}`,
      vacancyId: vacancy.id,
      roleTitle: vacancy.title,
      company: vacancy.company,
      location: `${vacancy.location} (${vacancy.arrangement})`,
      status: "Drafting",
      appliedDate: today,
      nextStep: "Prepare tailored CV summary or cover letter",
      notes: "",
      updatedAt: today,
    };
    setApplications(careerRepository.upsertTrackedApplication(newApp));
    setActivityLog(
      careerRepository.appendActivity({
        action: "Added role to Application Tracker",
        detail: `${vacancy.title} at ${vacancy.company}`,
        routeTarget: "tracker",
        vacancyId: vacancy.id,
      })
    );
  };

  const handleUpdateApplicationStatus = (id: string, status: ApplicationStatus) => {
    const target = applications.find((a) => a.id === id);
    setApplications(careerRepository.updateApplicationStatus(id, status));
    if (target) {
      setActivityLog(
        careerRepository.appendActivity({
          action: `Moved status to ${status}`,
          detail: `${target.roleTitle} at ${target.company}`,
          routeTarget: "tracker",
        })
      );
    }
  };

  const handleUpsertApplication = (app: TrackedApplication) => {
    setApplications(careerRepository.upsertTrackedApplication(app));
    setActivityLog(
      careerRepository.appendActivity({
        action: "Updated tracked application",
        detail: `${app.roleTitle} at ${app.company}`,
        routeTarget: "tracker",
      })
    );
  };

  const handleDeleteApplication = (id: string) => {
    setApplications(careerRepository.deleteTrackedApplication(id));
  };

  const handleSaveDraft = (draft: ApplicationDraft, vacancy: Vacancy) => {
    setDrafts(careerRepository.saveDraft(draft));

    const existingApp = applications.find((a) => a.vacancyId === vacancy.id);
    const today = new Date().toISOString().slice(0, 10);
    if (existingApp) {
      setApplications(
        careerRepository.upsertTrackedApplication({
          ...existingApp,
          savedDraftId: draft.id,
          updatedAt: today,
        })
      );
    } else {
      setApplications(
        careerRepository.upsertTrackedApplication({
          id: `app-${Date.now()}`,
          vacancyId: vacancy.id,
          roleTitle: vacancy.title,
          company: vacancy.company,
          location: `${vacancy.location} (${vacancy.arrangement})`,
          status: "Drafting",
          appliedDate: today,
          nextStep: "Review saved draft and submit application",
          notes: `Saved ${draft.mode === "cv-summary" ? "CV summary" : "cover letter"} draft.`,
          savedDraftId: draft.id,
          updatedAt: today,
        })
      );
    }

    setActivityLog(
      careerRepository.appendActivity({
        action: `Saved ${draft.mode === "cv-summary" ? "CV summary" : "cover letter"}`,
        detail: `${vacancy.title} at ${vacancy.company}`,
        routeTarget: "assistant",
        vacancyId: vacancy.id,
      })
    );
  };

  const selectedVacancy =
    vacancies.find((v) => v.id === selectedVacancyId) ?? vacancies[0];

  useEffect(() => {
    document.title = getPageTitle(route, selectedVacancy?.title);
  }, [route, selectedVacancy?.title]);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#0F2342]">
      <TopNav currentRoute={route} onNavigate={navigate} />

      <main className="flex-1">
        {route === "landing" && (
          <LandingPage
            sampleVacancies={vacancies}
            onNavigate={navigate}
            onSearchJobs={handleHeroSearch}
            onSelectVacancy={handleSelectVacancy}
          />
        )}

        {route === "dashboard" && (
          <DashboardPage
            profile={profile}
            vacancies={vacancies}
            savedVacancyIds={savedVacancyIds}
            applications={applications}
            activityLog={activityLog}
            onNavigate={navigate}
            onSelectVacancy={handleSelectVacancy}
            onOpenAssistant={handleOpenAssistant}
          />
        )}

        {route === "profile" && (
          <ProfilePage profile={profile} onSaveProfile={handleSaveProfile} />
        )}

        {route === "jobs" && (
          <DiscoverJobsPage
            vacancies={vacancies}
            savedVacancyIds={savedVacancyIds}
            filters={filters}
            onChangeFilters={handleChangeFilters}
            onToggleSave={handleToggleSaveVacancy}
            onSelectVacancy={handleSelectVacancy}
            onOpenAssistant={handleOpenAssistant}
          />
        )}

        {route === "job-detail" && selectedVacancy && (
          <JobDetailsPage
            key={selectedVacancy.id}
            vacancy={selectedVacancy}
            profile={profile}
            isSaved={savedVacancyIds.includes(selectedVacancy.id)}
            existingTrackedApp={applications.find(
              (a) => a.vacancyId === selectedVacancy.id
            )}
            cachedAssessment={careerRepository.getCachedAssessment(selectedVacancy.id)}
            onBack={() => navigate("jobs")}
            onToggleSave={handleToggleSaveVacancy}
            onSaveAssessment={handleSaveAssessment}
            onTrackApplication={handleTrackApplication}
            onOpenAssistant={handleOpenAssistant}
            onGoToTracker={() => navigate("tracker")}
          />
        )}

        {route === "assistant" && (
          <AssistantPage
            profile={profile}
            vacancies={vacancies}
            initialVacancyId={assistantVacancyId}
            savedDrafts={drafts}
            onSaveDraft={handleSaveDraft}
            onSelectVacancyId={(vacancyId) => {
              setAssistantVacancyId(vacancyId);
              const nextPath = buildPathForRoute("assistant", {
                assistantVacancyId: vacancyId,
              });
              window.history.replaceState(null, "", nextPath);
            }}
          />
        )}

        {route === "tracker" && (
          <TrackerPage
            applications={applications}
            onUpdateStatus={handleUpdateApplicationStatus}
            onUpsertApplication={handleUpsertApplication}
            onDeleteApplication={handleDeleteApplication}
            onOpenAssistant={handleOpenAssistant}
            onSelectVacancy={handleSelectVacancy}
          />
        )}
      </main>

      <Footer onNavigate={navigate} />
    </div>
  );
}
