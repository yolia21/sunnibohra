"use client";

import React, { useEffect, useRef, useState } from "react";
import { Check, ChevronDown, Globe } from "lucide-react";
import { SUPPORTED_LANGUAGES, getLanguageConfig } from "@/lib/i18n";
import { useLanguage } from "@/components/LanguageProvider";

export function LanguageSwitcher() {
  const { language, setLanguage, translateStatus, fallbackCopy } = useLanguage();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const activeLang = getLanguageConfig(language);

  useEffect(() => {
    function handleOutsideClick(e: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    }
    function handleEscape(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label="Select display language"
        className="notranslate flex items-center gap-2 rounded-full border border-archival-border-strong bg-alabaster px-3 py-1.5 text-sm font-medium text-indigo-ink shadow-xs transition hover:border-brass hover:bg-sand/60"
      >
        <Globe className="h-4 w-4 shrink-0 text-brass" />
        <span className="max-w-[92px] truncate">{activeLang.nativeName}</span>
        <ChevronDown
          className={`h-3.5 w-3.5 shrink-0 text-muted transition-transform ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {open && (
        <div
          role="listbox"
          aria-label="Languages"
          className="notranslate absolute end-0 z-50 mt-2 w-64 overflow-hidden rounded-xl border border-archival-border-strong bg-alabaster shadow-xl"
        >
          <div className="border-b border-archival-border bg-sand/50 px-3.5 py-2">
            <p className="text-[11px] font-semibold tracking-wider text-muted uppercase">
              7-Language Archive Edition
            </p>
          </div>
          <ul className="max-h-80 overflow-y-auto py-1">
            {SUPPORTED_LANGUAGES.map((lang) => {
              const isSelected = lang.code === language;
              return (
                <li key={lang.code}>
                  <button
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onClick={() => {
                      setLanguage(lang.code);
                      setOpen(false);
                    }}
                    className={`flex w-full items-center justify-between gap-3 px-3.5 py-2.5 text-start transition ${
                      isSelected
                        ? "bg-indigo-ink/8 text-indigo-ink"
                        : "text-charcoal hover:bg-sand/60"
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span
                          className="text-sm font-semibold text-indigo-ink"
                          dir={lang.dir}
                        >
                          {lang.nativeName}
                        </span>
                        {lang.dir === "rtl" && (
                          <span className="rounded bg-brass/15 px-1.5 py-0.5 text-[10px] font-semibold text-brass">
                            RTL
                          </span>
                        )}
                      </div>
                      <p className="truncate text-xs text-muted">
                        {lang.englishName} · {lang.regionHint}
                      </p>
                    </div>
                    {isSelected && (
                      <Check className="h-4 w-4 shrink-0 text-brass" />
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
          <div className="border-t border-archival-border bg-parchment/80 px-3.5 py-2 text-[11px] text-muted">
            {translateStatus === "ready" ? (
              <span>Powered by Google Translate · RTL auto-enabled for Urdu</span>
            ) : translateStatus === "fallback" ? (
              <span>{fallbackCopy.fallbackNotice}</span>
            ) : (
              <span>Initializing translation engine...</span>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
