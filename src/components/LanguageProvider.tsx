"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import {
  FALLBACK_DICTIONARY,
  FallbackCopy,
  LanguageCode,
  SUPPORTED_LANGUAGES,
  getLanguageConfig,
} from "@/lib/i18n";

type TranslateStatus = "loading" | "ready" | "fallback";

interface LanguageContextValue {
  language: LanguageCode;
  dir: "ltr" | "rtl";
  setLanguage: (code: LanguageCode) => void;
  translateStatus: TranslateStatus;
  fallbackCopy: FallbackCopy;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(
  undefined
);

declare global {
  interface Window {
    googleTranslateElementInit?: () => void;
    google?: {
      translate?: {
        TranslateElement?: {
          new (
            options: {
              pageLanguage: string;
              includedLanguages: string;
              autoDisplay: boolean;
            },
            elementId: string
          ): unknown;
        };
      };
    };
  }
}

const STORAGE_KEY = "bohra_portal_lang";

function setGoogTransCookie(code: LanguageCode) {
  if (typeof document === "undefined") return;
  if (code === "en") {
    // Clear googtrans cookie so Google Translate restores original English DOM cleanly
    const expired = "Thu, 01 Jan 1970 00:00:00 GMT";
    document.cookie = `googtrans=; expires=${expired}; path=/; SameSite=Lax`;
    if (window.location.hostname && window.location.hostname !== "localhost") {
      document.cookie = `googtrans=; expires=${expired}; domain=.${window.location.hostname}; path=/; SameSite=Lax`;
    }
    return;
  }
  const value = `/en/${code}`;
  const expires = new Date(
    Date.now() + 365 * 24 * 60 * 60 * 1000
  ).toUTCString();
  document.cookie = `googtrans=${value}; expires=${expires}; path=/; SameSite=Lax`;
  if (window.location.hostname && window.location.hostname !== "localhost") {
    document.cookie = `googtrans=${value}; expires=${expires}; domain=.${window.location.hostname}; path=/; SameSite=Lax`;
  }
}

function readInitialLanguage(): LanguageCode {
  if (typeof window === "undefined") return "en";
  try {
    const cookieMatch = document.cookie.match(/(?:^|;\s*)googtrans=\/en\/([a-z]{2})/);
    if (cookieMatch) {
      const code = cookieMatch[1] as LanguageCode;
      if (SUPPORTED_LANGUAGES.some((l) => l.code === code)) return code;
    }
    const stored = window.localStorage.getItem(STORAGE_KEY) as LanguageCode | null;
    if (stored && SUPPORTED_LANGUAGES.some((l) => l.code === stored)) {
      return stored;
    }
  } catch {
    // Ignore storage access errors
  }
  return "en";
}

function applyDocumentLanguageAttributes(code: LanguageCode) {
  if (typeof document === "undefined") return;
  const html = document.documentElement;
  const cfg = getLanguageConfig(code);
  html.dir = cfg.dir;
  html.lang = code;
  html.classList.remove(
    "lang-en",
    "lang-ur",
    "lang-gu",
    "lang-fr",
    "lang-ms",
    "lang-af",
    "lang-my"
  );
  if (cfg.dir === "ltr") {
    html.classList.remove("translated-rtl");
  }
  html.classList.add(`lang-${code}`);
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<LanguageCode>("en");
  const [translateStatus, setTranslateStatus] =
    useState<TranslateStatus>("loading");
  const initializedRef = useRef(false);
  const desiredLangRef = useRef<LanguageCode>("en");

  const triggerGoogleCombo = useCallback((code: LanguageCode): boolean => {
    const select = document.querySelector<HTMLSelectElement>(".goog-te-combo");
    if (!select) return false;
    select.value = code === "en" ? "en" : code;
    select.dispatchEvent(new Event("change", { bubbles: true }));
    return true;
  }, []);

  const setLanguage = useCallback(
    (code: LanguageCode) => {
      desiredLangRef.current = code;
      setLanguageState(code);
      applyDocumentLanguageAttributes(code);
      setGoogTransCookie(code);
      try {
        window.localStorage.setItem(STORAGE_KEY, code);
      } catch {
        // Ignore storage errors
      }

      const dispatched = triggerGoogleCombo(code);
      if (!dispatched && code !== "en") {
        // Retry briefly in case Google Translate widget is still finishing init
        setTimeout(() => {
          triggerGoogleCombo(code);
        }, 700);
      }
      // Enforce desired dir/classes after Google Translate finishes async DOM updates
      setTimeout(() => {
        applyDocumentLanguageAttributes(desiredLangRef.current);
      }, 250);
    },
    [triggerGoogleCombo]
  );

  useEffect(() => {
    const initial = readInitialLanguage();
    desiredLangRef.current = initial;
    setLanguageState(initial);
    applyDocumentLanguageAttributes(initial);

    // Observe <html> changes so Google Translate never overrides desired RTL/LTR direction
    const observer = new MutationObserver(() => {
      const html = document.documentElement;
      const desired = desiredLangRef.current;
      const desiredDir = getLanguageConfig(desired).dir;
      if (html.dir !== desiredDir) {
        html.dir = desiredDir;
      }
      if (desired === "ur" && !html.classList.contains("lang-ur")) {
        html.classList.add("lang-ur");
      } else if (desired !== "ur" && html.classList.contains("lang-ur")) {
        html.classList.remove("lang-ur");
      }
      if (desiredDir === "ltr" && html.classList.contains("translated-rtl")) {
        html.classList.remove("translated-rtl");
      }
      // Keep body top pinned at 0 if Google Translate injects inline top: 40px
      if (document.body.style.top && document.body.style.top !== "0px") {
        document.body.style.top = "0px";
      }
    });

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class", "lang", "dir"],
    });

    if (!initializedRef.current) {
      initializedRef.current = true;
      window.googleTranslateElementInit = () => {
        if (window.google?.translate?.TranslateElement) {
          new window.google.translate.TranslateElement(
            {
              pageLanguage: "en",
              includedLanguages: "en,ur,gu,fr,ms,af,my",
              autoDisplay: false,
            },
            "google_translate_element"
          );
          setTranslateStatus("ready");
          const active = readInitialLanguage();
          if (active !== "en") {
            setTimeout(() => triggerGoogleCombo(active), 350);
          }
        }
      };

      const existingScript = document.getElementById("google-translate-script");
      if (!existingScript) {
        const script = document.createElement("script");
        script.id = "google-translate-script";
        script.src =
          "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
        script.async = true;
        script.onerror = () => {
          setTranslateStatus("fallback");
        };
        document.body.appendChild(script);
      }

      // If Google Translate fails to initialize within 4.5s (e.g., ad-blocker/offline), mark fallback gracefully
      const fallbackTimer = window.setTimeout(() => {
        setTranslateStatus((prev) => (prev === "loading" ? "fallback" : prev));
      }, 4500);

      return () => {
        window.clearTimeout(fallbackTimer);
        observer.disconnect();
      };
    }

    return () => observer.disconnect();
  }, [triggerGoogleCombo]);

  const cfg = getLanguageConfig(language);

  return (
    <LanguageContext.Provider
      value={{
        language,
        dir: cfg.dir,
        setLanguage,
        translateStatus,
        fallbackCopy: FALLBACK_DICTIONARY[language],
      }}
    >
      {/* Hidden Google Translate mount point */}
      <div
        id="google_translate_element"
        className="sr-only pointer-events-none fixed -top-96 -left-96 opacity-0"
        aria-hidden="true"
      />
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return ctx;
}
