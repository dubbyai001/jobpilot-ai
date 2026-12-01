import { useState } from "react";
import {
  AlertCircle,
  BookmarkCheck,
  Check,
  Copy,
  FileText,
  Loader2,
  ShieldCheck,
} from "lucide-react";
import {
  ApplicationDraft,
  ApplicationDraftMode,
  CandidateProfile,
  DraftTone,
  Vacancy,
} from "../types/career";
import { requestApplicationDraft } from "../services/aiService";

interface AssistantPageProps {
  profile: CandidateProfile;
  vacancies: Vacancy[];
  initialVacancyId: string;
  savedDrafts: ApplicationDraft[];
  onSaveDraft: (draft: ApplicationDraft, vacancy: Vacancy) => void;
  onSelectVacancyId?: (vacancyId: string) => void;
}

const TONES: DraftTone[] = [
  "Measured & Executive",
  "Warm & Collaborative",
  "Concise & Direct",
];

export function AssistantPage({
  profile,
  vacancies,
  initialVacancyId,
  savedDrafts,
  onSaveDraft,
  onSelectVacancyId,
}: AssistantPageProps) {
  const [selectedVacancyId, setSelectedVacancyId] = useState<string>(
    initialVacancyId || vacancies[0]?.id || ""
  );
  const [mode, setMode] = useState<ApplicationDraftMode>("cover-letter");
  const [tone, setTone] = useState<DraftTone>("Measured & Executive");
  const [emphasisNotes, setEmphasisNotes] = useState("");

  const matchingExistingDraft = savedDrafts.find(
    (d) => d.vacancyId === selectedVacancyId && d.mode === mode
  );

  const [activeDraft, setActiveDraft] = useState<ApplicationDraft | undefined>(
    matchingExistingDraft ?? savedDrafts[0]
  );
  const [editableContent, setEditableContent] = useState<string>(
    (matchingExistingDraft ?? savedDrafts[0])?.content ?? ""
  );

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [savedConfirmed, setSavedConfirmed] = useState(false);

  const selectedVacancy =
    vacancies.find((v) => v.id === selectedVacancyId) ?? vacancies[0];

  const handleVacancyChange = (newId: string) => {
    setSelectedVacancyId(newId);
    onSelectVacancyId?.(newId);
    setErrorMsg(null);
    const existing = savedDrafts.find((d) => d.vacancyId === newId && d.mode === mode);
    if (existing) {
      setActiveDraft(existing);
      setEditableContent(existing.content);
    } else {
      setActiveDraft(undefined);
      setEditableContent("");
    }
  };

  const handleModeChange = (nextMode: ApplicationDraftMode) => {
    setMode(nextMode);
    setErrorMsg(null);
    const existing = savedDrafts.find(
      (d) => d.vacancyId === selectedVacancyId && d.mode === nextMode
    );
    if (existing) {
      setActiveDraft(existing);
      setEditableContent(existing.content);
    } else {
      setActiveDraft(undefined);
      setEditableContent("");
    }
  };

  const handleGenerate = async () => {
    if (!selectedVacancy) return;
    setLoading(true);
    setErrorMsg(null);
    setSavedConfirmed(false);

    try {
      const generated = await requestApplicationDraft({
        candidateProfile: profile,
        vacancy: selectedVacancy,
        mode,
        tone,
        emphasisNotes,
      });
      setActiveDraft(generated);
      setEditableContent(generated.content);
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : "Unable to generate application draft right now."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async () => {
    if (!editableContent.trim()) return;
    try {
      await navigator.clipboard.writeText(editableContent);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSaveToTracker = () => {
    if (!selectedVacancy || !editableContent.trim()) return;
    const draftToSave: ApplicationDraft = activeDraft
      ? {
          ...activeDraft,
          content: editableContent,
          updatedAt: new Date().toISOString().slice(0, 10),
        }
      : {
          id: `draft-${Date.now()}`,
          vacancyId: selectedVacancy.id,
          mode,
          tone,
          draftTitle: `${
            mode === "cv-summary" ? "CV Summary" : "Cover Letter"
          } — ${selectedVacancy.company}`,
          content: editableContent,
          groundedFactsUsed: ["Edited manually by candidate from profile records"],
          honestyCheckNote: "Reviewed and confirmed by candidate.",
          updatedAt: new Date().toISOString().slice(0, 10),
        };

    setActiveDraft(draftToSave);
    onSaveDraft(draftToSave, selectedVacancy);
    setSavedConfirmed(true);
    setTimeout(() => setSavedConfirmed(false), 3000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#E6E3DA] pb-6">
        <div>
          <p className="text-xs font-bold text-[#1D4ED8]">Truthful AI Drafting</p>
          <h1 className="text-2xl sm:text-3xl font-black text-[#0F2342] tracking-tight mt-1">
            Application Assistant
          </h1>
          <p className="text-sm text-[#475569] mt-1 max-w-2xl">
            Prepare tailored CV summaries and cover letters grounded strictly in{" "}
            <span className="font-bold text-[#0F2342]">{profile.fullName}</span>'s verified
            experience. No credentials or metrics are ever fabricated.
          </p>
        </div>

        <div className="inline-flex items-center gap-2 px-3.5 py-2 bg-[#FAF9F6] border border-[#E6E3DA] rounded-md text-xs font-bold text-[#0F2342] shrink-0">
          <ShieldCheck className="w-4 h-4 text-[#16A34A]" aria-hidden="true" />
          <span>Strict profile-grounded mode active</span>
        </div>
      </div>

      {/* Main Split: Configuration (4 cols) + Document Editor & Grounding Proof (8 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Controls */}
        <section className="lg:col-span-4 bg-white border border-[#E6E3DA] rounded-lg p-6 space-y-6">
          <div>
            <label
              htmlFor="assistant-vacancy-select"
              className="block text-xs font-bold text-[#0F2342] mb-1.5"
            >
              Target Vacancy
            </label>
            <select
              id="assistant-vacancy-select"
              value={selectedVacancyId}
              onChange={(e) => handleVacancyChange(e.target.value)}
              className="w-full h-11 px-3 border border-[#D8D4CA] rounded-md text-sm text-[#0F2342] bg-white focus:outline-none focus:border-[#1D4ED8]"
            >
              {vacancies.map((vac) => (
                <option key={vac.id} value={vac.id}>
                  {vac.title} — {vac.company}
                </option>
              ))}
            </select>
            {selectedVacancy && (
              <p className="mt-2 text-xs text-[#64748B]">
                {selectedVacancy.location} · {selectedVacancy.arrangement} ·{" "}
                {selectedVacancy.salaryRange}
              </p>
            )}
          </div>

          <div>
            <p className="text-xs font-bold text-[#0F2342] mb-2">Document Type</p>
            <div className="grid grid-cols-2 gap-1 p-1 bg-[#F4F2EC] rounded-md">
              <button
                type="button"
                onClick={() => handleModeChange("cv-summary")}
                className={`py-2 px-3 text-xs font-bold rounded transition-colors cursor-pointer whitespace-nowrap ${
                  mode === "cv-summary"
                    ? "bg-white text-[#0F2342] shadow-sm"
                    : "text-[#475569] hover:text-[#0F2342]"
                }`}
              >
                CV Summary
              </button>
              <button
                type="button"
                onClick={() => handleModeChange("cover-letter")}
                className={`py-2 px-3 text-xs font-bold rounded transition-colors cursor-pointer whitespace-nowrap ${
                  mode === "cover-letter"
                    ? "bg-white text-[#0F2342] shadow-sm"
                    : "text-[#475569] hover:text-[#0F2342]"
                }`}
              >
                Cover Letter
              </button>
            </div>
          </div>

          <div>
            <label
              htmlFor="assistant-tone-select"
              className="block text-xs font-bold text-[#0F2342] mb-1.5"
            >
              Writing Tone
            </label>
            <select
              id="assistant-tone-select"
              value={tone}
              onChange={(e) => setTone(e.target.value as DraftTone)}
              className="w-full h-11 px-3 border border-[#D8D4CA] rounded-md text-sm text-[#0F2342] bg-white focus:outline-none focus:border-[#1D4ED8]"
            >
              {TONES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="assistant-emphasis"
              className="block text-xs font-bold text-[#0F2342] mb-1.5"
            >
              Candidate Focus Notes (Optional)
            </label>
            <textarea
              id="assistant-emphasis"
              rows={3}
              value={emphasisNotes}
              onChange={(e) => setEmphasisNotes(e.target.value)}
              placeholder="e.g. Highlight reducing quarterly planning cycles at Northbridge Ledger and NHS compliance coordination."
              className="w-full p-3 border border-[#D8D4CA] rounded-md text-sm text-[#0F2342] placeholder:text-[#64748B] focus:outline-none focus:border-[#1D4ED8]"
            />
          </div>

          <button
            type="button"
            disabled={loading || !selectedVacancy}
            onClick={handleGenerate}
            className="w-full py-2.5 px-4 bg-[#0F2342] hover:bg-[#16325C] disabled:opacity-60 text-white text-sm font-bold rounded-md transition-colors flex items-center justify-center gap-2 cursor-pointer"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                <span>Drafting with Gemini…</span>
              </>
            ) : (
              <>
                <FileText className="w-4 h-4" aria-hidden="true" />
                <span>
                  {editableContent ? "Regenerate Draft" : "Generate Tailored Draft"}
                </span>
              </>
            )}
          </button>

          {savedDrafts.length > 0 && (
            <div className="pt-4 border-t border-[#E6E3DA] space-y-2">
              <p className="text-xs font-bold text-[#0F2342]">Saved Drafts</p>
              <ul className="space-y-1.5">
                {savedDrafts.map((draftItem) => (
                  <li key={draftItem.id}>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedVacancyId(draftItem.vacancyId);
                        setMode(draftItem.mode);
                        setActiveDraft(draftItem);
                        setEditableContent(draftItem.content);
                      }}
                      className="w-full text-left px-3 py-2 rounded bg-[#FAF9F6] hover:bg-[#F4F2EC] border border-[#E6E3DA] text-xs cursor-pointer"
                    >
                      <p className="font-bold text-[#0F2342] truncate">
                        {draftItem.draftTitle}
                      </p>
                      <p className="text-[#64748B] tabular-nums mt-0.5">
                        Updated {draftItem.updatedAt}
                      </p>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>

        {/* Right Draft Editor & Grounded Verification */}
        <section className="lg:col-span-8 space-y-6">
          {errorMsg && (
            <div
              role="alert"
              className="bg-[#FEF2F2] border border-[#FECACA] rounded-lg p-4 flex items-start gap-3 text-sm text-[#991B1B]"
            >
              <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true" />
              <div>
                <p className="font-bold">Draft generation failed</p>
                <p className="text-xs mt-1">{errorMsg}</p>
              </div>
            </div>
          )}

          <div className="bg-white border border-[#E6E3DA] rounded-lg p-6 sm:p-8 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#E6E3DA]">
              <div>
                <h2 className="text-lg font-bold text-[#0F2342]">
                  {activeDraft?.draftTitle ||
                    `${
                      mode === "cv-summary" ? "Tailored CV Summary" : "Tailored Cover Letter"
                    } — ${selectedVacancy?.company ?? ""}`}
                </h2>
                <p className="text-xs text-[#64748B] mt-0.5">
                  Review and refine the text below before copying or saving to your tracker.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  disabled={!editableContent.trim()}
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-[#D8D4CA] hover:bg-[#FAF9F6] disabled:opacity-50 text-[#0F2342] text-xs font-bold rounded-md transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#16A34A]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copy Text</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  disabled={!editableContent.trim()}
                  onClick={handleSaveToTracker}
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#1D4ED8] hover:bg-[#1E40AF] disabled:opacity-50 text-white text-xs font-bold rounded-md transition-colors cursor-pointer"
                >
                  <BookmarkCheck className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{savedConfirmed ? "Saved to Tracker" : "Save to Tracker"}</span>
                </button>
              </div>
            </div>

            {loading ? (
              <div className="py-16 text-center space-y-3" aria-live="polite">
                <Loader2
                  className="w-6 h-6 animate-spin text-[#1D4ED8] mx-auto"
                  aria-hidden="true"
                />
                <p className="text-sm font-bold text-[#0F2342]">
                  Composing truthful draft from {profile.fullName}'s career record…
                </p>
                <p className="text-xs text-[#64748B]">
                  Cross-checking employers, dates, and outcomes against vacancy criteria.
                </p>
              </div>
            ) : (
              <div>
                <label htmlFor="draft-editor" className="sr-only">
                  Application draft editor
                </label>
                <textarea
                  id="draft-editor"
                  rows={16}
                  value={editableContent}
                  onChange={(e) => setEditableContent(e.target.value)}
                  placeholder="Select a vacancy and click 'Generate Tailored Draft' to create a CV summary or cover letter grounded strictly in your profile."
                  className="w-full p-4 bg-[#FAF9F6] border border-[#E6E3DA] rounded-md text-sm text-[#0F2342] leading-relaxed focus:outline-none focus:border-[#1D4ED8]"
                />
              </div>
            )}
          </div>

          {/* Grounded Facts Verification Box */}
          {activeDraft && (
            <div className="bg-white border border-[#E6E3DA] rounded-lg p-6 space-y-4">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#16A34A]" aria-hidden="true" />
                <h3 className="text-sm font-bold text-[#0F2342]">
                  Verification &amp; Source Facts Used
                </h3>
              </div>

              <ul className="space-y-1.5 list-disc list-inside text-xs text-[#334155]">
                {activeDraft.groundedFactsUsed.map((fact, idx) => (
                  <li key={idx}>{fact}</li>
                ))}
              </ul>

              {activeDraft.honestyCheckNote && (
                <p className="text-xs text-[#475569] pt-3 border-t border-[#E6E3DA]">
                  <span className="font-bold text-[#0F2342]">Truthfulness check:</span>{" "}
                  {activeDraft.honestyCheckNote}
                </p>
              )}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
