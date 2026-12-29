"use client";

import React, { useState } from "react";
import { BookMarked, ChevronDown, ExternalLink } from "lucide-react";
import { AcademicReference, ArchivalQuote } from "@/data/citations";

export function ArchivalBlockquote({ quote }: { quote: ArchivalQuote }) {
  return (
    <blockquote className="relative overflow-hidden rounded-2xl border border-archival-border bg-alabaster ps-6 pe-6 py-6 shadow-xs sm:ps-8 sm:pe-8">
      <div className="absolute start-0 top-0 bottom-0 w-1 bg-brass" />
      <p className="font-serif text-xl leading-relaxed italic text-indigo-ink sm:text-2xl">
        &ldquo;{quote.excerpt}&rdquo;
      </p>
      <footer className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-muted">
        <span>
          — <strong className="text-charcoal">{quote.attribution}</strong>,{" "}
          <em>{quote.workTitle}</em> ({quote.year})
        </span>
        {quote.sourceUrl && (
          <a
            href={quote.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-medium text-brass transition hover:text-terracotta hover:underline"
          >
            <span>Source</span>
            <ExternalLink className="h-3 w-3" />
          </a>
        )}
      </footer>
    </blockquote>
  );
}

interface SourcesBibliographyProps {
  references: AcademicReference[];
  defaultOpen?: boolean;
}

export function SourcesBibliography({
  references,
  defaultOpen = false,
}: SourcesBibliographyProps) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <section
      aria-label="Selected Reading and Sources"
      className="mx-auto mt-12 max-w-7xl px-4 sm:px-6 lg:px-8"
    >
      <div className="overflow-hidden rounded-2xl border border-archival-border bg-alabaster/90">
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          className="flex w-full items-center justify-between gap-4 px-6 py-3.5 text-start transition hover:bg-sand/50"
        >
          <div className="flex items-center gap-2.5">
            <BookMarked className="h-4 w-4 text-brass" />
            <span className="font-serif text-lg font-bold text-indigo-ink">
              Selected Reading &amp; Sources ({references.length})
            </span>
          </div>
          <ChevronDown
            className={`h-4 w-4 shrink-0 text-muted transition-transform ${
              open ? "rotate-180 text-indigo-ink" : ""
            }`}
          />
        </button>

        {open && (
          <ul className="divide-y divide-archival-border border-t border-archival-border px-6 py-2">
            {references.map((ref) => (
              <li
                key={ref.id}
                className="flex flex-col gap-1 py-3.5 text-xs sm:flex-row sm:items-start sm:justify-between sm:gap-4"
              >
                <div className="flex-1 leading-relaxed text-charcoal">
                  <span className="font-semibold text-indigo-ink">
                    {ref.author}
                  </span>{" "}
                  ({ref.year}). <em>{ref.title}</em>. {ref.publication}.
                  {ref.note && <p className="mt-1 text-muted">{ref.note}</p>}
                </div>
                {ref.url && (
                  <a
                    href={ref.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center gap-1 self-start rounded-full border border-archival-border-strong bg-parchment px-3 py-1 text-[11px] font-semibold text-indigo-ink transition hover:border-brass hover:text-terracotta"
                  >
                    <span>{ref.sourceLabel ?? "Source"}</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
