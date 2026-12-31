"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  Award,
  BookOpenCheck,
  CheckCircle2,
  MapPin,
  Plus,
  Search,
  ShieldCheck,
  Users,
  X,
} from "lucide-react";
import {
  NOTABLE_FIELDS,
  NOTABLE_FIGURES,
  NotableField,
  NotableFigure,
  STANDARD_REGIONS,
  StandardRegion,
} from "@/data/notableFigures";
import type {
  CommunitySubmission,
  NotableSubmissionPayload,
} from "@/lib/submissionsStore";

function submissionToNotable(sub: CommunitySubmission): NotableFigure {
  const p = sub.payload as NotableSubmissionPayload;
  const initials = p.name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? "")
    .join("");
  return {
    id: sub.id,
    name: p.name,
    lifespan: p.lifespan || "Historical / Modern",
    field: p.field,
    regions: p.regions?.length ? p.regions : ["Gujarat / India"],
    ancestralOrigin: p.ancestralOrigin,
    branch: p.branch,
    roleTitle: p.roleTitle,
    biography: p.biography,
    keyMilestones: [
      `Nominated by ${p.submittedBy || "Community Historian"} and verified by Portal Curators.`,
    ],
    verificationStatus: "Community Archive Verified",
    sourceCitation: p.sourceCitation,
    monogram: initials || "SB",
  };
}
import { ArchivalPhoto } from "@/components/ArchivalPhoto";
import {
  ArchivalBlockquote,
  SourcesBibliography,
} from "@/components/CitationsSection";
import { ARCHIVAL_QUOTES, getReferencesByIds } from "@/data/citations";

