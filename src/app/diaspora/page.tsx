"use client";

import React, { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  Building2,
  Calendar,
  Compass,
  Globe2,
  Languages,
  MapPin,
  Sparkles,
} from "lucide-react";
import {
  DIASPORA_HUBS,
  DiasporaHub,
  MIGRATION_ERA_FILTERS,
  MigrationEraId,
} from "@/data/diaspora";
import { DiasporaMap } from "@/components/DiasporaMap";
import { ArchivalPhoto } from "@/components/ArchivalPhoto";
import {
  ArchivalBlockquote,
  SourcesBibliography,
} from "@/components/CitationsSection";
import { ARCHIVAL_QUOTES, getReferencesByIds } from "@/data/citations";

function DiasporaContent() {
  const searchParams = useSearchParams();
  const [activeEra, setActiveEra] = useState<MigrationEraId>("all");
  const [selectedHub, setSelectedHub] = useState<DiasporaHub>(DIASPORA_HUBS[3]); // South Africa default

  useEffect(() => {
    const hubParam = searchParams.get("hub");
    if (hubParam) {
      const found = DIASPORA_HUBS.find((h) => h.id === hubParam);
      if (found) setSelectedHub(found);
    }
  }, [searchParams]);

  const activeEraMeta =
    MIGRATION_ERA_FILTERS.find((e) => e.id === activeEra) ??
    MIGRATION_ERA_FILTERS[0];

  const filteredHubs = DIASPORA_HUBS.filter(
    (h) => activeEra === "all" || h.eras.includes(activeEra)
  );

  const refs = getReferencesByIds([
    "das-gupta-1979",
    "vahed-indian-ocean",
    "bombay-gazetteer-1899",
    "misra-1964",
  ]);

  return (
    <div className="pb-16">
      {/* Header */}
      <section className="haveli-lattice border-b border-archival-border bg-sand/50 py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest text-terracotta uppercase">
            <Globe2 className="h-4 w-4" />
            <span>Interactive Global Migration Atlas</span>
          </div>
          <h1 className="mt-2 font-serif text-4xl font-bold text-indigo-ink sm:text-5xl">
            The Sunni Bohra Global Diaspora
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted">
            Zoom, pan, and filter five centuries of migration waves radiating
            from Gujarat across the Arabian Sea, the Indian Ocean, Europe, and
            North America. Select any hub pin or card to inspect its regional
            dossier.
          </p>

          {/* Toggleable Migration Wave Filters */}
          <div className="mt-8 flex flex-wrap gap-2">
            {MIGRATION_ERA_FILTERS.map((era) => {
              const isActive = era.id === activeEra;
              return (
                <button
                  key={era.id}
                  type="button"
                  onClick={() => {
                    setActiveEra(era.id);
                    const matching = DIASPORA_HUBS.filter(
                      (h) => era.id === "all" || h.eras.includes(era.id)
                    );
                    if (
                      matching.length > 0 &&
                      !matching.some((m) => m.id === selectedHub.id)
                    ) {
                      setSelectedHub(matching[0]);
                    }
                  }}
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition ${
                    isActive
                      ? "bg-indigo-ink text-alabaster shadow-sm"
                      : "border border-archival-border-strong bg-alabaster text-charcoal hover:border-brass"
                  }`}
                >
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: era.color }}
                  />
                  <span>{era.label}</span>
                  <span className="opacity-75">({era.years})</span>
                </button>
              );
            })}
          </div>
          <p className="mt-3 text-xs text-muted">{activeEraMeta.description}</p>
        </div>
      </section>

      {/* Map + Dossier Workspace */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Interactive Map Column */}
          <div className="lg:col-span-7 xl:col-span-8">
            <DiasporaMap
              activeEra={activeEra}
              selectedHubId={selectedHub.id}
              onSelectHub={(hub) => setSelectedHub(hub)}
            />

            {/* Quick Hub Selector Grid */}
            <div className="mt-6">
              <p className="text-xs font-semibold tracking-wider text-muted uppercase">
                Select a Regional Hub Dossier ({filteredHubs.length})
              </p>
              <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-5">
                {filteredHubs.map((hub) => {
                  const isSelected = hub.id === selectedHub.id;
                  return (
                    <button
                      key={hub.id}
                      type="button"
                      onClick={() => setSelectedHub(hub)}
                      className={`rounded-xl border p-3 text-start transition ${
                        isSelected
                          ? "border-terracotta bg-terracotta text-alabaster shadow-md"
                          : "border-archival-border bg-alabaster text-charcoal hover:border-brass"
                      }`}
                    >
                      <p className="text-xs leading-snug font-bold">
                        {hub.mapLabel}
                      </p>
                      <p
                        className={`mt-0.5 truncate text-[10px] ${
                          isSelected ? "text-alabaster/85" : "text-muted"
                        }`}
                      >
                        {hub.arrivalEra}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Regional Dossier Drawer / Card — Stacked non-overlapping header */}
          <aside className="lg:col-span-5 xl:col-span-4">
            <div className="archival-card sticky top-24 overflow-hidden rounded-2xl">
              <div className="bg-indigo-ink px-6 py-5 text-alabaster">
                {/* Stacked badges above title so Regional Dossier NEVER overlaps hub title */}
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-terracotta px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-alabaster uppercase">
                    Regional Dossier
                  </span>
                  <span className="rounded-full bg-brass/25 px-2.5 py-0.5 text-[11px] font-semibold text-brass-bright">
                    {selectedHub.regionLabel}
                  </span>
                </div>

                <h2 className="mt-3 font-serif text-3xl leading-tight font-bold text-alabaster">
                  {selectedHub.name}
                </h2>
                <div className="mt-2 flex items-center gap-2 text-xs text-brass-bright">
                  <Calendar className="h-3.5 w-3.5 shrink-0" />
                  <span>Arrival Era: {selectedHub.arrivalEra}</span>
                </div>
              </div>

              {/* Documentary Photo of the Regional Hub */}
              <ArchivalPhoto
                src={selectedHub.photoUrl}
                alt={selectedHub.name}
                caption={selectedHub.photoCaption}
                credit={selectedHub.photoCredit}
                license={selectedHub.photoLicense}
                monogram={selectedHub.mapLabel.slice(0, 2).toUpperCase()}
                aspectClass="aspect-[16/9]"
              />

              <div className="space-y-5 p-6">
                {/* Key Cities */}
                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-indigo-ink uppercase">
                    <MapPin className="h-4 w-4 text-terracotta" />
                    <span>Key Cities &amp; Settlements</span>
                  </div>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {selectedHub.keyCities.map((city) => (
                      <span
                        key={city}
                        translate="no"
                        className="notranslate rounded-md border border-archival-border bg-parchment px-2.5 py-1 text-xs font-medium text-charcoal"
                      >
                        {city}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Primary Branches */}
                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-indigo-ink uppercase">
                    <Compass className="h-4 w-4 text-brass" />
                    <span>Primary Branches Represented</span>
                  </div>
                  <ul className="mt-2 space-y-1 text-xs text-muted">
                    {selectedHub.primaryBranches.map((branch) => (
                      <li key={branch}>• {branch}</li>
                    ))}
                  </ul>
                </div>

                {/* Languages Spoken */}
                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-indigo-ink uppercase">
                    <Languages className="h-4 w-4 text-indigo-ink" />
                    <span>Local Languages Spoken</span>
                  </div>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {selectedHub.languagesSpoken.map((lang) => (
                      <span
                        key={lang}
                        className="rounded-full bg-sand px-2.5 py-0.5 text-xs font-medium text-indigo-ink"
                      >
                        {lang}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Historic Masjids / Institutions */}
                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-indigo-ink uppercase">
                    <Building2 className="h-4 w-4 text-terracotta" />
                    <span>Historic Masjids &amp; Institutions</span>
                  </div>
                  <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-charcoal">
                    {selectedHub.historicInstitutions.map((inst) => (
                      <li key={inst} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brass" />
                        <span>{inst}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Cultural Notes */}
                <div className="rounded-xl border border-archival-border bg-parchment p-4">
                  <div className="flex items-center gap-1.5 text-xs font-semibold tracking-wider text-brass uppercase">
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>Cultural &amp; Historical Notes</span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-charcoal">
                    {selectedHub.culturalNotes}
                  </p>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 pt-4 sm:px-6 lg:px-8">
        <ArchivalBlockquote quote={ARCHIVAL_QUOTES["kathrada-heritage"]} />
      </section>

      <SourcesBibliography references={refs} defaultOpen={false} />
    </div>
  );
}

export default function DiasporaPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-20 text-center text-muted">
          Loading Global Diaspora Atlas...
        </div>
      }
    >
      <DiasporaContent />
    </Suspense>
  );
}
