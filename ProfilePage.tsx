import { FormEvent, useState } from "react";
import { Check, Plus, Trash2, X } from "lucide-react";
import {
  CandidateProfile,
  EducationEntry,
  EmploymentType,
  WorkArrangement,
  WorkExperience,
} from "../types/career";
import { calculateProfileCompletion } from "../services/careerRepository";

interface ProfilePageProps {
  profile: CandidateProfile;
  onSaveProfile: (updated: CandidateProfile) => void;
}

const ALL_ARRANGEMENTS: WorkArrangement[] = ["Remote", "Hybrid", "On-site"];
const ALL_EMPLOYMENT_TYPES: EmploymentType[] = ["Full-time", "Contract", "Part-time"];

export function ProfilePage({ profile, onSaveProfile }: ProfilePageProps) {
  const [draft, setDraft] = useState<CandidateProfile>(() => structuredClone(profile));
  const [savedNotice, setSavedNotice] = useState(false);

  const [newSkill, setNewSkill] = useState("");
  const [newDesiredRole, setNewDesiredRole] = useState("");
  const [newLocation, setNewLocation] = useState("");

  const [showAddExp, setShowAddExp] = useState(false);
  const [expForm, setExpForm] = useState({
    roleTitle: "",
    company: "",
    location: "",
    startDate: "",
    endDate: "",
    isCurrent: false,
    summary: "",
    highlightsText: "",
  });

  const [showAddEdu, setShowAddEdu] = useState(false);
  const [eduForm, setEduForm] = useState({
    degree: "",
    institution: "",
    yearCompleted: "",
    notes: "",
  });

  const completion = calculateProfileCompletion(draft);

  const commitSave = (nextProfile: CandidateProfile) => {
    setDraft(nextProfile);
    onSaveProfile(nextProfile);
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2500);
  };

  const handleBasicSubmit = (e: FormEvent) => {
    e.preventDefault();
    commitSave(draft);
  };

  const handleAddSkill = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = newSkill.trim();
    if (!cleaned) return;
    if (draft.skills.some((s) => s.toLowerCase() === cleaned.toLowerCase())) {
      setNewSkill("");
      return;
    }
    const updated = { ...draft, skills: [...draft.skills, cleaned] };
    setNewSkill("");
    commitSave(updated);
  };

  const handleRemoveSkill = (skillToRemove: string) => {
    const updated = {
      ...draft,
      skills: draft.skills.filter((s) => s !== skillToRemove),
    };
    commitSave(updated);
  };

  const handleAddExperience = (e: FormEvent) => {
    e.preventDefault();
    if (!expForm.roleTitle.trim() || !expForm.company.trim()) return;
    const newEntry: WorkExperience = {
      id: `exp-${Date.now()}`,
      roleTitle: expForm.roleTitle.trim(),
      company: expForm.company.trim(),
      location: expForm.location.trim() || "United Kingdom",
      startDate: expForm.startDate.trim() || "2024-01",
      endDate: expForm.isCurrent ? "Present" : expForm.endDate.trim() || "Present",
      isCurrent: expForm.isCurrent,
      summary: expForm.summary.trim(),
      highlights: expForm.highlightsText
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean),
    };
    const updated = { ...draft, experience: [newEntry, ...draft.experience] };
    setExpForm({
      roleTitle: "",
      company: "",
      location: "",
      startDate: "",
      endDate: "",
      isCurrent: false,
      summary: "",
      highlightsText: "",
    });
    setShowAddExp(false);
    commitSave(updated);
  };

  const handleDeleteExperience = (id: string) => {
    const updated = {
      ...draft,
      experience: draft.experience.filter((item) => item.id !== id),
    };
    commitSave(updated);
  };

  const handleAddEducation = (e: FormEvent) => {
    e.preventDefault();
    if (!eduForm.degree.trim() || !eduForm.institution.trim()) return;
    const entry: EducationEntry = {
      id: `edu-${Date.now()}`,
      degree: eduForm.degree.trim(),
      institution: eduForm.institution.trim(),
      yearCompleted: eduForm.yearCompleted.trim() || "2024",
      notes: eduForm.notes.trim() || undefined,
    };
    const updated = { ...draft, education: [entry, ...draft.education] };
    setEduForm({ degree: "", institution: "", yearCompleted: "", notes: "" });
    setShowAddEdu(false);
    commitSave(updated);
  };

  const handleDeleteEducation = (id: string) => {
    const updated = {
      ...draft,
      education: draft.education.filter((item) => item.id !== id),
    };
    commitSave(updated);
  };

  const toggleArrangement = (arr: WorkArrangement) => {
    const exists = draft.preferences.workArrangements.includes(arr);
    const next = exists
      ? draft.preferences.workArrangements.filter((a) => a !== arr)
      : [...draft.preferences.workArrangements, arr];
    commitSave({
      ...draft,
      preferences: { ...draft.preferences, workArrangements: next },
    });
  };

  const toggleEmploymentType = (type: EmploymentType) => {
    const exists = draft.preferences.employmentTypes.includes(type);
    const next = exists
      ? draft.preferences.employmentTypes.filter((t) => t !== type)
      : [...draft.preferences.employmentTypes, type];
    commitSave({
      ...draft,
      preferences: { ...draft.preferences, employmentTypes: next },
    });
  };

  const handleAddDesiredRole = () => {
    const val = newDesiredRole.trim();
    if (!val) return;
    const updated = {
      ...draft,
      preferences: {
        ...draft.preferences,
        desiredRoles: [...draft.preferences.desiredRoles, val],
      },
    };
    setNewDesiredRole("");
    commitSave(updated);
  };

  const handleAddPreferredLocation = () => {
    const val = newLocation.trim();
    if (!val) return;
    const updated = {
      ...draft,
      preferences: {
        ...draft.preferences,
        preferredLocations: [...draft.preferences.preferredLocations, val],
      },
    };
    setNewLocation("");
    commitSave(updated);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#E6E3DA] pb-6">
        <div>
          <p className="text-xs font-bold text-[#1D4ED8]">Candidate Record</p>
          <h1 className="text-2xl sm:text-3xl font-black text-[#0F2342] tracking-tight mt-1">
            My Profile
          </h1>
          <p className="text-sm text-[#475569] mt-1">
            Every suitability assessment and AI-assisted draft draws exclusively from the
            verified details stored here.
          </p>
        </div>

        <div className="flex items-center gap-4 shrink-0">
          <div className="text-right">
            <p className="text-xs text-[#64748B]">Completeness</p>
            <p className="text-lg font-black text-[#0F2342] tabular-nums">
              {completion.percentage}%
            </p>
          </div>
          {savedNotice && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#F0FDF4] border border-[#BBF7D0] text-[#166534] text-xs font-bold rounded">
              <Check className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Profile saved</span>
            </span>
          )}
        </div>
      </div>

      {/* Section 1: Personal Info & Summary */}
      <form
        onSubmit={handleBasicSubmit}
        className="bg-white border border-[#E6E3DA] rounded-lg p-6 sm:p-8 space-y-6"
      >
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-[#0F2342]">
            Candidate Information &amp; Summary
          </h2>
          <button
            type="submit"
            className="px-4 py-2 bg-[#0F2342] hover:bg-[#16325C] text-white text-sm font-bold rounded-md transition-colors cursor-pointer"
          >
            Save Details
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label htmlFor="profile-name" className="block text-xs font-bold text-[#0F2342] mb-1.5">
              Full Name
            </label>
            <input
              id="profile-name"
              type="text"
              value={draft.fullName}
              onChange={(e) => setDraft({ ...draft, fullName: e.target.value })}
              className="w-full h-11 px-3 border border-[#D8D4CA] rounded-md text-sm text-[#0F2342] focus:outline-none focus:border-[#1D4ED8]"
            />
          </div>

          <div>
            <label htmlFor="profile-headline" className="block text-xs font-bold text-[#0F2342] mb-1.5">
              Professional Headline
            </label>
            <input
              id="profile-headline"
              type="text"
              value={draft.headline}
              onChange={(e) => setDraft({ ...draft, headline: e.target.value })}
              className="w-full h-11 px-3 border border-[#D8D4CA] rounded-md text-sm text-[#0F2342] focus:outline-none focus:border-[#1D4ED8]"
            />
          </div>

          <div>
            <label htmlFor="profile-location" className="block text-xs font-bold text-[#0F2342] mb-1.5">
              Location
            </label>
            <input
              id="profile-location"
              type="text"
              value={draft.location}
              onChange={(e) => setDraft({ ...draft, location: e.target.value })}
              className="w-full h-11 px-3 border border-[#D8D4CA] rounded-md text-sm text-[#0F2342] focus:outline-none focus:border-[#1D4ED8]"
            />
          </div>

          <div>
            <label htmlFor="profile-email" className="block text-xs font-bold text-[#0F2342] mb-1.5">
              Email Address
            </label>
            <input
              id="profile-email"
              type="email"
              value={draft.email}
              onChange={(e) => setDraft({ ...draft, email: e.target.value })}
              className="w-full h-11 px-3 border border-[#D8D4CA] rounded-md text-sm text-[#0F2342] focus:outline-none focus:border-[#1D4ED8]"
            />
          </div>

          <div>
            <label htmlFor="profile-phone" className="block text-xs font-bold text-[#0F2342] mb-1.5">
              Phone Number
            </label>
            <input
              id="profile-phone"
              type="text"
              value={draft.phone}
              onChange={(e) => setDraft({ ...draft, phone: e.target.value })}
              className="w-full h-11 px-3 border border-[#D8D4CA] rounded-md text-sm text-[#0F2342] focus:outline-none focus:border-[#1D4ED8]"
            />
          </div>

          <div>
            <label htmlFor="profile-linkedin" className="block text-xs font-bold text-[#0F2342] mb-1.5">
              LinkedIn or Portfolio URL
            </label>
            <input
              id="profile-linkedin"
              type="text"
              value={draft.linkedinUrl}
              onChange={(e) => setDraft({ ...draft, linkedinUrl: e.target.value })}
              className="w-full h-11 px-3 border border-[#D8D4CA] rounded-md text-sm text-[#0F2342] focus:outline-none focus:border-[#1D4ED8]"
            />
          </div>
        </div>

        <div>
          <label htmlFor="profile-summary" className="block text-xs font-bold text-[#0F2342] mb-1.5">
            Executive Summary
          </label>
          <textarea
            id="profile-summary"
            rows={4}
            value={draft.summary}
            onChange={(e) => setDraft({ ...draft, summary: e.target.value })}
            className="w-full p-3 border border-[#D8D4CA] rounded-md text-sm text-[#0F2342] leading-relaxed focus:outline-none focus:border-[#1D4ED8]"
          />
        </div>
      </form>

      {/* Section 2: Verified Skills */}
      <section className="bg-white border border-[#E6E3DA] rounded-lg p-6 sm:p-8 space-y-5">
        <div>
          <h2 className="text-lg font-bold text-[#0F2342]">Core Skills</h2>
          <p className="text-xs text-[#64748B] mt-0.5">
            List only skills you have applied directly in professional or academic work.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {draft.skills.map((skill) => (
            <div
              key={skill}
              className="flex items-center justify-between gap-2 px-3 py-2 bg-[#FAF9F6] border border-[#E6E3DA] rounded-md text-sm text-[#0F2342]"
            >
              <span className="truncate font-bold">{skill}</span>
              <button
                type="button"
                aria-label={`Remove ${skill}`}
                onClick={() => handleRemoveSkill(skill)}
                className="text-[#64748B] hover:text-[#DC2626] p-1 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          ))}
        </div>

        <form onSubmit={handleAddSkill} className="flex flex-col sm:flex-row gap-3 pt-2">
          <label htmlFor="new-skill-input" className="sr-only">
            Add a skill
          </label>
          <input
            id="new-skill-input"
            type="text"
            value={newSkill}
            onChange={(e) => setNewSkill(e.target.value)}
            placeholder="Add a verified skill (e.g., Stakeholder Management)"
            className="flex-1 h-11 px-3 border border-[#D8D4CA] rounded-md text-sm text-[#0F2342] focus:outline-none focus:border-[#1D4ED8]"
          />
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-1.5 px-4 h-11 bg-[#0F2342] hover:bg-[#16325C] text-white text-sm font-bold rounded-md transition-colors whitespace-nowrap cursor-pointer"
          >
            <Plus className="w-4 h-4" aria-hidden="true" />
            <span>Add Skill</span>
          </button>
        </form>
      </section>

      {/* Section 3: Work Experience */}
      <section className="bg-white border border-[#E6E3DA] rounded-lg p-6 sm:p-8 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-[#0F2342]">Work Experience</h2>
            <p className="text-xs text-[#64748B] mt-0.5">
              Chronological employment history and concrete achievements
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowAddExp((prev) => !prev)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-[#D8D4CA] hover:bg-[#FAF9F6] text-[#0F2342] text-xs font-bold rounded-md transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4" aria-hidden="true" />
            <span>{showAddExp ? "Cancel" : "Add Position"}</span>
          </button>
        </div>

        {showAddExp && (
          <form
            onSubmit={handleAddExperience}
            className="bg-[#FAF9F6] border border-[#E6E3DA] rounded-md p-5 space-y-4"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-[#0F2342] mb-1">
                  Role Title
                </label>
                <input
                  type="text"
                  required
                  value={expForm.roleTitle}
                  onChange={(e) => setExpForm({ ...expForm, roleTitle: e.target.value })}
                  placeholder="e.g. Programme Manager"
                  className="w-full h-10 px-3 bg-white border border-[#D8D4CA] rounded text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#0F2342] mb-1">
                  Company
                </label>
                <input
                  type="text"
                  required
                  value={expForm.company}
                  onChange={(e) => setExpForm({ ...expForm, company: e.target.value })}
                  placeholder="e.g. Acme Financial Ltd"
                  className="w-full h-10 px-3 bg-white border border-[#D8D4CA] rounded text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#0F2342] mb-1">
                  Location
                </label>
                <input
                  type="text"
                  value={expForm.location}
                  onChange={(e) => setExpForm({ ...expForm, location: e.target.value })}
                  placeholder="London (Hybrid)"
                  className="w-full h-10 px-3 bg-white border border-[#D8D4CA] rounded text-sm"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-xs font-bold text-[#0F2342] mb-1">
                    Start (YYYY-MM)
                  </label>
                  <input
                    type="text"
                    value={expForm.startDate}
                    onChange={(e) => setExpForm({ ...expForm, startDate: e.target.value })}
                    placeholder="2023-03"
                    className="w-full h-10 px-3 bg-white border border-[#D8D4CA] rounded text-sm tabular-nums"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#0F2342] mb-1">
                    End
                  </label>
                  <input
                    type="text"
                    disabled={expForm.isCurrent}
                    value={expForm.isCurrent ? "Present" : expForm.endDate}
                    onChange={(e) => setExpForm({ ...expForm, endDate: e.target.value })}
                    placeholder="2025-10"
                    className="w-full h-10 px-3 bg-white border border-[#D8D4CA] rounded text-sm tabular-nums disabled:bg-slate-100"
                  />
                </div>
              </div>
            </div>

            <label className="inline-flex items-center gap-2 text-xs font-bold text-[#0F2342] cursor-pointer">
              <input
                type="checkbox"
                checked={expForm.isCurrent}
                onChange={(e) => setExpForm({ ...expForm, isCurrent: e.target.checked })}
              />
              <span>I currently work in this role</span>
            </label>

            <div>
              <label className="block text-xs font-bold text-[#0F2342] mb-1">
                Role Summary
              </label>
              <textarea
                rows={2}
                value={expForm.summary}
                onChange={(e) => setExpForm({ ...expForm, summary: e.target.value })}
                className="w-full p-2.5 bg-white border border-[#D8D4CA] rounded text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#0F2342] mb-1">
                Key Achievements (one per line)
              </label>
              <textarea
                rows={3}
                value={expForm.highlightsText}
                onChange={(e) =>
                  setExpForm({ ...expForm, highlightsText: e.target.value })
                }
                placeholder="Reduced planning cycle from 4 weeks to 9 days..."
                className="w-full p-2.5 bg-white border border-[#D8D4CA] rounded text-sm"
              />
            </div>

            <button
              type="submit"
              className="px-4 py-2 bg-[#0F2342] hover:bg-[#16325C] text-white text-sm font-bold rounded-md cursor-pointer"
            >
              Save Position
            </button>
          </form>
        )}

        <div className="divide-y divide-[#E6E3DA]">
          {draft.experience.map((exp) => (
            <div key={exp.id} className="py-5 first:pt-0 last:pb-0">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-base font-bold text-[#0F2342]">{exp.roleTitle}</h3>
                  <p className="text-xs text-[#475569] mt-0.5">
                    {exp.company} · {exp.location} ·{" "}
                    <span className="tabular-nums">
                      {exp.startDate} – {exp.endDate}
                    </span>
                  </p>
                </div>
                <button
                  type="button"
                  aria-label={`Delete ${exp.roleTitle}`}
                  onClick={() => handleDeleteExperience(exp.id)}
                  className="text-[#64748B] hover:text-[#DC2626] p-1.5 cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
              {exp.summary && (
                <p className="mt-2.5 text-sm text-[#475569]">{exp.summary}</p>
              )}
              {exp.highlights.length > 0 && (
                <ul className="mt-3 space-y-1.5 list-disc list-inside text-sm text-[#0F2342]">
                  {exp.highlights.map((item, idx) => (
                    <li key={idx} className="leading-relaxed">
                      {item}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Section 4: Education & Certifications */}
      <section className="bg-white border border-[#E6E3DA] rounded-lg p-6 sm:p-8 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-lg font-bold text-[#0F2342]">
            Education &amp; Certifications
          </h2>
          <button
            type="button"
            onClick={() => setShowAddEdu((prev) => !prev)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-[#D8D4CA] hover:bg-[#FAF9F6] text-[#0F2342] text-xs font-bold rounded-md transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4" aria-hidden="true" />
            <span>{showAddEdu ? "Cancel" : "Add Qualification"}</span>
          </button>
        </div>

        {showAddEdu && (
          <form
            onSubmit={handleAddEducation}
            className="bg-[#FAF9F6] border border-[#E6E3DA] rounded-md p-5 space-y-4"
          >
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <input
                type="text"
                required
                value={eduForm.degree}
                onChange={(e) => setEduForm({ ...eduForm, degree: e.target.value })}
                placeholder="Degree or certificate"
                className="h-10 px-3 bg-white border border-[#D8D4CA] rounded text-sm"
              />
              <input
                type="text"
                required
                value={eduForm.institution}
                onChange={(e) => setEduForm({ ...eduForm, institution: e.target.value })}
                placeholder="Institution"
                className="h-10 px-3 bg-white border border-[#D8D4CA] rounded text-sm"
              />
              <input
                type="text"
                value={eduForm.yearCompleted}
                onChange={(e) => setEduForm({ ...eduForm, yearCompleted: e.target.value })}
                placeholder="Year (e.g. 2022)"
                className="h-10 px-3 bg-white border border-[#D8D4CA] rounded text-sm tabular-nums"
              />
            </div>
            <button
              type="submit"
              className="px-4 py-2 bg-[#0F2342] text-white text-sm font-bold rounded-md cursor-pointer"
            >
              Save Qualification
            </button>
          </form>
        )}

        <div className="divide-y divide-[#E6E3DA]">
          {draft.education.map((edu) => (
            <div key={edu.id} className="py-4 first:pt-0 last:pb-0 flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-bold text-[#0F2342]">{edu.degree}</p>
                <p className="text-xs text-[#475569] mt-0.5">
                  {edu.institution} · <span className="tabular-nums">{edu.yearCompleted}</span>
                  {edu.notes ? ` · ${edu.notes}` : ""}
                </p>
              </div>
              <button
                type="button"
                aria-label={`Remove ${edu.degree}`}
                onClick={() => handleDeleteEducation(edu.id)}
                className="text-[#64748B] hover:text-[#DC2626] p-1.5 cursor-pointer"
              >
                <Trash2 className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Section 5: Career Preferences */}
      <section className="bg-white border border-[#E6E3DA] rounded-lg p-6 sm:p-8 space-y-6">
        <h2 className="text-lg font-bold text-[#0F2342]">Career Preferences</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Desired Roles */}
          <div className="space-y-3">
            <p className="text-xs font-bold text-[#0F2342]">Target Role Titles</p>
            <ul className="space-y-2">
              {draft.preferences.desiredRoles.map((role) => (
                <li
                  key={role}
                  className="flex items-center justify-between px-3 py-2 bg-[#FAF9F6] border border-[#E6E3DA] rounded text-sm"
                >
                  <span>{role}</span>
                  <button
                    type="button"
                    aria-label={`Remove ${role}`}
                    onClick={() =>
                      commitSave({
                        ...draft,
                        preferences: {
                          ...draft.preferences,
                          desiredRoles: draft.preferences.desiredRoles.filter(
                            (r) => r !== role
                          ),
                        },
                      })
                    }
                    className="text-[#64748B] hover:text-[#DC2626] cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
            <div className="flex gap-2">
              <input
                type="text"
                value={newDesiredRole}
                onChange={(e) => setNewDesiredRole(e.target.value)}
                placeholder="Add target role"
                className="flex-1 h-10 px-3 border border-[#D8D4CA] rounded text-sm"
              />
              <button
                type="button"
                onClick={handleAddDesiredRole}
                className="px-3.5 h-10 bg-[#FAF9F6] border border-[#D8D4CA] text-xs font-bold rounded hover:bg-[#F4F2EC] cursor-pointer"
              >
                Add
              </button>
            </div>
          </div>

          {/* Preferred Locations */}
          <div className="space-y-3">
            <p className="text-xs font-bold text-[#0F2342]">Preferred Locations</p>
            <ul className="space-y-2">
              {draft.preferences.preferredLocations.map((loc) => (
                <li
                  key={loc}
                  className="flex items-center justify-between px-3 py-2 bg-[#FAF9F6] border border-[#E6E3DA] rounded text-sm"
                >
                  <span>{loc}</span>
                  <button
                    type="button"
                    aria-label={`Remove ${loc}`}
                    onClick={() =>
                      commitSave({
                        ...draft,
                        preferences: {
                          ...draft.preferences,
                          preferredLocations: draft.preferences.preferredLocations.filter(
                            (l) => l !== loc
                          ),
                        },
                      })
                    }
                    className="text-[#64748B] hover:text-[#DC2626] cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
            <div className="flex gap-2">
              <input
                type="text"
                value={newLocation}
                onChange={(e) => setNewLocation(e.target.value)}
                placeholder="Add preferred location"
                className="flex-1 h-10 px-3 border border-[#D8D4CA] rounded text-sm"
              />
              <button
                type="button"
                onClick={handleAddPreferredLocation}
                className="px-3.5 h-10 bg-[#FAF9F6] border border-[#D8D4CA] text-xs font-bold rounded hover:bg-[#F4F2EC] cursor-pointer"
              >
                Add
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 pt-4 border-t border-[#E6E3DA]">
          <div>
            <p className="text-xs font-bold text-[#0F2342] mb-2">Work Arrangement</p>
            <div className="space-y-2">
              {ALL_ARRANGEMENTS.map((arr) => (
                <label key={arr} className="flex items-center gap-2 text-sm cursor-pointer">
                  <input
                    type="checkbox"
                    checked={draft.preferences.workArrangements.includes(arr)}
                    onChange={() => toggleArrangement(arr)}
                  />
                  <span>{arr}</span>
                </label>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs font-bold text-[#0F2342] mb-2">Employment Type</p>
            <div className="space-y-2">
              {ALL_EMPLOYMENT_TYPES.map((type) => (
                <label key={type} className="flex items-center gap-2 text-sm cursor-pointer">
                  <input
                    type="checkbox"
                    checked={draft.preferences.employmentTypes.includes(type)}
                    onChange={() => toggleEmploymentType(type)}
                  />
                  <span>{type}</span>
                </label>
              ))}
            </div>
          </div>

          <div>
            <label htmlFor="pref-salary" className="block text-xs font-bold text-[#0F2342] mb-1.5">
              Minimum Compensation
            </label>
            <input
              id="pref-salary"
              type="text"
              value={draft.preferences.minimumSalary}
              onChange={(e) =>
                setDraft({
                  ...draft,
                  preferences: { ...draft.preferences, minimumSalary: e.target.value },
                })
              }
              onBlur={() => commitSave(draft)}
              className="w-full h-10 px-3 border border-[#D8D4CA] rounded text-sm tabular-nums"
            />
          </div>

          <div>
            <label htmlFor="pref-notice" className="block text-xs font-bold text-[#0F2342] mb-1.5">
              Notice Period
            </label>
            <input
              id="pref-notice"
              type="text"
              value={draft.preferences.noticePeriod}
              onChange={(e) =>
                setDraft({
                  ...draft,
                  preferences: { ...draft.preferences, noticePeriod: e.target.value },
                })
              }
              onBlur={() => commitSave(draft)}
              className="w-full h-10 px-3 border border-[#D8D4CA] rounded text-sm"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