export default function NotablePage() {
  const [figures, setFigures] = useState<NotableFigure[]>(NOTABLE_FIGURES);
  const [fieldFilter, setFieldFilter] = useState<"All" | NotableField>("All");
  const [regionFilter, setRegionFilter] = useState<"All" | StandardRegion>(
    "All"
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [suggestOpen, setSuggestOpen] = useState(false);
  const [suggestSubmitting, setSuggestSubmitting] = useState(false);
  const [suggestSubmitted, setSuggestSubmitted] = useState(false);
  const [suggestError, setSuggestError] = useState<string | null>(null);
  const [nomName, setNomName] = useState("");
  const [nomField, setNomField] = useState<NotableField>(NOTABLE_FIELDS[0]);
  const [nomRegion, setNomRegion] = useState<StandardRegion>("Gujarat / India");
  const [nomOrigin, setNomOrigin] = useState("");
  const [nomCitations, setNomCitations] = useState("");

  useEffect(() => {
    let active = true;
    async function loadApproved() {
      try {
        const res = await fetch(
          "/api/submissions?status=approved&type=notable",
          { cache: "no-store" }
        );
        if (!res.ok) return;
        const data = (await res.json()) as {
          submissions?: CommunitySubmission[];
        };
        if (active && Array.isArray(data.submissions)) {
          const approved = data.submissions.map(submissionToNotable);
          setFigures([...approved, ...NOTABLE_FIGURES]);
        }
      } catch {
        // Keep seeded figures
      }
    }
    loadApproved();
    return () => {
      active = false;
    };
  }, []);

  // Only show standardized single-region tags that actually have figures (plus clean order)
  const activeRegionOptions = useMemo(() => {
    return STANDARD_REGIONS.filter((reg) =>
      figures.some((f) => f.regions.includes(reg))
    );
  }, [figures]);

  const filteredFigures = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return figures.filter((f) => {
      if (fieldFilter !== "All" && f.field !== fieldFilter) return false;
      if (regionFilter !== "All" && !f.regions.includes(regionFilter)) {
        return false;
      }
      if (!q) return true;
      return (
        f.name.toLowerCase().includes(q) ||
        f.roleTitle.toLowerCase().includes(q) ||
        f.ancestralOrigin.toLowerCase().includes(q) ||
        f.branch.toLowerCase().includes(q) ||
        f.biography.toLowerCase().includes(q)
      );
    });
  }, [figures, fieldFilter, regionFilter, searchQuery]);

  const refs = getReferencesByIds([
    "mirat-i-ahmadi",
    "misra-1964",
    "das-gupta-1979",
    "kathrada-memoirs",
    "vahed-indian-ocean",
  ]);

  return (
    <div className="pb-16">
      {/* Header */}
      <section className="haveli-lattice border-b border-archival-border bg-sand/50 py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest text-terracotta uppercase">
                <Users className="h-4 w-4" />
                <span>
                  Source-Verified Biographical Directory ({NOTABLE_FIGURES.length}{" "}
                  Profiles)
                </span>
              </div>
              <h1 className="mt-2 font-serif text-4xl font-bold text-indigo-ink sm:text-5xl">
                Notable Sunni Bohras Across History
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
                Spanning the Mughal Empire to the 21st century—historically
                verified jurists, maritime merchants, anti-apartheid leaders,
                scholars, scientists, parliamentarians, and athletes of Sunni
                Bohra heritage.
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                setSuggestSubmitted(false);
                setSuggestOpen(true);
              }}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-indigo-ink px-5 py-3 text-sm font-semibold text-alabaster shadow-md transition hover:bg-brass"
            >
              <Plus className="h-4 w-4" />
              <span>Suggest a Notable Figure</span>
            </button>
          </div>

          {/* Field & Clean Single-Region Filters */}
          <div className="mt-8 space-y-4">
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setFieldFilter("All")}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                  fieldFilter === "All"
                    ? "bg-indigo-ink text-alabaster"
                    : "border border-archival-border-strong bg-alabaster text-charcoal hover:border-brass"
                }`}
              >
                All Fields ({NOTABLE_FIGURES.length})
              </button>
              {NOTABLE_FIELDS.map((field) => (
                <button
                  key={field}
                  type="button"
                  onClick={() => setFieldFilter(field)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                    fieldFilter === field
                      ? "bg-indigo-ink text-alabaster"
                      : "border border-archival-border-strong bg-alabaster text-charcoal hover:border-brass"
                  }`}
                >
                  {field}
                </button>
              ))}
            </div>

            {/* Clean Standardized Single-Region Filter Pills */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold text-muted">Region:</span>
              <button
                type="button"
                onClick={() => setRegionFilter("All")}
                className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                  regionFilter === "All"
                    ? "bg-terracotta text-alabaster"
                    : "border border-archival-border-strong bg-alabaster text-charcoal hover:border-terracotta"
                }`}
              >
                All Regions
              </button>
              {activeRegionOptions.map((reg) => (
                <button
                  key={reg}
                  type="button"
                  onClick={() => setRegionFilter(reg)}
                  className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                    regionFilter === reg
                      ? "bg-terracotta text-alabaster"
                      : "border border-archival-border-strong bg-alabaster text-charcoal hover:border-terracotta"
                  }`}
                >
                  {reg}
                </button>
              ))}
            </div>

            <div className="relative max-w-xl">
              <Search className="pointer-events-none absolute start-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by name, village origin, branch, or historical role..."
                className="w-full rounded-full border border-archival-border-strong bg-alabaster py-2 ps-10 pe-4 text-sm text-charcoal placeholder:text-muted/70 focus:border-brass focus:outline-none"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Integrity Notice */}
      <section className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
        <div className="flex items-start gap-3 rounded-2xl border border-brass/35 bg-alabaster p-4 text-xs leading-relaxed text-muted">
          <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-brass" />
          <div>
            <strong className="text-indigo-ink">
              Editorial Verification Standard:
            </strong>{" "}
            Every individual biography carries a verification status and
            published citation to maintain scholarly accuracy and avoid
            conflating Sunni Bohras with Dawoodi Bohras, Memons, or Khojas.
            Portraits are exclusively authentic Wikimedia Commons photographs
            with license attribution; where no public-domain portrait exists, an
            archival monogram plate is displayed.
          </div>
        </div>
      </section>

      {/* Notable Figures Grid */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {filteredFigures.length === 0 ? (
          <div className="archival-card rounded-2xl p-10 text-center text-muted">
            No notable figures matched your current filter. Try choosing
            &ldquo;All Fields&rdquo; or &ldquo;All Regions&rdquo;.
          </div>
        ) : (
          <div className="grid gap-6 lg:grid-cols-2">
            {filteredFigures.map((fig) => (
              <article
                key={fig.id}
                id={fig.id}
                className="archival-card flex flex-col justify-between overflow-hidden rounded-2xl"
              >
                <div>
                  {/* Verified Wikimedia Portrait OR Clean Archival Monogram Plate */}
                  <ArchivalPhoto
                    src={fig.photoUrl}
                    alt={fig.name}
                    caption={
                      fig.photoUrl
                        ? `${fig.name} · Source: ${fig.photoCredit ?? "Wikimedia Commons"}`
                        : `${fig.name} (${fig.lifespan}) · Biographical Archive Record`
                    }
                    credit={fig.photoCredit}
                    license={fig.photoLicense}
                    monogram={fig.monogram}
                    subtitle={fig.roleTitle}
                    aspectClass="aspect-[16/9]"
                    objectPosition="object-top"
                  />

                  <div className="p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded-full bg-indigo-ink px-3 py-0.5 text-[11px] font-semibold text-alabaster">
                        {fig.field}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-brass/15 px-2.5 py-0.5 text-[11px] font-semibold text-brass">
                        <BookOpenCheck className="h-3.5 w-3.5" />
                        <span>{fig.verificationStatus}</span>
                      </span>
                    </div>

                    <div className="mt-4 flex items-baseline justify-between gap-2">
                      <h2 className="font-serif text-3xl font-bold text-indigo-ink">
                        {fig.name}
                      </h2>
                      <span className="shrink-0 font-mono text-xs font-semibold text-muted">
                        {fig.lifespan}
                      </span>
                    </div>

                    <p className="mt-1 text-sm font-semibold text-terracotta">
                      {fig.roleTitle}
                    </p>

                    <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-muted">
                      {fig.regions.map((reg) => (
                        <span
                          key={reg}
                          className="inline-flex items-center gap-1 rounded-full bg-sand px-2.5 py-0.5 font-medium text-indigo-ink"
                        >
                          <MapPin className="h-3 w-3 text-terracotta" />
                          {reg}
                        </span>
                      ))}
                      <span className="text-xs text-muted">· {fig.branch}</span>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-charcoal">
                      {fig.biography}
                    </p>

                    <div className="mt-5">
                      <p className="flex items-center gap-1.5 text-xs font-semibold tracking-wider text-indigo-ink uppercase">
                        <Award className="h-3.5 w-3.5 text-brass" />
                        <span>Key Historical Milestones</span>
                      </p>
                      <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-muted">
                        {fig.keyMilestones.map((m, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brass" />
                            <span>{m}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="mx-6 mb-6 rounded-xl border border-archival-border bg-parchment p-3.5 text-[11px] text-muted">
                  <p>
                    <strong className="text-indigo-ink">
                      Ancestral Origin:
                    </strong>{" "}
                    {fig.ancestralOrigin}
                  </p>
                  <p className="mt-1">
                    <strong className="text-indigo-ink">
                      Source Citation:
                    </strong>{" "}
                    {fig.sourceCitation}
                  </p>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Editorial Pull-Quote */}
      <section className="mx-auto max-w-5xl px-4 pt-6 sm:px-6 lg:px-8">
        <ArchivalBlockquote quote={ARCHIVAL_QUOTES["kathrada-heritage"]} />
      </section>

      <SourcesBibliography references={refs} />

      {/* Suggest a Notable Figure Modal */}
      {suggestOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-indigo-ink/65 p-4 backdrop-blur-xs"
          onClick={() => setSuggestOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Suggest a Notable Sunni Bohra Figure"
        >
          <div
            className="w-full max-w-lg overflow-hidden rounded-2xl border border-archival-border-strong bg-alabaster shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between bg-indigo-ink px-6 py-4 text-alabaster">
              <div>
                <h2 className="font-serif text-2xl font-bold">
                  Suggest a Notable Figure
                </h2>
                <p className="text-xs text-alabaster/75">
                  Reviewed by community historians prior to publication.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSuggestOpen(false)}
                className="rounded-lg p-1 text-alabaster/70 hover:text-alabaster"
                aria-label="Close modal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {suggestSubmitted ? (
              <div className="p-10 text-center">
                <CheckCircle2 className="mx-auto h-11 w-11 text-brass" />
                <h3 className="mt-3 font-serif text-2xl font-bold text-indigo-ink">
                  Nomination Received for Curator Review
                </h3>
                <p className="mt-2 text-sm text-muted">
                  Thank you! Your submission has been received and is pending
                  review by the archive curators.
                </p>
                <button
                  type="button"
                  onClick={() => setSuggestOpen(false)}
                  className="mt-5 rounded-full bg-indigo-ink px-5 py-2 text-xs font-semibold text-alabaster"
                >
                  Close
                </button>
              </div>
            ) : (
              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  if (suggestSubmitting) return;
                  setSuggestSubmitting(true);
                  setSuggestError(null);
                  try {
                    const queueRes = await fetch("/api/submissions", {
                      method: "POST",
                      headers: { "Content-Type": "application/json" },
                      body: JSON.stringify({
                        type: "notable",
                        payload: {
                          name: nomName.trim(),
                          lifespan: "Historical / Modern",
                          field: nomField,
                          regions: [nomRegion],
                          ancestralOrigin: nomOrigin.trim(),
                          branch: nomOrigin.trim(),
                          roleTitle: `${nomField} · Community Nominated`,
                          biography: nomCitations.trim(),
                          sourceCitation: nomCitations.trim(),
                          submittedBy: "Community Historian",
                        },
                      }),
                    });

                    if (!queueRes.ok) {
                      const errData = (await queueRes.json().catch(() => ({}))) as {
                        error?: string;
                        details?: string;
                      };
                      setSuggestError(
                        errData.details
                          ? `${errData.error ?? "Failed to save nomination."} (${errData.details})`
                          : errData.error ?? "Unable to submit right now."
                      );
                      setSuggestSubmitting(false);
                      return;
                    }

                    const payload = new FormData();
                    payload.append(
                      "_subject",
                      `[Sunni Bohra Notable Figure Pending Review] ${nomName}`
                    );
                    payload.append("_template", "table");
                    payload.append("_captcha", "false");
                    payload.append("Full_Name_Lifespan", nomName);
                    payload.append("Field", nomField);
                    payload.append("Region", nomRegion);
                    payload.append("Ancestral_Village_Branch", nomOrigin);
                    payload.append("Source_Citations", nomCitations);
                    fetch("https://formsubmit.co/ajax/yusufolia21@gmail.com", {
                      method: "POST",
                      body: payload,
                      headers: { Accept: "application/json" },
                    }).catch(() => undefined);

                    setSuggestSubmitting(false);
                    setSuggestSubmitted(true);
                    setNomName("");
                    setNomOrigin("");
                    setNomCitations("");
                  } catch {
                    setSuggestError("Network error while submitting. Please try again.");
                    setSuggestSubmitting(false);
                  }
                }}
                className="space-y-4 p-6"
              >
                {suggestError && (
                  <div className="rounded-xl border border-terracotta/40 bg-terracotta/10 px-4 py-2.5 text-xs font-medium text-terracotta">
                    {suggestError}
                  </div>
                )}
                <div>
                  <label className="block text-xs font-semibold text-indigo-ink">
                    Full Name &amp; Lifespan *
                  </label>
                  <input
                    required
                    type="text"
                    value={nomName}
                    onChange={(e) => setNomName(e.target.value)}
                    placeholder="e.g., Dr. Fatima Patel (1935–2018)"
                    className="mt-1 w-full rounded-xl border border-archival-border-strong bg-parchment px-3.5 py-2 text-sm focus:border-brass focus:outline-none"
                  />
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold text-indigo-ink">
                      Field
                    </label>
                    <select
                      value={nomField}
                      onChange={(e) =>
                        setNomField(e.target.value as NotableField)
                      }
                      className="mt-1 w-full rounded-xl border border-archival-border-strong bg-parchment px-3.5 py-2 text-sm focus:border-brass focus:outline-none"
                    >
                      {NOTABLE_FIELDS.map((f) => (
                        <option key={f} value={f}>
                          {f}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-indigo-ink">
                      Primary Region
                    </label>
                    <select
                      value={nomRegion}
                      onChange={(e) =>
                        setNomRegion(e.target.value as StandardRegion)
                      }
                      className="mt-1 w-full rounded-xl border border-archival-border-strong bg-parchment px-3.5 py-2 text-sm focus:border-brass focus:outline-none"
                    >
                      {STANDARD_REGIONS.map((r) => (
                        <option key={r} value={r}>
                          {r}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-indigo-ink">
                    Ancestral Village / Branch *
                  </label>
                  <input
                    required
                    type="text"
                    value={nomOrigin}
                    onChange={(e) => setNomOrigin(e.target.value)}
                    placeholder="e.g., Kholvad · Surti Sunni Bohra"
                    className="mt-1 w-full rounded-xl border border-archival-border-strong bg-parchment px-3.5 py-2 text-sm focus:border-brass focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-indigo-ink">
                    Biography &amp; Published Source Citation(s) *
                  </label>
                  <textarea
                    required
                    rows={3}
                    value={nomCitations}
                    onChange={(e) => setNomCitations(e.target.value)}
                    placeholder="Provide biographical summary and published books, archival records, or verified institutional links confirming Sunni Bohra heritage..."
                    className="mt-1 w-full rounded-xl border border-archival-border-strong bg-parchment px-3.5 py-2 text-sm focus:border-brass focus:outline-none"
                  />
                </div>
                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setSuggestOpen(false)}
                    className="rounded-full px-4 py-2 text-xs font-semibold text-muted"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={suggestSubmitting}
                    className="rounded-full bg-brass px-5 py-2 text-xs font-semibold text-alabaster hover:bg-brass-bright disabled:opacity-60"
                  >
                    {suggestSubmitting ? "Submitting..." : "Submit Nomination"}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
