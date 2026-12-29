"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BookMarked,
  ChevronDown,
  History,
  MapPin,
} from "lucide-react";
import { TIMELINE_ERAS } from "@/data/timeline";
import { ArchivalPhoto } from "@/components/ArchivalPhoto";
import { ARCHIVAL_QUOTES, getReferencesByIds } from "@/data/citations";
import {
  ArchivalBlockquote,
  InlineCite,
  SourcesBibliography,
} from "@/components/CitationsSection";

export default function HistoryPage() {
  const [expandedIds, setExpandedIds] = useState<string[]>([
    "antiquity",
    "sultanate-transition",
    "mughal-surat",
    "colonial-expansion",
  ]);

  const toggleEra = (id: string) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const expandAll = () => setExpandedIds(TIMELINE_ERAS.map((e) => e.id));
  const collapseAll = () => setExpandedIds([]);

  const refs = getReferencesByIds([
    "mirat-i-ahmadi",
    "bombay-gazetteer-1899",
    "misra-1964",
    "das-gupta-1979",
    "periplus",
    "kathrada-memoirs",
    "vahed-indian-ocean",
  ]);

  return (
    <div className="pb-16">
      {/* Header */}
      <section className="haveli-lattice border-b border-archival-border bg-sand/50 py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest text-terracotta uppercase">
            <History className="h-4 w-4" />
            <span>Two Millennia of Maritime &amp; Spiritual History</span>
          </div>
          <h1 className="mt-2 font-serif text-4xl font-bold text-indigo-ink sm:text-5xl">
            Ancient History &amp; Interactive Timeline
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted">
            Trace the unbroken arc from the Greco-Roman trade emporium of{" "}
            <em>Barygaza</em> (Bharuch)
            <InlineCite num={5} /> through the Gujarat Sultanate
            <InlineCite num={1} />
            <InlineCite num={3} />, Mughal Surat (<em>Bab-ul-Makkah</em>)
            <InlineCite num={4} />, colonial Indian Ocean steamship diasporas,
            and 20th-century migrations.
          </p>

          {/* Quick Era Jump Bar + Expand Controls */}
          <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              {TIMELINE_ERAS.map((era, index) => (
                <a
                  key={era.id}
                  href={`#${era.id}`}
                  onClick={() => {
                    if (!expandedIds.includes(era.id)) {
                      setExpandedIds((prev) => [...prev, era.id]);
                    }
                  }}
                  className="rounded-full border border-archival-border-strong bg-alabaster px-3 py-1.5 text-xs font-semibold text-indigo-ink transition hover:border-brass hover:bg-indigo-ink hover:text-alabaster"
                >
                  {index + 1}. {era.period}
                </a>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={expandAll}
                className="text-xs font-semibold text-brass hover:underline"
              >
                Expand All
              </button>
              <span className="text-muted">·</span>
              <button
                type="button"
                onClick={collapseAll}
                className="text-xs font-semibold text-muted hover:text-indigo-ink"
              >
                Collapse All
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Historical Quotes */}
      <section className="mx-auto max-w-5xl px-4 pt-10 sm:px-6 lg:px-8">
        <div className="grid gap-5 md:grid-cols-2">
          <ArchivalBlockquote quote={ARCHIVAL_QUOTES["misra-jaafari"]} />
          <ArchivalBlockquote quote={ARCHIVAL_QUOTES["das-gupta-ghafur"]} />
        </div>
      </section>

      {/* Vertical Editorial Timeline */}
      <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="relative border-s-2 border-brass/40 ps-6 sm:ps-10">
          {TIMELINE_ERAS.map((era, idx) => {
            const isOpen = expandedIds.includes(era.id);
            const dotColor =
              era.accent === "brass"
                ? "bg-brass"
                : era.accent === "terracotta"
                  ? "bg-terracotta"
                  : "bg-indigo-ink";

            return (
              <motion.article
                key={era.id}
                id={era.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{ duration: 0.35, delay: idx * 0.03 }}
                className="relative mb-10 last:mb-0"
              >
                {/* Timeline Node */}
                <span
                  className={`absolute -start-[33px] top-6 flex h-4 w-4 items-center justify-center rounded-full ring-4 ring-parchment sm:-start-[49px] ${dotColor}`}
                />

                <div className="archival-card overflow-hidden rounded-2xl">
                  <button
                    type="button"
                    onClick={() => toggleEra(era.id)}
                    aria-expanded={isOpen}
                    className="flex w-full items-start justify-between gap-4 p-6 text-start transition hover:bg-sand/40"
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-full bg-indigo-ink px-3 py-0.5 text-xs font-semibold text-alabaster">
                          {era.period}
                        </span>
                        <span className="text-xs font-semibold tracking-wider text-brass uppercase">
                          {era.eraLabel}
                        </span>
                      </div>
                      <h2 className="mt-3 font-serif text-2xl font-bold text-indigo-ink sm:text-3xl">
                        {era.title}
                      </h2>
                      <p className="mt-1 text-sm font-medium text-terracotta">
                        {era.subtitle}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-charcoal sm:text-base">
                        {era.summary}
                        {era.citationNums.map((num) => (
                          <InlineCite key={num} num={num} />
                        ))}
                      </p>
                    </div>
                    <ChevronDown
                      className={`mt-1 h-5 w-5 shrink-0 text-muted transition-transform ${
                        isOpen ? "rotate-180 text-indigo-ink" : ""
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="border-t border-archival-border bg-parchment/60 px-6 py-6">
                      <div className="grid gap-6 md:grid-cols-12">
                        <div className="md:col-span-5">
                          <div className="overflow-hidden rounded-xl border border-archival-border">
                            <ArchivalPhoto
                              src={era.photoUrl}
                              alt={era.title}
                              caption={era.photoCaption}
                              credit={era.photoCredit}
                              license={era.photoLicense}
                              monogram={`E${idx + 1}`}
                              aspectClass="aspect-[4/3]"
                            />
                          </div>
                        </div>

                        <div className="md:col-span-7">
                          <ul className="space-y-3 text-sm leading-relaxed text-charcoal">
                            {era.details.map((detail, i) => (
                              <li key={i} className="flex items-start gap-2.5">
                                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brass" />
                                <span>{detail}</span>
                              </li>
                            ))}
                          </ul>

                          {/* Primary-Source Context Note */}
                          <div className="mt-5 rounded-xl border border-brass/30 bg-alabaster p-4">
                            <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-brass uppercase">
                              <BookMarked className="h-4 w-4" />
                              <span>Primary-Source &amp; Archival Context</span>
                            </div>
                            <p className="mt-2 text-xs leading-relaxed text-muted sm:text-sm">
                              {era.primarySourceContext}
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Key Locations */}
                      <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-archival-border pt-4">
                        <div className="flex flex-wrap items-center gap-2">
                          <MapPin className="h-4 w-4 text-terracotta" />
                          {era.keyLocations.map((loc) => (
                            <span
                              key={loc}
                              className="rounded-md border border-archival-border bg-alabaster px-2.5 py-1 text-xs font-medium text-indigo-ink"
                            >
                              {loc}
                            </span>
                          ))}
                        </div>

                        <Link
                          href="/diaspora"
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-ink hover:text-terracotta"
                        >
                          <span>View on Diaspora Atlas</span>
                          <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
                        </Link>
                      </div>
                    </div>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>

      {/* Primary Chronicle Excerpt + Bibliography */}
      <section className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <ArchivalBlockquote quote={ARCHIVAL_QUOTES["mirat-sultanate"]} />
      </section>

      <SourcesBibliography references={refs} />
    </div>
  );
}
