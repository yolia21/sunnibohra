"use client";

import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  BookOpen,
  Search,
  Sparkles,
  Tag,
} from "lucide-react";
import {
  ETYMOLOGY_TREE,
  GLOSSARY_TERMS,
  GlossaryTerm,
  REGIONAL_NAMING_NUANCES,
  SURNAME_GROUPS,
  SurnameGroup,
} from "@/data/etymology";
import { ARCHIVAL_QUOTES, getReferencesByIds } from "@/data/citations";
import {
  ArchivalBlockquote,
  SourcesBibliography,
} from "@/components/CitationsSection";

const GLOSSARY_CATEGORIES: Array<"All" | GlossaryTerm["category"]> = [
  "All",
  "Kinship & Community",
  "Culinary Heritage",
  "Daily & Mercantile",
  "Faith & Ceremony",
];

const SURNAME_CATEGORIES: Array<"All" | SurnameGroup["category"]> = [
  "All",
  "Occupational & Mercantile",
  "Village-Based / Toponymic",
  "Honorific & Agrarian Titles",
  "Regional & Diaspora Lineages",
];

export default function EtymologyPage() {
  const [glossaryCategory, setGlossaryCategory] = useState<
    "All" | GlossaryTerm["category"]
  >("All");
  const [search, setSearch] = useState("");
  const [surnameCategory, setSurnameCategory] = useState<
    "All" | SurnameGroup["category"]
  >("All");
  const [surnameSearch, setSurnameSearch] = useState("");

  const totalSurnames = useMemo(
    () => SURNAME_GROUPS.reduce((sum, g) => sum + g.examples.length, 0),
    []
  );

  const filteredSurnameGroups = useMemo(() => {
    const q = surnameSearch.trim().toLowerCase();
    return SURNAME_GROUPS.filter(
      (g) => surnameCategory === "All" || g.category === surnameCategory
    )
      .map((g) => ({
        ...g,
        examples: g.examples.filter(
          (ex) =>
            !q ||
            ex.name.toLowerCase().includes(q) ||
            ex.lineage.toLowerCase().includes(q) ||
            ex.originNote.toLowerCase().includes(q)
        ),
      }))
      .filter((g) => g.examples.length > 0);
  }, [surnameCategory, surnameSearch]);

  const filteredTerms = useMemo(() => {
    const q = search.trim().toLowerCase();
    return GLOSSARY_TERMS.filter((term) => {
      const matchesCat =
        glossaryCategory === "All" || term.category === glossaryCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        term.term.toLowerCase().includes(q) ||
        term.meaning.toLowerCase().includes(q) ||
        term.usageNote.toLowerCase().includes(q) ||
        (term.gujaratiScript && term.gujaratiScript.includes(q))
      );
    });
  }, [glossaryCategory, search]);

  const refs = getReferencesByIds([
    "bombay-gazetteer-1899",
    "misra-1964",
    "mirat-i-ahmadi",
  ]);

  return (
    <div className="pb-16">
      {/* Header */}
      <section className="haveli-lattice border-b border-archival-border bg-sand/50 py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest text-brass uppercase">
            <BookOpen className="h-4 w-4" />
            <span>Linguistics, Naming &amp; Cultural Lexicon</span>
          </div>
          <h1 className="mt-2 font-serif text-4xl font-bold text-indigo-ink sm:text-5xl">
            Etymology, Surnames &amp; Dialect Glossary
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted">
            How an ancient Sanskrit mercantile root shaped the Gujarati{" "}
            <em>Vohra / Bohra</em> identity, how {totalSurnames}+ authentic
            family surnames preserve village and trade memory, and the living
            vocabulary of Sunni Bohra households.
          </p>
        </div>
      </section>

      {/* Visual Etymology Tree */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-10">
          <ArchivalBlockquote quote={ARCHIVAL_QUOTES["vohorvu-etymology"]} />
        </div>
        <h2 className="font-serif text-3xl font-bold text-indigo-ink">
          Visual Etymology Tree
        </h2>
        <p className="mt-2 text-sm text-muted">
          The linguistic evolution from classical commerce to community name.
        </p>

        <div className="mt-8 grid items-stretch gap-4 lg:grid-cols-11">
          {ETYMOLOGY_TREE.map((node, index) => (
            <React.Fragment key={node.stage}>
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: index * 0.08 }}
                className="archival-card flex flex-col justify-between rounded-2xl p-6 lg:col-span-3"
              >
                <div>
                  <span className="rounded-full bg-indigo-ink/10 px-2.5 py-1 text-[11px] font-semibold text-indigo-ink uppercase">
                    Stage {node.stage} · {node.language}
                  </span>
                  <p className="mt-4 text-3xl font-bold text-terracotta">
                    {node.scriptWord}
                  </p>
                  <p className="mt-1 font-serif text-xl font-semibold italic text-indigo-ink">
                    {node.transliteration}
                  </p>
                  <p className="mt-2 text-sm font-semibold text-brass">
                    &ldquo;{node.meaning}&rdquo;
                  </p>
                </div>
                <p className="mt-4 border-t border-archival-border pt-3 text-xs leading-relaxed text-muted">
                  {node.note}
                </p>
              </motion.div>

              {index < ETYMOLOGY_TREE.length - 1 && (
                <div className="flex items-center justify-center lg:col-span-1">
                  <ArrowRight className="hidden h-6 w-6 text-brass lg:block rtl:rotate-180" />
                  <ArrowDown className="h-6 w-6 text-brass lg:hidden" />
                </div>
              )}
            </React.Fragment>
          ))}
        </div>

        {/* Regional Naming Nuances */}
        <div className="mt-12">
          <h3 className="font-serif text-2xl font-bold text-indigo-ink">
            Why &ldquo;Vohra&rdquo;, &ldquo;Bohra&rdquo;, and
            &ldquo;Ja&apos;fari Bohra&rdquo;?
          </h3>
          <div className="mt-5 grid gap-5 md:grid-cols-3">
            {REGIONAL_NAMING_NUANCES.map((item) => (
              <div key={item.form} className="archival-card rounded-2xl p-5">
                <p className="font-serif text-xl font-bold text-indigo-ink">
                  {item.form}
                </p>
                <p className="mt-1 text-xs font-semibold text-brass">
                  {item.whereUsed}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {item.explanation}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Expanded 35+ Surnames Explorer */}
      <section className="border-y border-archival-border bg-sand/40 py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest text-terracotta uppercase">
                <Tag className="h-4 w-4" />
                <span>Onomastics &amp; Ancestry ({totalSurnames} Surnames)</span>
              </div>
              <h2 className="mt-2 font-serif text-3xl font-bold text-indigo-ink">
                Sunni Bohra &amp; Sunni Vohra Surnames Explorer
              </h2>
            </div>

            <div className="relative w-full lg:w-80">
              <Search className="pointer-events-none absolute start-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
              <input
                type="text"
                value={surnameSearch}
                onChange={(e) => setSurnameSearch(e.target.value)}
                placeholder="Search surname (e.g., Olia, Kathrada, Patel)..."
                className="w-full rounded-full border border-archival-border-strong bg-alabaster py-2 ps-10 pe-4 text-sm text-charcoal placeholder:text-muted/70 focus:border-brass focus:outline-none"
              />
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            {SURNAME_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSurnameCategory(cat)}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                  surnameCategory === cat
                    ? "bg-indigo-ink text-alabaster"
                    : "border border-archival-border-strong bg-alabaster text-charcoal hover:border-brass"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            {filteredSurnameGroups.map((group) => (
              <div
                key={group.category}
                className="archival-card rounded-2xl p-6"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-serif text-2xl font-bold text-indigo-ink">
                    {group.category}
                  </h3>
                  <span className="rounded-full bg-sand px-2.5 py-0.5 text-[11px] font-semibold text-indigo-ink">
                    {group.examples.length}
                  </span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-muted">
                  {group.description}
                </p>
                <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                  {group.examples.map((ex) => (
                    <li
                      key={ex.name}
                      className="rounded-xl border border-archival-border bg-parchment px-3.5 py-2.5"
                    >
                      <p
                        translate="no"
                        className="notranslate text-sm font-bold text-indigo-ink"
                      >
                        {ex.name}
                      </p>
                      <p className="text-[10px] font-semibold text-brass">
                        {ex.lineage}
                      </p>
                      <p className="mt-0.5 text-xs text-muted">
                        {ex.originNote}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Dialect & Heritage Glossary */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest text-brass uppercase">
              <Sparkles className="h-4 w-4" />
              <span>Living Household Vocabulary</span>
            </div>
            <h2 className="mt-2 font-serif text-3xl font-bold text-indigo-ink">
              Interactive Dialect &amp; Heritage Glossary
            </h2>
          </div>

          <div className="relative w-full lg:w-80">
            <Search className="pointer-events-none absolute start-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search words (e.g., akni, chopda, jamaat)..."
              className="w-full rounded-full border border-archival-border-strong bg-alabaster py-2 ps-10 pe-4 text-sm text-charcoal placeholder:text-muted/70 focus:border-brass focus:outline-none"
            />
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {GLOSSARY_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setGlossaryCategory(cat)}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                glossaryCategory === cat
                  ? "bg-indigo-ink text-alabaster"
                  : "border border-archival-border-strong bg-alabaster text-charcoal hover:border-brass"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredTerms.map((term) => (
            <article
              key={term.id}
              id={term.id}
              className="archival-card flex flex-col justify-between rounded-2xl p-6"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-serif text-2xl font-bold text-indigo-ink">
                      {term.term}
                    </h3>
                    <p className="text-xs italic text-muted">
                      /{term.pronunciation}/
                    </p>
                  </div>
                  {term.gujaratiScript && (
                    <span className="rounded-lg bg-sand px-2.5 py-1 text-base font-semibold text-terracotta">
                      {term.gujaratiScript}
                    </span>
                  )}
                </div>

                <span className="mt-3 inline-block rounded-full bg-parchment px-2.5 py-0.5 text-[11px] font-semibold text-brass">
                  {term.category}
                </span>

                <p className="mt-3 text-sm font-semibold text-charcoal">
                  {term.meaning}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-muted">
                  {term.usageNote}
                </p>
              </div>

              <p className="mt-4 border-t border-archival-border pt-3 text-[11px] text-muted">
                <strong className="text-indigo-ink">Origin:</strong>{" "}
                {term.etymologyOrigin}
              </p>
            </article>
          ))}
        </div>
      </section>

      <SourcesBibliography references={refs} />
    </div>
  );
}
