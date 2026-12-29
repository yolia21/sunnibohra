"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Archive,
  BookOpen,
  Compass,
  Globe2,
  History,
  Search,
  Users,
  X,
} from "lucide-react";
import { SUNNI_BOHRA_BRANCHES } from "@/data/branches";
import { TIMELINE_ERAS } from "@/data/timeline";
import { DIASPORA_HUBS } from "@/data/diaspora";
import { SEED_ARTIFACTS } from "@/data/artifacts";
import { GLOSSARY_TERMS } from "@/data/etymology";
import { NOTABLE_FIGURES } from "@/data/notableFigures";
import { useLanguage } from "@/components/LanguageProvider";

interface SearchResultItem {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  href: string;
  icon: "branch" | "history" | "diaspora" | "archive" | "etymology" | "notable";
}

interface GlobalSearchModalProps {
  open: boolean;
  onClose: () => void;
}

export function GlobalSearchModal({ open, onClose }: GlobalSearchModalProps) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const { fallbackCopy } = useLanguage();

  useEffect(() => {
    if (open) {
      setQuery("");
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [open]);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape" && open) {
        onClose();
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  const allItems: SearchResultItem[] = useMemo(() => {
    return [
      ...SUNNI_BOHRA_BRANCHES.map((b) => ({
        id: `branch-${b.id}`,
        title: b.name,
        subtitle: `${b.heartlandDistricts.join(", ")} · ${b.keyVillagesAndTowns
          .slice(0, 4)
          .join(", ")}`,
        category: "Branch",
        href: `/branches#${b.id}`,
        icon: "branch" as const,
      })),
      ...TIMELINE_ERAS.map((t) => ({
        id: `era-${t.id}`,
        title: `${t.period}: ${t.title}`,
        subtitle: t.subtitle,
        category: "History",
        href: `/history#${t.id}`,
        icon: "history" as const,
      })),
      ...DIASPORA_HUBS.map((d) => ({
        id: `hub-${d.id}`,
        title: d.name,
        subtitle: `${d.arrivalEra} · ${d.keyCities.slice(0, 3).join(", ")}`,
        category: "Diaspora",
        href: `/diaspora?hub=${d.id}`,
        icon: "diaspora" as const,
      })),
      ...SEED_ARTIFACTS.map((a) => ({
        id: `art-${a.id}`,
        title: a.title,
        subtitle: `${a.dateDisplay} · ${a.provenanceVillage}`,
        category: "Archive",
        href: `/archive?item=${a.id}`,
        icon: "archive" as const,
      })),
      ...GLOSSARY_TERMS.map((g) => ({
        id: `gloss-${g.id}`,
        title: `${g.term}${g.gujaratiScript ? ` (${g.gujaratiScript})` : ""}`,
        subtitle: g.meaning,
        category: "Etymology & Glossary",
        href: `/etymology#${g.id}`,
        icon: "etymology" as const,
      })),
      ...NOTABLE_FIGURES.map((n) => ({
        id: `notable-${n.id}`,
        title: `${n.name} (${n.lifespan})`,
        subtitle: `${n.roleTitle} · ${n.regions.join(", ")}`,
        category: "Notable Figure",
        href: `/notable#${n.id}`,
        icon: "notable" as const,
      })),
    ];
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allItems.slice(0, 8);
    return allItems
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.subtitle.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q)
      )
      .slice(0, 12);
  }, [allItems, query]);

  if (!open) return null;

  const renderIcon = (type: SearchResultItem["icon"]) => {
    switch (type) {
      case "branch":
        return <Compass className="h-4 w-4 text-brass" />;
      case "history":
        return <History className="h-4 w-4 text-terracotta" />;
      case "diaspora":
        return <Globe2 className="h-4 w-4 text-indigo-ink" />;
      case "archive":
        return <Archive className="h-4 w-4 text-brass" />;
      case "etymology":
        return <BookOpen className="h-4 w-4 text-terracotta" />;
      case "notable":
        return <Users className="h-4 w-4 text-indigo-ink" />;
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-indigo-ink/50 px-4 pt-20 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Global Portal Search"
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-2xl border border-archival-border-strong bg-alabaster shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-archival-border px-4 py-3.5">
          <Search className="h-5 w-5 shrink-0 text-brass" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={fallbackCopy.searchPlaceholder}
            className="w-full bg-transparent text-base text-charcoal placeholder:text-muted/70 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1 text-muted transition hover:bg-sand hover:text-indigo-ink"
            aria-label="Close search"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <div className="px-4 py-10 text-center text-sm text-muted">
              No archival entries matched &ldquo;{query}&rdquo;. Try searching
              for a village (e.g., Kholvad, Tankaria, Petlad), a diaspora hub
              (Burma, South Africa, Blackburn), or a figure (Kathrada, Dadoo).
            </div>
          ) : (
            <ul className="divide-y divide-archival-border/60">
              {filtered.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => {
                      router.push(item.href);
                      onClose();
                    }}
                    className="flex w-full items-start gap-3 rounded-xl px-3 py-3 text-start transition hover:bg-sand/70"
                  >
                    <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-archival-border bg-parchment">
                      {renderIcon(item.icon)}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <p className="truncate text-sm font-semibold text-indigo-ink">
                          {item.title}
                        </p>
                        <span className="shrink-0 rounded-full bg-parchment px-2 py-0.5 text-[11px] font-medium text-muted">
                          {item.category}
                        </span>
                      </div>
                      <p className="mt-0.5 truncate text-xs text-muted">
                        {item.subtitle}
                      </p>
                    </div>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-archival-border bg-parchment/70 px-4 py-2 text-[11px] text-muted">
          <span>Search across branches, villages, timeline, diaspora &amp; archive</span>
          <span className="notranslate hidden sm:inline">ESC to close</span>
        </div>
      </div>
    </div>
  );
}
