"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Archive,
  ArrowRight,
  BookOpen,
  Compass,
  Globe2,
  History,
  MapPin,
  Sparkles,
  Users,
} from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { SUNNI_BOHRA_BRANCHES } from "@/data/branches";
import { SEED_ARTIFACTS } from "@/data/artifacts";
import { NOTABLE_FIGURES } from "@/data/notableFigures";
import { ArchivalPlate } from "@/components/ArchivalPlate";
import { ArchivalBlockquote } from "@/components/CitationsSection";
import { ARCHIVAL_QUOTES } from "@/data/citations";

export default function HomePage() {
  const { fallbackCopy } = useLanguage();

  const quickJumpCards = [
    {
      title: fallbackCopy.ctaBranches,
      desc: "Surti, Bharuchi, Charotar, Patani & Kathiawari regional lineages.",
      href: "/branches",
      icon: Compass,
      accent: "text-indigo-ink bg-indigo-ink/8 border-indigo-ink/15",
    },
    {
      title: fallbackCopy.ctaMigrations,
      desc: "Interactive Indian Ocean & global diaspora atlas across 6 continents.",
      href: "/diaspora",
      icon: Globe2,
      accent: "text-terracotta bg-terracotta/10 border-terracotta/20",
    },
    {
      title: fallbackCopy.ctaArchive,
      desc: "Historic photos, chopda ledgers, nikahnamas, masjids & oral histories.",
      href: "/archive",
      icon: Archive,
      accent: "text-brass bg-brass/12 border-brass/25",
    },
    {
      title: fallbackCopy.ctaOrigins,
      desc: "From ancient Barygaza & the Gujarat Sultanate to Mughal Bab-ul-Makkah.",
      href: "/history",
      icon: History,
      accent: "text-indigo-light bg-indigo-light/10 border-indigo-light/20",
    },
  ];

  const featuredArtifacts = SEED_ARTIFACTS.slice(0, 3);

  return (
    <div className="overflow-x-hidden">
      {/* Editorial Hero with Subtle Animated Indian Ocean Maritime Trade Routes */}
      <section className="relative overflow-hidden border-b border-archival-border bg-indigo-ink text-alabaster">
        {/* Background Lattice & Maritime Trade Arcs SVG */}
        <div className="pointer-events-none absolute inset-0 opacity-35">
          <svg
            viewBox="0 0 1440 720"
            className="h-full w-full object-cover"
            preserveAspectRatio="xMidYMid slice"
            fill="none"
            aria-hidden="true"
          >
            {/* Subtle maritime latitude/longitude grid */}
            <g stroke="#C59B27" strokeOpacity="0.14" strokeWidth="0.8">
              <line x1="0" y1="140" x2="1440" y2="140" />
              <line x1="0" y1="300" x2="1440" y2="300" />
              <line x1="0" y1="460" x2="1440" y2="460" />
              <line x1="240" y1="0" x2="240" y2="720" />
              <line x1="560" y1="0" x2="560" y2="720" />
              <line x1="880" y1="0" x2="880" y2="720" />
              <line x1="1200" y1="0" x2="1200" y2="720" />
            </g>

            {/* Compass Rose centered near Gujarat */}
            <g transform="translate(880, 290)" stroke="#C59B27" strokeOpacity="0.28">
              <circle r="110" strokeWidth="0.9" strokeDasharray="4 6" />
              <circle r="64" strokeWidth="0.7" />
              <circle r="12" fill="#C59B27" fillOpacity="0.35" />
            </g>

            {/* Animated Maritime Trade Route Arcs from Gujarat */}
            <motion.path
              d="M880 290 Q 640 360 360 520"
              stroke="#C59B27"
              strokeWidth="2"
              strokeDasharray="6 6"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 0.9 }}
              transition={{ duration: 2.2, ease: "easeOut" }}
            />
            <motion.path
              d="M880 290 Q 750 430 620 560"
              stroke="#E5B94C"
              strokeWidth="1.6"
              strokeDasharray="5 5"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 0.75 }}
              transition={{ duration: 2.0, delay: 0.25, ease: "easeOut" }}
            />
            <motion.path
              d="M880 290 Q 1050 280 1190 360"
              stroke="#C59B27"
              strokeWidth="2"
              strokeDasharray="6 6"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 0.85 }}
              transition={{ duration: 1.9, delay: 0.4, ease: "easeOut" }}
            />
            <motion.path
              d="M880 290 Q 1090 360 1280 490"
              stroke="#9E4733"
              strokeWidth="1.8"
              strokeDasharray="5 5"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 0.85 }}
              transition={{ duration: 2.4, delay: 0.5, ease: "easeOut" }}
            />
            <motion.path
              d="M880 290 Q 600 120 260 150"
              stroke="#FDFBF7"
              strokeWidth="1.4"
              strokeOpacity="0.65"
              strokeDasharray="4 6"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 0.65 }}
              transition={{ duration: 2.5, delay: 0.6, ease: "easeOut" }}
            />

            {/* Port Nodes */}
            {[
              { x: 880, y: 290, r: 6, fill: "#C59B27" }, // Gujarat
              { x: 360, y: 520, r: 4.5, fill: "#E5B94C" }, // South Africa
              { x: 620, y: 560, r: 4, fill: "#E5B94C" }, // Réunion/Mauritius
              { x: 1190, y: 360, r: 4.5, fill: "#C59B27" }, // Burma
              { x: 1280, y: 490, r: 4, fill: "#D47A63" }, // Malaya/Singapore
              { x: 260, y: 150, r: 4.5, fill: "#FDFBF7" }, // UK
            ].map((node, i) => (
              <circle
                key={i}
                cx={node.x}
                cy={node.y}
                r={node.r}
                fill={node.fill}
              />
            ))}
          </svg>
        </div>

        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65 }}
            className="max-w-3xl"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-brass-bright/40 bg-alabaster/10 px-4 py-1.5 text-xs font-semibold tracking-widest text-brass-bright uppercase backdrop-blur-xs">
              <Sparkles className="h-3.5 w-3.5" />
              <span>{fallbackCopy.heroEyebrow}</span>
            </div>

            <h1 className="mt-6 font-serif text-4xl leading-tight font-bold tracking-tight text-alabaster sm:text-5xl lg:text-6xl">
              {fallbackCopy.heroHeadline}
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-alabaster/80 sm:text-lg">
              {fallbackCopy.heroSubheadline}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/diaspora"
                className="inline-flex items-center gap-2 rounded-full bg-brass px-6 py-3 text-sm font-semibold text-alabaster shadow-md transition hover:bg-brass-bright"
              >
                <Globe2 className="h-4 w-4" />
                <span>{fallbackCopy.ctaMigrations}</span>
                <ArrowRight className="h-4 w-4 rtl:rotate-180" />
              </Link>
              <Link
                href="/archive"
                className="inline-flex items-center gap-2 rounded-full border border-alabaster/30 bg-alabaster/10 px-6 py-3 text-sm font-semibold text-alabaster backdrop-blur-xs transition hover:border-brass-bright hover:bg-alabaster/15"
              >
                <Archive className="h-4 w-4" />
                <span>{fallbackCopy.ctaArchive}</span>
              </Link>
            </div>
          </motion.div>

          {/* Quick-Jump Gateway Cards */}
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {quickJumpCards.map((card, idx) => {
              const Icon = card.icon;
              return (
                <motion.div
                  key={card.href}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: 0.15 + idx * 0.08 }}
                >
                  <Link
                    href={card.href}
                    className="group flex h-full flex-col justify-between rounded-2xl border border-alabaster/15 bg-alabaster/95 p-5 text-charcoal shadow-lg transition hover:-translate-y-1 hover:border-brass"
                  >
                    <div>
                      <div
                        className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border ${card.accent}`}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <h2 className="mt-4 font-serif text-xl font-bold text-indigo-ink group-hover:text-terracotta">
                        {card.title}
                      </h2>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted">
                        {card.desc}
                      </p>
                    </div>
                    <div className="mt-4 flex items-center gap-1.5 text-xs font-semibold text-brass">
                      <span>Enter Gallery</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Archival Metrics Ribbon */}
      <section className="border-b border-archival-border bg-sand/60">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-8 sm:px-6 md:grid-cols-4 lg:px-8">
          {[
            { value: "2,000+ Yrs", label: "Gujarat Maritime Continuity" },
            { value: "6 Lineages", label: "Regional Sunni Vohra Branches" },
            { value: "10 Hubs", label: "Global Diaspora Atlas Pins" },
            { value: "7 Languages", label: "Multi-Script Portal Edition" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="font-serif text-3xl font-bold text-indigo-ink">
                {stat.value}
              </p>
              <p className="mt-1 text-xs font-medium tracking-wide text-muted uppercase">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Editorial Pull-Quote Band */}
      <section className="mx-auto max-w-5xl px-4 pt-14 sm:px-6 lg:px-8">
        <ArchivalBlockquote quote={ARCHIVAL_QUOTES["das-gupta-ghafur"]} />
      </section>

      {/* Regional Branches Preview */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold tracking-widest text-brass uppercase">
              Heartland Diversity
            </p>
            <h2 className="mt-1 font-serif text-3xl font-bold text-indigo-ink sm:text-4xl">
              Five Regional Branches, One Shared Heritage
            </h2>
          </div>
          <Link
            href="/branches"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-terracotta hover:underline"
          >
            <span>Explore all branches &amp; umbrella guide</span>
            <ArrowRight className="h-4 w-4 rtl:rotate-180" />
          </Link>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SUNNI_BOHRA_BRANCHES.slice(0, 3).map((branch) => (
            <Link
              key={branch.id}
              href={`/branches#${branch.id}`}
              className="archival-card group flex flex-col justify-between rounded-2xl p-6 transition"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-sand px-3 py-1 text-xs font-semibold text-indigo-ink">
                    {branch.regionTag}
                  </span>
                  <MapPin className="h-4 w-4 text-brass" />
                </div>
                <h3 className="mt-4 font-serif text-2xl font-bold text-indigo-ink group-hover:text-terracotta">
                  {branch.name}
                </h3>
                <p className="mt-1 text-xs font-medium text-brass">
                  {branch.historicalRole}
                </p>
                <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted">
                  {branch.summary}
                </p>
              </div>
              <div className="mt-5 flex flex-wrap gap-1.5 border-t border-archival-border pt-4">
                {branch.keyVillagesAndTowns.slice(0, 4).map((v) => (
                  <span
                    key={v}
                    translate="no"
                    className="notranslate rounded-md bg-parchment px-2 py-0.5 text-xs text-charcoal"
                  >
                    {v}
                  </span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Digital Archive Highlights */}
      <section className="border-y border-archival-border bg-sand/40 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold tracking-widest text-terracotta uppercase">
                Curated Museum Plates
              </p>
              <h2 className="mt-1 font-serif text-3xl font-bold text-indigo-ink sm:text-4xl">
                Highlights from the Digital Heritage Archive
              </h2>
            </div>
            <Link
              href="/archive"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-ink hover:text-terracotta"
            >
              <span>Browse all {SEED_ARTIFACTS.length} archival items</span>
              <ArrowRight className="h-4 w-4 rtl:rotate-180" />
            </Link>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {featuredArtifacts.map((artifact) => (
              <Link
                key={artifact.id}
                href={`/archive?item=${artifact.id}`}
                className="archival-card group overflow-hidden rounded-2xl transition"
              >
                <ArchivalPlate artifact={artifact} className="aspect-[16/10]" />
                <div className="p-5">
                  <div className="flex items-center justify-between gap-2 text-xs text-muted">
                    <span className="font-semibold text-brass">
                      {artifact.category}
                    </span>
                    <span>{artifact.dateDisplay}</span>
                  </div>
                  <h3 className="mt-2 font-serif text-xl font-bold text-indigo-ink group-hover:text-terracotta">
                    {artifact.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-sm text-muted">
                    {artifact.shortDescription}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Etymology + Notable Figures Dual Feature */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Etymology Feature */}
          <div className="archival-card flex flex-col justify-between rounded-2xl p-8">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest text-brass uppercase">
                <BookOpen className="h-4 w-4" />
                <span>Linguistics &amp; Etymology</span>
              </div>
              <h2 className="mt-3 font-serif text-3xl font-bold text-indigo-ink">
                From Sanskrit <em>Vyavahāra</em> to <em>Vohra / Bohra</em>
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                Trace how an ancient Sanskrit word for commerce evolved through
                Gujarati <strong>વોહરવું (vohorvu)</strong> into a global
                community name, and explore our searchable dialect and culinary
                glossary.
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-2 rounded-xl border border-archival-border bg-parchment px-4 py-3 text-sm font-medium text-indigo-ink">
                <span>व्यवहार (Vyavahāra)</span>
                <span className="text-brass">→</span>
                <span>વોહરવું (Vohorvu)</span>
                <span className="text-brass">→</span>
                <span>વોહરા / બોહરા (Vohra / Bohra)</span>
              </div>
            </div>
            <Link
              href="/etymology"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-terracotta hover:underline"
            >
              <span>Explore Etymology, Surnames &amp; Glossary</span>
              <ArrowRight className="h-4 w-4 rtl:rotate-180" />
            </Link>
          </div>

          {/* Notable Figures Feature */}
          <div className="archival-card flex flex-col justify-between rounded-2xl p-8">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest text-terracotta uppercase">
                <Users className="h-4 w-4" />
                <span>Verified Historical Directory</span>
              </div>
              <h2 className="mt-3 font-serif text-3xl font-bold text-indigo-ink">
                Notable Sunni Bohras Across History
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                Discover source-verified biographies of anti-apartheid leaders,
                parliamentarians, Islamic scholars, and civic philanthropists—
                carefully researched to honor historical accuracy.
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {NOTABLE_FIGURES.slice(0, 5).map((fig) => (
                  <span
                    key={fig.id}
                    className="rounded-full border border-archival-border bg-parchment px-3 py-1 text-xs font-semibold text-indigo-ink"
                  >
                    {fig.name}
                  </span>
                ))}
              </div>
            </div>
            <Link
              href="/notable"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-indigo-ink hover:text-terracotta"
            >
              <span>Open Notable Figures Directory</span>
              <ArrowRight className="h-4 w-4 rtl:rotate-180" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
