"use client";

import React, { useMemo, useState } from "react";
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
} from "@/data/notableFigures";

export default function NotablePage() {
  const [fieldFilter, setFieldFilter] = useState<"All" | NotableField>("All");
  const [regionFilter, setRegionFilter] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [suggestOpen, setSuggestOpen] = useState(false);
  const [suggestSubmitted, setSuggestSubmitted] = useState(false);

  const regions = useMemo(() => {
    const set = new Set(NOTABLE_FIGURES.map((f) => f.region));
    return ["All", ...Array.from(set)];
  }, []);

  const filteredFigures = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return NOTABLE_FIGURES.filter((f) => {
      if (fieldFilter !== "All" && f.field !== fieldFilter) return false;
      if (regionFilter !== "All" && f.region !== regionFilter) return false;
      if (!q) return true;
      return (
        f.name.toLowerCase().includes(q) ||
        f.roleTitle.toLowerCase().includes(q) ||
        f.ancestralOrigin.toLowerCase().includes(q) ||
        f.biography.toLowerCase().includes(q)
      );
    });
  }, [fieldFilter, regionFilter, searchQuery]);

  return (
    <div className="pb-16">
      {/* Header */}
      <section className="haveli-lattice border-b border-archival-border bg-sand/50 py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest text-terracotta uppercase">
                <Users className="h-4 w-4" />
                <span>Source-Verified Biographical Directory</span>
              </div>
              <h1 className="mt-2 font-serif text-4xl font-bold text-indigo-ink sm:text-5xl">
                Notable Sunni Bohras Across History
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
                Documenting historically verified anti-apartheid leaders,
                parliamentarians, Islamic scholars, and civic philanthropists of
                Sunni Bohra heritage—strictly cited to prevent communal
                conflation.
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

          {/* Filters */}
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
                All Fields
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

            <div className="flex flex-col gap-3 sm:flex-row">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute start-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by name, village origin, or historical role..."
                  className="w-full rounded-full border border-archival-border-strong bg-alabaster py-2 ps-10 pe-4 text-sm text-charcoal placeholder:text-muted/70 focus:border-brass focus:outline-none"
                />
              </div>

              <select
                value={regionFilter}
                onChange={(e) => setRegionFilter(e.target.value)}
                aria-label="Filter by region"
                className="rounded-full border border-archival-border-strong bg-alabaster px-4 py-2 text-sm text-charcoal focus:border-brass focus:outline-none"
              >
                {regions.map((r) => (
                  <option key={r} value={r}>
                    {r === "All" ? "All Regions" : r}
                  </option>
                ))}
              </select>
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
            Every entry carries a verification status and published source
            citation to ensure historical accuracy and avoid conflating Sunni
            Bohra figures with notable Dawoodi Bohras, Memons, or Khojas.
          </div>
        </div>
      </section>

      {/* Notable Figures List */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {filteredFigures.length === 0 ? (
          <div className="archival-card rounded-2xl p-10 text-center text-muted">
            No notable figures matched your current filter. Try choosing
            &ldquo;All Fields&rdquo; or clearing the search box.
          </div>
        ) : (
          <div className="grid gap-6 lg:grid-cols-2">
            {filteredFigures.map((fig) => (
              <article
                key={fig.id}
                id={fig.id}
                className="archival-card flex flex-col justify-between rounded-2xl p-6 sm:p-7"
              >
                <div>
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

                  <div className="mt-3 flex flex-wrap gap-3 text-xs text-muted">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5 text-brass" />
                      {fig.region}
                    </span>
                    <span>·</span>
                    <span>{fig.branch}</span>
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

                <div className="mt-6 rounded-xl border border-archival-border bg-parchment p-3.5 text-[11px] text-muted">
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
                  Nomination Logged for Editorial Review
                </h3>
                <p className="mt-2 text-sm text-muted">
                  Thank you! Our historical review board verifies ancestral
                  branch records and published citations before adding new
                  entries.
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
                onSubmit={(e) => {
                  e.preventDefault();
                  setSuggestSubmitted(true);
                }}
                className="space-y-4 p-6"
              >
                <div>
                  <label className="block text-xs font-semibold text-indigo-ink">
                    Full Name &amp; Lifespan *
                  </label>
                  <input
                    required
                    type="text"
                    placeholder="e.g., Dr. Fatima Patel (1935–2018)"
                    className="mt-1 w-full rounded-xl border border-archival-border-strong bg-parchment px-3.5 py-2 text-sm focus:border-brass focus:outline-none"
                  />
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold text-indigo-ink">
                      Field
                    </label>
                    <select className="mt-1 w-full rounded-xl border border-archival-border-strong bg-parchment px-3 py-2 text-sm focus:border-brass focus:outline-none">
                      {NOTABLE_FIELDS.map((f) => (
                        <option key={f} value={f}>
                          {f}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-indigo-ink">
                      Ancestral Village / Branch *
                    </label>
                    <input
                      required
                      type="text"
                      placeholder="e.g., Kholvad · Surti Sunni Bohra"
                      className="mt-1 w-full rounded-xl border border-archival-border-strong bg-parchment px-3.5 py-2 text-sm focus:border-brass focus:outline-none"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-indigo-ink">
                    Published Source Citation(s) *
                  </label>
                  <textarea
                    required
                    rows={3}
                    placeholder="Provide books, archival records, or verified institutional links confirming Sunni Bohra heritage and historical contributions..."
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
                    className="rounded-full bg-brass px-5 py-2 text-xs font-semibold text-alabaster hover:bg-brass-bright"
                  >
                    Submit Nomination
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
