"use client";

import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  BookOpenCheck,
  Compass,
  Globe2,
  MapPin,
  Search,
  Sparkles,
} from "lucide-react";
import {
  BOHRA_UMBRELLA_COMPARISON,
  SUNNI_BOHRA_BRANCHES,
  SunniBohraBranch,
} from "@/data/branches";
import { ARCHIVAL_QUOTES, getReferencesByIds } from "@/data/citations";
import {
  ArchivalBlockquote,
  InlineCite,
  SourcesBibliography,
} from "@/components/CitationsSection";

const REGION_FILTERS: Array<"All" | SunniBohraBranch["regionTag"]> = [
  "All",
  "South Gujarat",
  "Central Gujarat",
  "North Gujarat",
  "Saurashtra & Kathiawar",
];

export default function BranchesPage() {
  const [regionFilter, setRegionFilter] = useState<
    "All" | SunniBohraBranch["regionTag"]
  >("All");
  const [villageQuery, setVillageQuery] = useState("");

  const filteredBranches = useMemo(() => {
    const q = villageQuery.trim().toLowerCase();
    return SUNNI_BOHRA_BRANCHES.filter((b) => {
      const matchesRegion =
        regionFilter === "All" || b.regionTag === regionFilter;
      if (!matchesRegion) return false;
      if (!q) return true;
      return (
        b.name.toLowerCase().includes(q) ||
        b.alternateNames.some((n) => n.toLowerCase().includes(q)) ||
        b.heartlandDistricts.some((d) => d.toLowerCase().includes(q)) ||
        b.keyVillagesAndTowns.some((v) => v.toLowerCase().includes(q)) ||
        b.diasporaHubs.some((h) => h.toLowerCase().includes(q))
      );
    });
  }, [regionFilter, villageQuery]);

  const refs = getReferencesByIds([
    "mirat-i-ahmadi",
    "bombay-gazetteer-1899",
    "misra-1964",
    "das-gupta-1979",
    "periplus",
    "vahed-indian-ocean",
  ]);

  return (
    <div className="pb-16">
      {/* Editorial Header */}
      <section className="haveli-lattice border-b border-archival-border bg-sand/50 py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest text-brass uppercase">
            <Compass className="h-4 w-4" />
            <span>Six Regional Sunni Vohra &amp; Bohra Lineages</span>
          </div>
          <h1 className="mt-2 font-serif text-4xl font-bold text-indigo-ink sm:text-5xl">
            Branches of the Sunni Bohra Community
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted">
            United by Sunni Hanafi faith, Gujarati linguistic heritage, and
            centuries of mercantile and agrarian enterprise, Sunni Bohras
            encompass six major regional lineages spanning South, Central, and
            North Gujarat as well as the Saurashtra (Kathiawar) peninsula.
            <InlineCite num={2} />
            <InlineCite num={3} />
          </p>

          {/* Filter & Village Search Bar */}
          <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap gap-2">
              {REGION_FILTERS.map((region) => (
                <button
                  key={region}
                  type="button"
                  onClick={() => setRegionFilter(region)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                    regionFilter === region
                      ? "bg-indigo-ink text-alabaster shadow-xs"
                      : "border border-archival-border-strong bg-alabaster text-charcoal hover:border-brass"
                  }`}
                >
                  {region}
                </button>
              ))}
            </div>

            <div className="relative w-full lg:w-80">
              <Search className="pointer-events-none absolute start-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
              <input
                type="text"
                value={villageQuery}
                onChange={(e) => setVillageQuery(e.target.value)}
                placeholder="Search town (e.g., Kholvad, Kadi, Una, Petlad)..."
                className="w-full rounded-full border border-archival-border-strong bg-alabaster py-2 ps-10 pe-4 text-sm text-charcoal placeholder:text-muted/70 focus:border-brass focus:outline-none"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Primary Source Archival Blockquote */}
      <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
        <ArchivalBlockquote quote={ARCHIVAL_QUOTES["bombay-gazetteer-vohra"]} />
      </section>

      {/* Branches Grid */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {filteredBranches.length === 0 ? (
          <div className="archival-card rounded-2xl p-10 text-center text-muted">
            No regional branches matched &ldquo;{villageQuery}&rdquo;. Try
            clearing the filter or searching another village or district.
          </div>
        ) : (
          <div className="space-y-8">
            {filteredBranches.map((branch, idx) => (
              <motion.article
                key={branch.id}
                id={branch.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}
                className="archival-card overflow-hidden rounded-2xl"
              >
                <div
                  className="h-1.5 w-full"
                  style={{ backgroundColor: branch.accentColor }}
                />
                <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-12">
                  {/* Left Narrative */}
                  <div className="lg:col-span-7">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-sand px-3 py-1 text-xs font-semibold text-indigo-ink">
                        {branch.regionTag}
                      </span>
                      <span className="text-xs text-muted">
                        Also known as: {branch.alternateNames.join(" · ")}
                      </span>
                    </div>

                    <h2 className="mt-3 font-serif text-3xl font-bold text-indigo-ink">
                      {branch.name}
                    </h2>
                    <p className="mt-1 text-sm font-semibold text-brass">
                      {branch.historicalRole}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-charcoal sm:text-base">
                      {branch.summary}
                      {branch.citationNums.map((num) => (
                        <InlineCite key={num} num={num} />
                      ))}
                    </p>

                    <div className="mt-6">
                      <h3 className="text-xs font-semibold tracking-wider text-muted uppercase">
                        Cultural &amp; Historical Profile
                      </h3>
                      <ul className="mt-3 space-y-2.5 text-sm text-charcoal">
                        {branch.culturalNotes.map((note, i) => (
                          <li key={i} className="flex items-start gap-2.5">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brass" />
                            <span className="leading-relaxed">{note}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Right Structured Dossier */}
                  <div className="flex flex-col justify-between gap-5 rounded-xl border border-archival-border bg-parchment/80 p-5 lg:col-span-5">
                    <div>
                      <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-indigo-ink uppercase">
                        <MapPin className="h-4 w-4 text-terracotta" />
                        <span>Heartland Districts</span>
                      </div>
                      <p className="mt-1.5 text-sm font-medium text-charcoal">
                        {branch.heartlandDistricts.join(" · ")}
                      </p>

                      <div className="mt-5">
                        <p className="text-xs font-semibold tracking-wider text-indigo-ink uppercase">
                          Iconic Villages &amp; Towns
                        </p>
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {branch.keyVillagesAndTowns.map((village) => (
                            <span
                              key={village}
                              className="rounded-md border border-archival-border bg-alabaster px-2.5 py-1 text-xs font-medium text-indigo-ink"
                            >
                              {village}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="mt-5">
                        <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-indigo-ink uppercase">
                          <Globe2 className="h-4 w-4 text-brass" />
                          <span>Major Diaspora Networks</span>
                        </div>
                        <ul className="mt-2 space-y-1 text-xs text-muted">
                          {branch.diasporaHubs.map((hub) => (
                            <li key={hub}>• {hub}</li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="border-t border-archival-border pt-4">
                      <p className="text-[11px] font-semibold tracking-wider text-brass uppercase">
                        Dialect Note
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-muted">
                        {branch.dialectNote}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </section>

      {/* Dedicated Callout Module: Understanding the Bohra Umbrella */}
      <section className="mx-auto max-w-7xl px-4 pt-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-3xl border-2 border-indigo-ink/20 bg-alabaster shadow-lg">
          <div className="bg-indigo-ink px-6 py-8 text-alabaster sm:px-10">
            <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest text-brass-bright uppercase">
              <BookOpenCheck className="h-4 w-4" />
              <span>Scholarly Clarification Module</span>
            </div>
            <h2 className="mt-2 font-serif text-3xl font-bold sm:text-4xl">
              Understanding the Bohra Umbrella &amp; Neighboring Communities
            </h2>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-alabaster/80">
              In historical literature and public conversation, Sunni Bohras are
              frequently conflated with Shia Ismaili Bohras (Dawoodi, Sulaymani,
              Alavi) or neighboring Gujarati/Sindhi mercantile communities like
              Memons and Khojas. This neutral reference clarifies shared roots
              and distinct identities.
            </p>
          </div>

          <div className="p-6 sm:p-10">
            <div className="mb-8 rounded-2xl border border-brass/30 bg-sand/50 p-5">
              <div className="flex items-start gap-3">
                <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-brass" />
                <div className="text-sm leading-relaxed text-charcoal">
                  <strong className="text-indigo-ink">
                    Shared Roots, 15th–16th Century Historical Divergence:
                  </strong>{" "}
                  Both <strong>Sunni Bohras</strong> and{" "}
                  <strong>Shia Ismaili Bohras</strong> share ancient Gujarati
                  mercantile ancestry and the etymology <em>Vohra / Bohra</em>{" "}
                  (&ldquo;trader&rdquo;). During the Gujarat Sultanate,
                  especially under the leadership of Jafar Patani and Syed
                  Ja&apos;far Ahmad Shirazi (1538 CE), a large portion of the
                  community consolidated within Sunni Hanafi Islam
                  <InlineCite num={1} />
                  <InlineCite num={3} /> while others remained within the
                  Fatimid/Tayyibi Ismaili Da&apos;wat tradition.
                </div>
              </div>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              {BOHRA_UMBRELLA_COMPARISON.map((item, idx) => (
                <div
                  key={item.community}
                  className={`rounded-2xl border p-5 ${
                    idx === 0
                      ? "border-brass bg-parchment shadow-xs"
                      : "border-archival-border bg-alabaster"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-serif text-xl font-bold text-indigo-ink">
                      {item.community}
                    </h3>
                    {idx === 0 && (
                      <span className="shrink-0 rounded-full bg-brass px-2.5 py-0.5 text-[10px] font-semibold text-alabaster uppercase">
                        Portal Focus
                      </span>
                    )}
                  </div>
                  <p className="mt-1.5 text-xs font-semibold text-terracotta">
                    {item.tradition}
                  </p>
                  <dl className="mt-4 space-y-2.5 text-xs leading-relaxed text-charcoal">
                    <div>
                      <dt className="font-semibold text-indigo-ink">
                        Historical Roots:
                      </dt>
                      <dd className="text-muted">{item.historicalRoots}</dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-indigo-ink">
                        Language &amp; Regions:
                      </dt>
                      <dd className="text-muted">{item.languageAndRegion}</dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-indigo-ink">
                        Communal Structure:
                      </dt>
                      <dd className="text-muted">{item.distinguishingNotes}</dd>
                    </div>
                  </dl>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <SourcesBibliography references={refs} />
    </div>
  );
}
