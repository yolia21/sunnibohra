"use client";

import React, { useState } from "react";
import { BookMarked, ChevronDown, ExternalLink, Quote } from "lucide-react";
import { AcademicReference, ArchivalQuote } from "@/data/citations";

export function InlineCite({ num }: { num: number }) {
  return (
    <a
      href={`#ref-${num}`}
      aria-label={`Jump to reference ${num}`}
      className="notranslate ms-0.5 inline-flex align-super font-mono text-[10px] font-bold text-terracotta transition hover:text-brass hover:underline"
    >
      [{num}]
    </a>
  );
}

export function ArchivalBlockquote({ quote }: { quote: ArchivalQuote }) {
  return (
    <blockquote className="relative overflow-hidden rounded-2xl border border-brass/35 bg-alabaster p-6 shadow-xs sm:p-7">
      <div className="absolute start-0 top-0 bottom-0 w-1 bg-brass" />
      <div className="flex items-start gap-3">
        <Quote className="mt-1 h-5 w-5 shrink-0 text-brass/70" />
        <div>
          <p className="font-serif text-lg leading-relaxed italic text-indigo-ink sm:text-xl">
            &ldquo;{quote.excerpt}&rdquo;
            <InlineCite num={quote.citationNum} />
          </p>
          <footer className="mt-3 text-xs text-muted">
            <strong className="text-charcoal">{quote.attribution}</strong> —{" "}
            <em>{quote.workTitle}</em> ({quote.year})
          </footer>
        </div>
      </div>
    </blockquote>
  );
}

interface SourcesBibliographyProps {
  references: AcademicReference[];
  defaultOpen?: boolean;
}

export function SourcesBibliography({
  references,
  defaultOpen = true,
}: SourcesBibliographyProps) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <section
      aria-label="Sources and Academic References"
      className="mx-auto mt-12 max-w-7xl px-4 sm:px-6 lg:px-8"
    >
      <div className="overflow-hidden rounded-2xl border border-archival-border-strong bg-alabaster">
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          className="flex w-full items-center justify-between gap-4 bg-sand/60 px-6 py-4 text-start transition hover:bg-sand"
        >
          <div className="flex items-center gap-2.5">
            <BookMarked className="h-5 w-5 text-brass" />
            <div>
              <h2 className="font-serif text-xl font-bold text-indigo-ink">
                Sources &amp; Academic References ({references.length})
              </h2>
              <p className="text-xs text-muted">
                Primary chronicles, colonial gazetteers, and peer-reviewed
                historical scholarship
              </p>
            </div>
          </div>
          <ChevronDown
            className={`h-5 w-5 shrink-0 text-indigo-ink transition-transform ${
              open ? "rotate-180" : ""
            }`}
          />
        </button>

        {open && (
          <ol className="divide-y divide-archival-border px-6 py-2">
            {references.map((ref) => (
              <li
                key={ref.id}
                id={`ref-${ref.num}`}
                className="flex flex-col gap-1 py-4 text-xs sm:flex-row sm:items-start sm:gap-4"
              >
                <span className="notranslate shrink-0 font-mono text-xs font-bold text-terracotta">
                  [{ref.num}]
                </span>
                <div className="flex-1 leading-relaxed text-charcoal">
                  <span className="font-semibold text-indigo-ink">
                    {ref.author}
                  </span>{" "}
                  ({ref.year}). <em>{ref.title}</em>. {ref.publication}.
                  {ref.note && (
                    <p className="mt-1 text-muted">{ref.note}</p>
                  )}
                </div>
                <a
                  href={ref.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-1 self-start rounded-full border border-archival-border-strong bg-parchment px-3 py-1 text-[11px] font-semibold text-indigo-ink transition hover:border-brass hover:text-terracotta"
                >
                  <span>{ref.sourceLabel}</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </li>
            ))}
          </ol>
        )}
      </div>
    </section>
  );
}
