"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Search, X } from "lucide-react";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { GlobalSearchModal } from "@/components/GlobalSearchModal";
import { useLanguage } from "@/components/LanguageProvider";

export function Navbar() {
  const pathname = usePathname();
  const { fallbackCopy } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const navLinks = [
    { href: "/branches", label: fallbackCopy.navBranches },
    { href: "/history", label: fallbackCopy.navHistory },
    { href: "/diaspora", label: fallbackCopy.navDiaspora },
    { href: "/archive", label: fallbackCopy.navArchive },
    { href: "/etymology", label: fallbackCopy.navEtymology },
    { href: "/notable", label: fallbackCopy.navNotable },
  ];

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-archival-border bg-parchment/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
          {/* Site Emblem */}
          <Link
            href="/"
            className="group flex shrink-0 items-center gap-3 focus:outline-none"
          >
            <div className="relative flex h-11 w-11 items-center justify-center overflow-hidden rounded-full bg-white shadow-xs ring-1 ring-brass/45 transition group-hover:ring-brass-bright">
              <Image
                src="/logo.png"
                alt="The International Sunni Bohra Heritage Portal Seal"
                width={44}
                height={44}
                priority
                className="h-full w-full rounded-full object-contain"
              />
            </div>
            <div className="hidden sm:block">
              <p className="font-serif text-lg leading-tight font-bold tracking-tight text-indigo-ink">
                {fallbackCopy.portalTitle}
              </p>
              <p className="text-[11px] font-medium tracking-wide text-muted">
                {fallbackCopy.portalSubtitle}
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary"
            className="hidden items-center gap-1 lg:flex"
          >
            {navLinks.map((link) => {
              const isActive =
                pathname === link.href ||
                (link.href !== "/" && pathname?.startsWith(link.href));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`rounded-lg px-3 py-2 text-sm font-medium transition ${
                    isActive
                      ? "bg-indigo-ink text-alabaster shadow-xs"
                      : "text-charcoal hover:bg-sand/80 hover:text-indigo-ink"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Controls: Search + 7-Language Switcher + Mobile Menu */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Open quick search"
              className="flex items-center gap-2 rounded-full border border-archival-border-strong bg-alabaster px-3 py-1.5 text-sm text-muted transition hover:border-brass hover:text-indigo-ink"
            >
              <Search className="h-4 w-4 text-indigo-ink" />
              <span className="hidden xl:inline text-xs">Search</span>
              <kbd className="notranslate hidden rounded bg-parchment px-1.5 py-0.5 font-mono text-[10px] text-muted sm:inline">
                Ctrl K
              </kbd>
            </button>

            <LanguageSwitcher />

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-archival-border bg-alabaster text-indigo-ink transition hover:bg-sand lg:hidden"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="border-t border-archival-border bg-alabaster px-4 py-3 lg:hidden">
            <nav className="grid grid-cols-2 gap-2">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={`rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                      isActive
                        ? "bg-indigo-ink text-alabaster"
                        : "bg-parchment text-charcoal hover:bg-sand"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>
          </div>
        )}
      </header>

      <GlobalSearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
      />
    </>
  );
}
