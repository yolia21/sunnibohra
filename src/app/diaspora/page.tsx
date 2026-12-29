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

function DiasporaContent() {
  const searchParams = useSearchParams();
  const [activeEra, setActiveEra] = useState<MigrationEraId>("all");
  const [selectedHub, setSelectedHub] = useState<DiasporaHub>(DIASPORA_HUBS[1]); // South Africa default highlight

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
            Filter historic migration waves radiating from Gujarat across the
            Indian Ocean and beyond. Select any hub on the map or below to open
            its regional dossier.
          </p>

          {/* Toggleable Era Filters */}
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
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                    isActive
                      ? "bg-indigo-ink text-alabaster shadow-sm"
                      : "border border-archival-border-strong bg-alabaster text-charcoal hover:border-brass"
                  }`}
                >
                  <span>{era.label}</span>
                  <span className="ms-1.5 opacity-75">({era.years})</span>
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

            {/* Quick Hub Selector Strip (great for mobile & keyboard) */}
            <div className="mt-6">
              <p className="text-xs font-semibold tracking-wider text-muted uppercase">
                Select a Regional Hub Dossier
              </p>
              <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {filteredHubs.map((hub) => {
                  const isSelected = hub.id === selectedHub.id;
                  return (
                    <button
                      key={hub.id}
                      type="button"
                      onClick={() => setSelectedHub(hub)}
                      className={`rounded-xl border p-3 text-start transition ${
                        isSelected
                          ? "border-brass bg-indigo-ink text-alabaster shadow-md"
                          : "border-archival-border bg-alabaster text-charcoal hover:border-brass"
                      }`}
                    >
                      <p className="truncate text-xs font-bold">{hub.name}</p>
                      <p
                        className={`mt-0.5 truncate text-[11px] ${
                          isSelected ? "text-brass-bright" : "text-muted"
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

          {/* Regional Dossier Drawer / Card */}
          <aside className="lg:col-span-5 xl:col-span-4">
            <div className="archival-card sticky top-24 overflow-hidden rounded-2xl">
              <div className="bg-indigo-ink px-6 py-5 text-alabaster">
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-brass/25 px-2.5 py-0.5 text-[11px] font-semibold text-brass-bright uppercase">
                    {selectedHub.regionLabel}
                  </span>
                  <span className="text-[11px] text-alabaster/70">
                    Regional Dossier
                  </span>
                </div>
                <h2 className="mt-2 font-serif text-3xl font-bold text-alabaster">
                  {selectedHub.name}
                </h2>
                <div className="mt-2 flex items-center gap-2 text-xs text-brass-bright">
                  <Calendar className="h-3.5 w-3.5 shrink-0" />
                  <span>Arrival Era: {selectedHub.arrivalEra}</span>
                </div>
              </div>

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
                        className="rounded-md border border-archival-border bg-parchment px-2.5 py-1 text-xs font-medium text-charcoal"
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
