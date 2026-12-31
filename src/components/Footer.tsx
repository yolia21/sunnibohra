"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, BookOpenCheck, Upload } from "lucide-react";
import { SUPPORTED_LANGUAGES } from "@/lib/i18n";
import { useLanguage } from "@/components/LanguageProvider";

export function Footer() {
  const { language, setLanguage } = useLanguage();

  return (
    <footer className="mt-20 border-t border-archival-border-strong bg-indigo-ink text-alabaster">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Mission & Archival Methodology */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3.5">
              <div className="h-12 w-12 shrink-0 overflow-hidden rounded-full bg-white shadow-sm ring-1 ring-brass-bright/60">
                <Image
                  src="/logo.png"
                  alt="The International Sunni Bohra Heritage Portal Seal"
                  width={48}
                  height={48}
                  className="h-full w-full rounded-full object-contain"
                />
              </div>
              <div>
                <p className="text-[11px] font-semibold tracking-widest text-brass-bright uppercase">
                  International Digital Archive &amp; Encyclopedia
                </p>
                <h2 className="mt-0.5 font-serif text-xl font-semibold text-alabaster sm:text-2xl">
                  The International Sunni Bohra Heritage Portal
                </h2>
              </div>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-alabaster/80">
              Dedicated to preserving the shared history, regional diversity,
              linguistic richness, and global Indian Ocean diaspora of the Sunni
              Bohra (Sunni Vohra) community with scholarly rigor and communal
              respect.
            </p>
            <div className="mt-5 rounded-xl border border-alabaster/15 bg-alabaster/5 p-4 text-xs leading-relaxed text-alabaster/75">
              <div className="mb-1.5 flex items-center gap-2 font-semibold text-brass-bright">
                <BookOpenCheck className="h-4 w-4 shrink-0" />
                <span>Archival Methodology &amp; Disclaimer</span>
              </div>
              Entries synthesize published historical chronicles (including{" "}
              <em>Periplus of the Erythraean Sea</em>,{" "}
              <em>Mir&apos;at-i-Ahmadi</em>, and diaspora trust archives),
              academic ethnography, and verified community oral histories.
              Community-submitted artifacts are clearly badged pending editorial
              review.
            </div>
          </div>

          {/* Navigation Columns */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold tracking-widest text-brass-bright uppercase">
              Explore the Portal
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-alabaster/85">
              <li>
                <Link href="/branches" className="hover:text-brass-bright">
                  Regional Branches &amp; Umbrella Guide
                </Link>
              </li>
              <li>
                <Link href="/history" className="hover:text-brass-bright">
                  Ancient History &amp; Timeline
                </Link>
              </li>
              <li>
                <Link href="/diaspora" className="hover:text-brass-bright">
                  Interactive Global Diaspora Atlas
                </Link>
              </li>
              <li>
                <Link href="/archive" className="hover:text-brass-bright">
                  Digital Heritage Archive
                </Link>
              </li>
              <li>
                <Link href="/etymology" className="hover:text-brass-bright">
                  Etymology, Surnames &amp; Glossary
                </Link>
              </li>
              <li>
                <Link href="/notable" className="hover:text-brass-bright">
                  Verified Notable Figures Directory
                </Link>
              </li>
            </ul>
          </div>

          {/* Contribution CTA + Quick Languages */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold tracking-widest text-brass-bright uppercase">
              Preserve Family Memory
            </h3>
            <p className="mt-3 text-sm text-alabaster/80">
              Do you hold historic family photographs, nikahnamas, village
              ledgers, or oral stories from Gujarat, Burma, South Africa,
              Réunion, Mauritius, Pakistan, or the UK?
            </p>
            <Link
              href="/archive?contribute=1"
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-brass px-5 py-2.5 text-sm font-semibold text-alabaster transition hover:bg-brass-bright"
            >
              <Upload className="h-4 w-4" />
              <span>Contribute to the Archive</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>

            <div className="mt-7">
              <p className="text-xs font-semibold tracking-widest text-alabaster/70 uppercase">
                Quick Language Switch
              </p>
              <div className="notranslate mt-2.5 flex flex-wrap gap-1.5">
                {SUPPORTED_LANGUAGES.map((lang) => (
                  <button
                    key={lang.code}
                    type="button"
                    onClick={() => setLanguage(lang.code)}
                    className={`rounded-full border px-2.5 py-1 text-xs transition ${
                      language === lang.code
                        ? "border-brass-bright bg-brass text-alabaster font-semibold"
                        : "border-alabaster/20 bg-alabaster/5 text-alabaster/80 hover:border-brass-bright/70 hover:text-alabaster"
                    }`}
                  >
                    {lang.nativeName}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-alabaster/15 pt-6 text-xs text-alabaster/60 sm:flex-row">
          <p>
            © 2026 The International Sunni Bohra Heritage Portal. Open Cultural
            Preservation Initiative.
          </p>
          <div className="flex items-center gap-4">
            <span>Built for multi-script accessibility across six continents.</span>
            <Link
              href="/admin"
              className="text-alabaster/55 underline-offset-4 transition hover:text-brass-bright hover:underline"
            >
              Curator Login
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
