import { FormEvent, useState } from "react";
import { FileText, Plus, Search, Trash2 } from "lucide-react";
import {
  ApplicationStatus,
  TrackedApplication,
} from "../types/career";
import { buildPathForRoute } from "../services/router";
import { AppLink } from "../components/common/AppLink";
import { ApplicationStatusIndicator } from "../components/common/StatusLabel";

interface TrackerPageProps {
  applications: TrackedApplication[];
  onUpdateStatus: (id: string, status: ApplicationStatus) => void;
  onUpsertApplication: (app: TrackedApplication) => void;
  onDeleteApplication: (id: string) => void;
  onOpenAssistant: (vacancyId: string) => void;
  onSelectVacancy: (vacancyId: string) => void;
}

const STATUS_FILTERS: (ApplicationStatus | "All")[] = [
  "All",
  "Drafting",
  "Applied",
  "Interviewing",
  "Offer",
  "Archived",
];

const STATUS_OPTIONS: ApplicationStatus[] = [
  "Drafting",
  "Applied",
  "Interviewing",
  "Offer",
  "Archived",
];

export function TrackerPage({
  applications,
  onUpdateStatus,
  onUpsertApplication,
  onDeleteApplication,
  onOpenAssistant,
  onSelectVacancy,
}: TrackerPageProps) {
  const [statusFilter, setStatusFilter] = useState<ApplicationStatus | "All">("All");
  const [query, setQuery] = useState("");
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [noteDraft, setNoteDraft] = useState("");
  const [nextStepDraft, setNextStepDraft] = useState("");

  const [newForm, setNewForm] = useState({
    roleTitle: "",
    company: "",
    location: "",
    status: "Applied" as ApplicationStatus,
    nextStep: "",
    notes: "",
  });

  const filtered = applications.filter((app) => {
    if (statusFilter !== "All" && app.status !== statusFilter) return false;
    const q = query.trim().toLowerCase();
    if (q) {
      const hay = `${app.roleTitle} ${app.company} ${app.location} ${app.notes}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  const countByStatus = (status: ApplicationStatus | "All") => {
    if (status === "All") return applications.length;
    return applications.filter((a) => a.status === status).length;
  };

  const handleAddSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!newForm.roleTitle.trim() || !newForm.company.trim()) return;
    const today = new Date().toISOString().slice(0, 10);
    const created: TrackedApplication = {
      id: `app-${Date.now()}`,
      vacancyId: null,
      roleTitle: newForm.roleTitle.trim(),
      company: newForm.company.trim(),
      location: newForm.location.trim() || "United Kingdom",
      status: newForm.status,
      appliedDate: today,
      nextStep: newForm.nextStep.trim() || "Awaiting response",
      notes: newForm.notes.trim(),
      updatedAt: today,
    };
    onUpsertApplication(created);
    setNewForm({
      roleTitle: "",
      company: "",
      location: "",
      status: "Applied",
      nextStep: "",
      notes: "",
    });
    setShowAddForm(false);
  };

  const startEditingNotes = (app: TrackedApplication) => {
    setEditingId(app.id);
    setNoteDraft(app.notes);
    setNextStepDraft(app.nextStep);
  };

  const saveNotes = (app: TrackedApplication) => {
    const today = new Date().toISOString().slice(0, 10);
    onUpsertApplication({
      ...app,
      notes: noteDraft.trim(),
      nextStep: nextStepDraft.trim() || app.nextStep,
      updatedAt: today,
    });
    setEditingId(null);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#E6E3DA] pb-6">
        <div>
          <p className="text-xs font-bold text-[#1D4ED8]">Pipeline Management</p>
          <h1 className="text-2xl sm:text-3xl font-black text-[#0F2342] tracking-tight mt-1">
            Application Tracker
          </h1>
          <p className="text-sm text-[#475569] mt-1">
            Monitor application stages, upcoming interviews, next actions, and tailored
            notes.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowAddForm((prev) => !prev)}
          className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 bg-[#0F2342] hover:bg-[#16325C] text-white text-sm font-bold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Plus className="w-4 h-4" aria-hidden="true" />
          <span>{showAddForm ? "Close Form" : "Log Application"}</span>
        </button>
      </div>

      {/* Add External Application Form */}
      {showAddForm && (
        <form
          onSubmit={handleAddSubmit}
          className="bg-white border border-[#E6E3DA] rounded-lg p-6 space-y-4"
        >
          <h2 className="text-base font-bold text-[#0F2342]">Log New Application</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <input
              type="text"
              required
              value={newForm.roleTitle}
              onChange={(e) => setNewForm({ ...newForm, roleTitle: e.target.value })}
              placeholder="Role Title"
              className="h-10 px-3 border border-[#D8D4CA] rounded text-sm"
            />
            <input
              type="text"
              required
              value={newForm.company}
              onChange={(e) => setNewForm({ ...newForm, company: e.target.value })}
              placeholder="Company Name"
              className="h-10 px-3 border border-[#D8D4CA] rounded text-sm"
            />
            <input
              type="text"
              value={newForm.location}
              onChange={(e) => setNewForm({ ...newForm, location: e.target.value })}
              placeholder="Location (e.g. London)"
              className="h-10 px-3 border border-[#D8D4CA] rounded text-sm"
            />
            <select
              value={newForm.status}
              onChange={(e) =>
                setNewForm({ ...newForm, status: e.target.value as ApplicationStatus })
              }
              className="h-10 px-3 border border-[#D8D4CA] rounded text-sm bg-white"
            >
              {STATUS_OPTIONS.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              type="text"
              value={newForm.nextStep}
              onChange={(e) => setNewForm({ ...newForm, nextStep: e.target.value })}
              placeholder="Next step (e.g. Follow up in 1 week)"
              className="h-10 px-3 border border-[#D8D4CA] rounded text-sm"
            />
            <input
              type="text"
              value={newForm.notes}
              onChange={(e) => setNewForm({ ...newForm, notes: e.target.value })}
              placeholder="Notes"
              className="h-10 px-3 border border-[#D8D4CA] rounded text-sm"
            />
          </div>

          <button
            type="submit"
            className="px-4 py-2 bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-sm font-bold rounded-md cursor-pointer"
          >
            Save to Tracker
          </button>
        </form>
      )}

      {/* Segmented Status Filter + Search */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="Filter applications by status"
          className="flex flex-wrap items-center gap-1 p-1 bg-[#F4F2EC] rounded-lg"
        >
          {STATUS_FILTERS.map((status) => {
            const active = statusFilter === status;
            return (
              <button
                key={status}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setStatusFilter(status)}
                className={`px-3 py-1.5 text-xs font-bold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  active
                    ? "bg-white text-[#0F2342] shadow-sm"
                    : "text-[#475569] hover:text-[#0F2342]"
                }`}
              >
                {status} <span className="tabular-nums text-[#64748B]">({countByStatus(status)})</span>
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-72">
          <Search
            className="w-4 h-4 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <label htmlFor="tracker-search" className="sr-only">
            Filter tracked applications
          </label>
          <input
            id="tracker-search"
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter by role or company"
            className="w-full h-10 pl-9 pr-3 bg-white border border-[#D8D4CA] rounded-md text-sm text-[#0F2342] focus:outline-none focus:border-[#1D4ED8]"
          />
        </div>
      </div>

      {/* Applications Table / Cards */}
      {filtered.length === 0 ? (
        <div className="bg-white border border-[#E6E3DA] rounded-lg p-12 text-center space-y-3">
          <h2 className="text-lg font-bold text-[#0F2342]">
            No applications in this view
          </h2>
          <p className="text-sm text-[#475569] max-w-md mx-auto">
            {statusFilter === "All"
              ? "Log a new application or save a vacancy from Discover Jobs to begin tracking."
              : `You currently have no applications marked as ${statusFilter}.`}
          </p>
        </div>
      ) : (
        <div className="bg-white border border-[#E6E3DA] rounded-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#E6E3DA] bg-[#FAF9F6] text-xs font-bold text-[#475569]">
                  <th className="py-3.5 px-5">Role &amp; Company</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-4">Applied</th>
                  <th className="py-3.5 px-4">Next Step &amp; Notes</th>
                  <th className="py-3.5 px-5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E6E3DA] text-sm">
                {filtered.map((app) => {
                  const isEditing = editingId === app.id;
                  return (
                    <tr key={app.id} className="hover:bg-[#FAF9F6]/70 align-top">
                      <td className="py-4 px-5 min-w-[220px]">
                        {app.vacancyId ? (
                          <AppLink
                            href={buildPathForRoute("job-detail", { vacancyId: app.vacancyId })}
                            onNavigate={() => onSelectVacancy(app.vacancyId!)}
                            className="text-left font-bold text-[#0F2342] hover:text-[#1D4ED8] transition-colors"
                          >
                            {app.roleTitle}
                          </AppLink>
                        ) : (
                          <p className="font-bold text-[#0F2342]">{app.roleTitle}</p>
                        )}
                        <p className="text-xs text-[#475569] mt-0.5">
                          {app.company} · {app.location}
                        </p>
                      </td>

                      <td className="py-4 px-4 whitespace-nowrap">
                        <div className="space-y-2">
                          <ApplicationStatusIndicator status={app.status} />
                          <div>
                            <label htmlFor={`status-${app.id}`} className="sr-only">
                              Update status for {app.roleTitle}
                            </label>
                            <select
                              id={`status-${app.id}`}
                              value={app.status}
                              onChange={(e) =>
                                onUpdateStatus(app.id, e.target.value as ApplicationStatus)
                              }
                              className="block w-32 h-8 px-2 text-xs border border-[#D8D4CA] rounded bg-white text-[#0F2342]"
                            >
                              {STATUS_OPTIONS.map((opt) => (
                                <option key={opt} value={opt}>
                                  {opt}
                                </option>
                              ))}
                            </select>
                          </div>
                        </div>
                      </td>

                      <td className="py-4 px-4 whitespace-nowrap text-xs text-[#475569] tabular-nums">
                        {app.appliedDate}
                      </td>

                      <td className="py-4 px-4 min-w-[260px] max-w-md">
                        {isEditing ? (
                          <div className="space-y-2">
                            <input
                              type="text"
                              value={nextStepDraft}
                              onChange={(e) => setNextStepDraft(e.target.value)}
                              placeholder="Next step"
                              className="w-full h-8 px-2.5 text-xs border border-[#D8D4CA] rounded"
                            />
                            <textarea
                              rows={2}
                              value={noteDraft}
                              onChange={(e) => setNoteDraft(e.target.value)}
                              placeholder="Application notes"
                              className="w-full p-2 text-xs border border-[#D8D4CA] rounded"
                            />
                            <div className="flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() => saveNotes(app)}
                                className="px-2.5 py-1 bg-[#0F2342] text-white text-xs font-bold rounded cursor-pointer"
                              >
                                Save
                              </button>
                              <button
                                type="button"
                                onClick={() => setEditingId(null)}
                                className="px-2.5 py-1 text-xs font-bold text-[#475569] cursor-pointer"
                              >
                                Cancel
                              </button>
                            </div>
                          </div>
                        ) : (
                          <div>
                            <p className="text-xs font-bold text-[#0F2342]">{app.nextStep}</p>
                            {app.notes && (
                              <p className="text-xs text-[#475569] mt-1 leading-relaxed">
                                {app.notes}
                              </p>
                            )}
                            <button
                              type="button"
                              onClick={() => startEditingNotes(app)}
                              className="mt-1.5 text-xs font-bold text-[#1D4ED8] hover:underline cursor-pointer"
                            >
                              Edit notes
                            </button>
                          </div>
                        )}
                      </td>

                      <td className="py-4 px-5 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-2">
                          {app.vacancyId && (
                            <AppLink
                              href={buildPathForRoute("assistant", {
                                assistantVacancyId: app.vacancyId,
                              })}
                              onNavigate={() => onOpenAssistant(app.vacancyId!)}
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 border border-[#D8D4CA] hover:bg-[#FAF9F6] text-xs font-bold text-[#0F2342] rounded"
                            >
                              <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Drafts</span>
                            </AppLink>
                          )}
                          <button
                            type="button"
                            aria-label={`Remove ${app.roleTitle}`}
                            onClick={() => onDeleteApplication(app.id)}
                            className="p-1.5 text-[#64748B] hover:text-[#DC2626] cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" aria-hidden="true" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
