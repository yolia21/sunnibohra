"use client";

import React, { Suspense, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  Archive,
  ArrowRight,
  CheckCircle2,
  MapPin,
  Search,
  Upload,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import {
  ARTIFACT_CATEGORIES,
  ArtifactCategory,
  HeritageArtifact,
  SEED_ARTIFACTS,
} from "@/data/artifacts";
import { SUNNI_BOHRA_BRANCHES } from "@/data/branches";
import { ArchivalPlate } from "@/components/ArchivalPlate";
import type {
  ArchiveSubmissionPayload,
  CommunitySubmission,
} from "@/lib/submissionsStore";
import { processUploadFile } from "@/lib/compressImage";

function submissionToArtifact(sub: CommunitySubmission): HeritageArtifact {
  const p = sub.payload as ArchiveSubmissionPayload;
  const parsedYear = parseInt(p.dateDisplay, 10) || 1950;
  return {
    id: sub.id,
    accessionNumber: `SBH-CV-${sub.id.slice(-4).toUpperCase()}`,
    title: p.title,
    category: p.category,
    dateDisplay: p.dateDisplay,
    yearSort: parsedYear,
    provenanceVillage: p.provenanceVillage,
    currentRegion: p.currentRegion,
    branch: p.branch,
    material: p.fileName
      ? `Community Uploaded File (${p.fileName})`
      : "Community Verified Archival Submission",
    dimensionsOrFormat: "Curator-Verified Community Record",
    shortDescription: p.description.slice(0, 180),
    historicalContext: p.description,
    relatedTimelineEraId: "modern-global",
    communitySubmitted: true,
    submittedBy: p.submittedBy,
    imageDataUrl: p.imageDataUrl,
  };
}

function ArchiveContent() {
  const searchParams = useSearchParams();
  const [artifacts, setArtifacts] = useState<HeritageArtifact[]>(SEED_ARTIFACTS);
  const [categoryFilter, setCategoryFilter] = useState<
    "All" | ArtifactCategory
  >("All");
  const [branchFilter, setBranchFilter] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedArtifact, setSelectedArtifact] =
    useState<HeritageArtifact | null>(null);
  const [zoomed, setZoomed] = useState(false);

  // Contribute Modal State
  const [contributeOpen, setContributeOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [emailDelivered, setEmailDelivered] = useState(false);
  const [lastMailtoHref, setLastMailtoHref] = useState(
    "mailto:yusufolia21@gmail.com"
  );
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [formTitle, setFormTitle] = useState("");
  const [formCategory, setFormCategory] = useState<ArtifactCategory>(
    "Historic Photographs"
  );
  const [formYear, setFormYear] = useState("");
  const [formVillage, setFormVillage] = useState("");
  const [formCountry, setFormCountry] = useState("");
  const [formBranch, setFormBranch] = useState(SUNNI_BOHRA_BRANCHES[0].name);
  const [formSubmitter, setFormSubmitter] = useState("");
  const [formDescription, setFormDescription] = useState("");
  const [formFile, setFormFile] = useState<File | null>(null);
  const [formImagePreview, setFormImagePreview] = useState<string | undefined>(
    undefined
  );
  const [fileCompressed, setFileCompressed] = useState(false);
  const [fileProcessing, setFileProcessing] = useState(false);

  // Load curator-approved community submissions from the Moderation Queue API
  useEffect(() => {
    let active = true;
    async function loadApproved() {
      try {
        const res = await fetch(
          "/api/submissions?status=approved&type=archive",
          { cache: "no-store" }
        );
        if (!res.ok) return;
        const data = (await res.json()) as {
          submissions?: CommunitySubmission[];
        };
        if (active && Array.isArray(data.submissions)) {
          const approvedArtifacts = data.submissions.map(submissionToArtifact);
          setArtifacts([...approvedArtifacts, ...SEED_ARTIFACTS]);
        }
      } catch {
        // Keep seeded artifacts on network error
      }
    }
    loadApproved();
    return () => {
      active = false;
    };
  }, []);

  // Sync URL query params (?item= or ?contribute=1)
  useEffect(() => {
    const itemParam = searchParams.get("item");
    if (itemParam) {
      const found = artifacts.find((a) => a.id === itemParam);
      if (found) setSelectedArtifact(found);
    }
    if (searchParams.get("contribute") === "1") {
      setContributeOpen(true);
    }
  }, [searchParams, artifacts]);

  const filteredArtifacts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return artifacts.filter((a) => {
      if (categoryFilter !== "All" && a.category !== categoryFilter) {
        return false;
      }
      if (branchFilter !== "All" && a.branch !== branchFilter) {
        return false;
      }
      if (!q) return true;
      return (
        a.title.toLowerCase().includes(q) ||
        a.provenanceVillage.toLowerCase().includes(q) ||
        a.currentRegion.toLowerCase().includes(q) ||
        a.shortDescription.toLowerCase().includes(q) ||
        a.dateDisplay.toLowerCase().includes(q) ||
        a.accessionNumber.toLowerCase().includes(q)
      );
    });
  }, [artifacts, categoryFilter, branchFilter, searchQuery]);

  const handleImageChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    setSubmitError(null);
    setFileCompressed(false);
    if (!file) {
      setFormFile(null);
      setFormImagePreview(undefined);
      return;
    }

    setFileProcessing(true);
    try {
      const processed = await processUploadFile(file);
      setFormFile(processed.file);
      setFormImagePreview(processed.dataUrl);
      setFileCompressed(processed.compressed);
    } catch (err) {
      setFormFile(null);
      setFormImagePreview(undefined);
      e.target.value = "";
      setSubmitError(
        err instanceof Error
          ? err.message
          : "Image is too large. Please upload a photo under 3 MB."
      );
    } finally {
      setFileProcessing(false);
    }
  };

  const handleContributeSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formTitle.trim() || !formDescription.trim() || isSubmitting) return;

    setIsSubmitting(true);
    setSubmitError(null);

    const cleanTitle = formTitle.trim();
    const cleanDate = formYear.trim() || "Mid-20th Century";
    const cleanVillage = formVillage.trim() || "Gujarat Heartland";
    const cleanRegion = formCountry.trim() || "Global Diaspora";
    const cleanSubmitter = formSubmitter.trim() || "Community Contributor";
    const cleanDesc = formDescription.trim();

    const mailSubject = encodeURIComponent(
      `[Sunni Bohra Archive Submission] ${cleanTitle} (${formCategory})`
    );
    const mailBody = encodeURIComponent(
      `Title: ${cleanTitle}\nCategory: ${formCategory}\nEra / Year: ${cleanDate}\nAncestral Village: ${cleanVillage}\nCurrent Region: ${cleanRegion}\nBranch: ${formBranch}\nSubmitted By: ${cleanSubmitter}\nAttached File: ${formFile ? formFile.name : "None"}\n\nHistorical Story & Description:\n${cleanDesc}`
    );
    setLastMailtoHref(
      `mailto:yusufolia21@gmail.com?subject=${mailSubject}&body=${mailBody}`
    );

    try {
      // 1. Save to server-side Moderation Queue with status: 'pending'
      const queueRes = await fetch("/api/submissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "archive",
          payload: {
            title: cleanTitle,
            category: formCategory,
            dateDisplay: cleanDate,
            provenanceVillage: cleanVillage,
            currentRegion: cleanRegion,
            branch: formBranch,
            submittedBy: cleanSubmitter,
            description: cleanDesc,
            imageDataUrl: formImagePreview,
            fileName: formFile?.name,
          },
        }),
      });

      if (!queueRes.ok) {
        const errData = (await queueRes.json().catch(() => ({}))) as {
          error?: string;
          details?: string;
        };
        const msg = errData.details
          ? `${errData.error ?? "Failed to save submission."} (${errData.details})`
          : errData.error ?? "Unable to submit right now. Please try again.";
        setSubmitError(msg);
        setIsSubmitting(false);
        return;
      }

      // 2. Notify curator email asynchronously (non-blocking so UI confirms immediately)
      const mailPayload = new FormData();
      mailPayload.append(
        "_subject",
        `[Sunni Bohra Archive Pending Review] ${cleanTitle} (${formCategory})`
      );
      mailPayload.append("_template", "table");
      mailPayload.append("_captcha", "false");
      mailPayload.append("Title", cleanTitle);
      mailPayload.append("Category", formCategory);
      mailPayload.append("Era_Year", cleanDate);
      mailPayload.append("Ancestral_Village", cleanVillage);
      mailPayload.append("Current_Region", cleanRegion);
      mailPayload.append("Regional_Branch", formBranch);
      mailPayload.append("Submitted_By", cleanSubmitter);
      mailPayload.append("Description", cleanDesc);
      if (formFile) {
        mailPayload.append("attachment", formFile, formFile.name);
      }

      fetch("https://formsubmit.co/ajax/yusufolia21@gmail.com", {
        method: "POST",
        body: mailPayload,
        headers: { Accept: "application/json" },
      })
        .then((r) => {
          if (r.ok) setEmailDelivered(true);
        })
        .catch(() => undefined);

      setEmailDelivered(false);
      setIsSubmitting(false);
      setSubmitSuccess(true);
      setFormTitle("");
      setFormYear("");
      setFormVillage("");
      setFormCountry("");
      setFormSubmitter("");
      setFormDescription("");
      setFormFile(null);
      setFormImagePreview(undefined);
    } catch {
      setSubmitError("Network error while submitting. Please try again.");
      setIsSubmitting(false);
    }
  };

  return (
    <div className="pb-16">
      {/* Header */}
      <section className="haveli-lattice border-b border-archival-border bg-sand/50 py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest text-brass uppercase">
                <Archive className="h-4 w-4" />
                <span>Curated Museum Collection</span>
              </div>
              <h1 className="mt-2 font-serif text-4xl font-bold text-indigo-ink sm:text-5xl">
                The Digital Heritage Archive
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
                Browse historic photographs, Gujarati–Urdu nikahnamas, red-cloth
                chopda trade ledgers, historic masjids, textiles, and recorded
                oral histories—or preserve your own family artifacts.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setContributeOpen(true)}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-indigo-ink px-6 py-3 text-sm font-semibold text-alabaster shadow-md transition hover:bg-terracotta"
            >
              <Upload className="h-4 w-4" />
              <span>Contribute to the Archive</span>
            </button>
          </div>

          {/* Filters & Search */}
          <div className="mt-8 space-y-4">
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setCategoryFilter("All")}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                  categoryFilter === "All"
                    ? "bg-indigo-ink text-alabaster"
                    : "border border-archival-border-strong bg-alabaster text-charcoal hover:border-brass"
                }`}
              >
                All Categories ({artifacts.length})
              </button>
              {ARTIFACT_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategoryFilter(cat)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                    categoryFilter === cat
                      ? "bg-indigo-ink text-alabaster"
                      : "border border-archival-border-strong bg-alabaster text-charcoal hover:border-brass"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute start-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by title, village, year, or accession number..."
                  className="w-full rounded-full border border-archival-border-strong bg-alabaster py-2 ps-10 pe-4 text-sm text-charcoal placeholder:text-muted/70 focus:border-brass focus:outline-none"
                />
              </div>

              <select
                value={branchFilter}
                onChange={(e) => setBranchFilter(e.target.value)}
                aria-label="Filter by branch"
                className="rounded-full border border-archival-border-strong bg-alabaster px-4 py-2 text-sm text-charcoal focus:border-brass focus:outline-none"
              >
                <option value="All">All Branches</option>
                {SUNNI_BOHRA_BRANCHES.map((b) => (
                  <option key={b.id} value={b.name}>
                    {b.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Archive Grid */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Community Archive Callout for rare family Documents & Nikahnamas / Chopda Ledgers */}
        {(categoryFilter === "Documents & Nikahnamas" ||
          categoryFilter === "Trade Ledgers (Chopdas)") && (
          <div className="mb-8 flex flex-col items-start justify-between gap-4 rounded-2xl border-2 border-dashed border-brass/50 bg-alabaster p-6 sm:flex-row sm:items-center">
            <div>
              <span className="rounded-full bg-brass/15 px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-brass uppercase">
                Community Archive Callout
              </span>
              <h2 className="mt-2 font-serif text-2xl font-bold text-indigo-ink">
                {categoryFilter === "Documents & Nikahnamas"
                  ? "Help Preserve Ancestral Sunni Bohra Nikahnamas & Family Deeds"
                  : "Help Preserve Gujarati Chopda Trade Ledgers & Hundis"}
              </h2>
              <p className="mt-1 max-w-2xl text-xs leading-relaxed text-muted sm:text-sm">
                {categoryFilter === "Documents & Nikahnamas"
                  ? "Authentic family nikahnamas, village jamaat sanads, and bilingual Gujarati–Urdu marriage contracts are rarely found in public museum repositories. If your family holds a historic nikahnama from Gujarat, South Africa, Burma, Mauritius, or the UK, upload a scan to preserve it for future generations."
                  : "Traditional red-cloth bound Gujarati chopda account books and family shipping receipts are irreplaceable primary sources of Indian Ocean merchant history. Share a photograph or scan from your family archive."}
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setFormCategory(categoryFilter);
                setContributeOpen(true);
              }}
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-brass px-5 py-2.5 text-xs font-semibold text-alabaster shadow-xs transition hover:bg-brass-bright"
            >
              <Upload className="h-4 w-4" />
              <span>
                Upload{" "}
                {categoryFilter === "Documents & Nikahnamas"
                  ? "a Nikahnama / Document"
                  : "a Trade Ledger"}
              </span>
            </button>
          </div>
        )}

        {filteredArtifacts.length === 0 ? (
          <div className="archival-card rounded-2xl p-12 text-center text-muted">
            No archival items matched your filters. Try clearing your search or
            selecting &ldquo;All Categories&rdquo;.
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredArtifacts.map((artifact) => (
              <article
                key={artifact.id}
                onClick={() => {
                  setZoomed(false);
                  setSelectedArtifact(artifact);
                }}
                className="archival-card group flex cursor-pointer flex-col overflow-hidden rounded-2xl transition hover:-translate-y-1"
              >
                <div className="relative">
                  <ArchivalPlate
                    artifact={artifact}
                    className="aspect-[16/10]"
                  />
                  {artifact.communitySubmitted && (
                    <span className="absolute start-3 top-3 rounded-full bg-brass px-2.5 py-1 text-[10px] font-bold tracking-wide text-alabaster uppercase shadow-xs">
                      Community Verified
                    </span>
                  )}
                </div>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-semibold text-brass">
                        {artifact.category}
                      </span>
                      <span className="font-mono text-[11px] text-muted">
                        {artifact.dateDisplay}
                      </span>
                    </div>
                    <h2 className="mt-2 font-serif text-xl font-bold text-indigo-ink group-hover:text-terracotta">
                      {artifact.title}
                    </h2>
                    <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-muted">
                      {artifact.shortDescription}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-archival-border pt-3 text-xs text-muted">
                    <span className="inline-flex items-center gap-1 truncate">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-terracotta" />
                      <span className="truncate">
                        {artifact.provenanceVillage}
                      </span>
                    </span>
                    <span className="shrink-0 font-semibold text-indigo-ink">
                      Inspect →
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* High-Detail Archival Inspection Modal */}
      {selectedArtifact && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-indigo-ink/65 p-4 backdrop-blur-xs"
          onClick={() => setSelectedArtifact(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Archival Artifact Inspection"
        >
          <div
            className="max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-archival-border-strong bg-alabaster shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-archival-border bg-alabaster/95 px-6 py-4 backdrop-blur-xs">
              <div className="flex items-center gap-2">
                <span className="rounded bg-sand px-2 py-0.5 font-mono text-xs font-semibold text-indigo-ink">
                  {selectedArtifact.accessionNumber}
                </span>
                {selectedArtifact.communitySubmitted && (
                  <span className="rounded-full bg-brass px-2.5 py-0.5 text-[10px] font-bold text-alabaster uppercase">
                    Community Verified
                  </span>
                )}
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setZoomed((z) => !z)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-archival-border-strong bg-parchment px-3 py-1 text-xs font-semibold text-indigo-ink hover:border-brass"
                >
                  {zoomed ? (
                    <>
                      <ZoomOut className="h-3.5 w-3.5" />
                      <span>Reset Zoom</span>
                    </>
                  ) : (
                    <>
                      <ZoomIn className="h-3.5 w-3.5" />
                      <span>Zoom Plate</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedArtifact(null)}
                  className="rounded-lg p-1.5 text-muted hover:bg-sand hover:text-indigo-ink"
                  aria-label="Close inspection modal"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            <div className="grid gap-6 p-6 md:grid-cols-12">
              {/* Zoomable Plate */}
              <div className="overflow-hidden rounded-xl border border-archival-border bg-parchment md:col-span-6">
                <div
                  className={`transition-transform duration-300 ${
                    zoomed ? "scale-135 cursor-zoom-out" : "cursor-zoom-in"
                  }`}
                  onClick={() => setZoomed((z) => !z)}
                >
                  <ArchivalPlate
                    artifact={selectedArtifact}
                    className="aspect-[4/3]"
                  />
                </div>
              </div>

              {/* Provenance Metadata */}
              <div className="flex flex-col justify-between md:col-span-6">
                <div>
                  <span className="text-xs font-semibold tracking-wider text-brass uppercase">
                    {selectedArtifact.category}
                  </span>
                  <h2 className="mt-1 font-serif text-2xl font-bold text-indigo-ink sm:text-3xl">
                    {selectedArtifact.title}
                  </h2>

                  <dl className="mt-5 grid grid-cols-2 gap-3 rounded-xl border border-archival-border bg-parchment p-4 text-xs">
                    <div>
                      <dt className="font-semibold text-muted">Date / Era</dt>
                      <dd className="mt-0.5 font-semibold text-indigo-ink">
                        {selectedArtifact.dateDisplay}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-muted">Branch</dt>
                      <dd className="mt-0.5 font-semibold text-indigo-ink">
                        {selectedArtifact.branch}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-muted">
                        Provenance / Village
                      </dt>
                      <dd className="mt-0.5 text-charcoal">
                        {selectedArtifact.provenanceVillage}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-muted">
                        Current Region
                      </dt>
                      <dd className="mt-0.5 text-charcoal">
                        {selectedArtifact.currentRegion}
                      </dd>
                    </div>
                    <div className="col-span-2">
                      <dt className="font-semibold text-muted">
                        Material &amp; Format
                      </dt>
                      <dd className="mt-0.5 text-charcoal">
                        {selectedArtifact.material} ·{" "}
                        {selectedArtifact.dimensionsOrFormat}
                      </dd>
                    </div>
                    {selectedArtifact.submittedBy && (
                      <div className="col-span-2">
                        <dt className="font-semibold text-muted">
                          Contributed By
                        </dt>
                        <dd className="mt-0.5 font-medium text-terracotta">
                          {selectedArtifact.submittedBy}
                        </dd>
                      </div>
                    )}
                  </dl>

                  <div className="mt-5">
                    <h3 className="text-xs font-semibold tracking-wider text-indigo-ink uppercase">
                      Historical Context
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-charcoal">
                      {selectedArtifact.historicalContext}
                    </p>
                  </div>
                </div>

                <div className="mt-6 border-t border-archival-border pt-4">
                  <Link
                    href={`/history#${selectedArtifact.relatedTimelineEraId}`}
                    onClick={() => setSelectedArtifact(null)}
                    className="inline-flex items-center gap-2 text-xs font-semibold text-terracotta hover:underline"
                  >
                    <span>Explore related era on the Historical Timeline</span>
                    <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Contribute to the Archive Modal */}
      {contributeOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-indigo-ink/65 p-4 backdrop-blur-xs"
          onClick={() => setContributeOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Contribute to the Digital Heritage Archive"
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-archival-border-strong bg-alabaster shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-archival-border bg-indigo-ink px-6 py-4 text-alabaster">
              <div>
                <h2 className="font-serif text-2xl font-bold">
                  Contribute to the Digital Archive
                </h2>
                <p className="text-xs text-alabaster/75">
                  Share family photos, village histories, nikahnamas, or oral
                  memories.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setContributeOpen(false)}
                className="rounded-lg p-1.5 text-alabaster/70 hover:bg-alabaster/10 hover:text-alabaster"
                aria-label="Close contribute modal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {submitSuccess ? (
              <div className="p-10 text-center">
                <CheckCircle2 className="mx-auto h-12 w-12 text-brass" />
                <h3 className="mt-3 font-serif text-2xl font-bold text-indigo-ink">
                  Submission Received for Curator Review
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  Thank you! Your submission has been received and is pending
                  review by the archive curators.
                  {emailDelivered
                    ? " A notification has also been sent to yusufolia21@gmail.com."
                    : ""}
                </p>
                <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                  <a
                    href={lastMailtoHref}
                    className="inline-flex items-center gap-2 rounded-full border border-brass bg-parchment px-5 py-2 text-xs font-semibold text-indigo-ink transition hover:bg-sand"
                  >
                    <span>Email yusufolia21@gmail.com</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitSuccess(false);
                      setContributeOpen(false);
                    }}
                    className="rounded-full bg-indigo-ink px-5 py-2 text-xs font-semibold text-alabaster hover:bg-terracotta"
                  >
                    Return to Archive
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleContributeSubmit} className="space-y-4 p-6">
                {submitError && (
                  <div className="rounded-xl border border-terracotta/40 bg-terracotta/10 px-4 py-2.5 text-xs font-medium text-terracotta">
                    {submitError}
                  </div>
                )}
                <div>
                  <label className="block text-xs font-semibold text-indigo-ink">
                    Artifact Title *
                  </label>
                  <input
                    required
                    type="text"
                    value={formTitle}
                    onChange={(e) => setFormTitle(e.target.value)}
                    placeholder="e.g., 1942 Family Wedding Portrait in Kholvad"
                    className="mt-1 w-full rounded-xl border border-archival-border-strong bg-parchment px-3.5 py-2.5 text-sm text-charcoal focus:border-brass focus:outline-none"
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold text-indigo-ink">
                      Category
                    </label>
                    <select
                      value={formCategory}
                      onChange={(e) =>
                        setFormCategory(e.target.value as ArtifactCategory)
                      }
                      className="mt-1 w-full rounded-xl border border-archival-border-strong bg-parchment px-3.5 py-2.5 text-sm text-charcoal focus:border-brass focus:outline-none"
                    >
                      {ARTIFACT_CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-indigo-ink">
                      Era / Year *
                    </label>
                    <input
                      required
                      type="text"
                      value={formYear}
                      onChange={(e) => setFormYear(e.target.value)}
                      placeholder="e.g., 1936 or c. 1950s"
                      className="mt-1 w-full rounded-xl border border-archival-border-strong bg-parchment px-3.5 py-2.5 text-sm text-charcoal focus:border-brass focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold text-indigo-ink">
                      Ancestral Village / Town *
                    </label>
                    <input
                      required
                      type="text"
                      value={formVillage}
                      onChange={(e) => setFormVillage(e.target.value)}
                      placeholder="e.g., Tankaria, Kathor, Petlad"
                      className="mt-1 w-full rounded-xl border border-archival-border-strong bg-parchment px-3.5 py-2.5 text-sm text-charcoal focus:border-brass focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-indigo-ink">
                      Current Country / City
                    </label>
                    <input
                      type="text"
                      value={formCountry}
                      onChange={(e) => setFormCountry(e.target.value)}
                      placeholder="e.g., Blackburn, UK or Johannesburg, SA"
                      className="mt-1 w-full rounded-xl border border-archival-border-strong bg-parchment px-3.5 py-2.5 text-sm text-charcoal focus:border-brass focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold text-indigo-ink">
                      Regional Branch
                    </label>
                    <select
                      value={formBranch}
                      onChange={(e) => setFormBranch(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-archival-border-strong bg-parchment px-3.5 py-2.5 text-sm text-charcoal focus:border-brass focus:outline-none"
                    >
                      {SUNNI_BOHRA_BRANCHES.map((b) => (
                        <option key={b.id} value={b.name}>
                          {b.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-indigo-ink">
                      Your Name / Family Credit
                    </label>
                    <input
                      type="text"
                      value={formSubmitter}
                      onChange={(e) => setFormSubmitter(e.target.value)}
                      placeholder="e.g., Patel Family Archive"
                      className="mt-1 w-full rounded-xl border border-archival-border-strong bg-parchment px-3.5 py-2.5 text-sm text-charcoal focus:border-brass focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-indigo-ink">
                    Historical Story &amp; Description *
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={formDescription}
                    onChange={(e) => setFormDescription(e.target.value)}
                    placeholder="Share who is pictured, the historical occasion, or the oral story behind this artifact..."
                    className="mt-1 w-full rounded-xl border border-archival-border-strong bg-parchment px-3.5 py-2.5 text-sm text-charcoal focus:border-brass focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-indigo-ink">
                    Upload Photograph or Document Scan (Optional)
                  </label>
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp,image/*,.pdf"
                    onChange={handleImageChange}
                    className="mt-1 block w-full text-xs text-muted file:me-3 file:rounded-full file:border-0 file:bg-indigo-ink file:px-4 file:py-2 file:text-xs file:font-semibold file:text-alabaster hover:file:bg-terracotta"
                  />
                  <p className="mt-1.5 text-[11px] text-muted">
                    Max file size: 3 MB (JPG, PNG, WebP). Large photos are
                    automatically compressed.
                  </p>
                  {fileProcessing && (
                    <p className="mt-1.5 text-xs font-medium text-brass">
                      Optimizing image for upload...
                    </p>
                  )}
                  {fileCompressed && (
                    <p className="mt-1.5 text-xs font-medium text-emerald-700">
                      Photo automatically compressed to fit under 3 MB.
                    </p>
                  )}
                  {formFile && !formImagePreview && (
                    <p className="mt-2 text-xs font-medium text-indigo-ink">
                      Attached document: {formFile.name}
                    </p>
                  )}
                  {formImagePreview && (
                    <div className="mt-3 overflow-hidden rounded-xl border border-archival-border">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={formImagePreview}
                        alt="Upload preview"
                        className="max-h-44 w-full object-cover"
                      />
                    </div>
                  )}
                  <p className="mt-2 text-[11px] text-muted">
                    Submissions enter our curator moderation queue for archival
                    verification before appearing publicly.
                  </p>
                </div>

                <div className="flex items-center justify-end gap-3 border-t border-archival-border pt-4">
                  <button
                    type="button"
                    onClick={() => setContributeOpen(false)}
                    className="rounded-full px-4 py-2 text-xs font-semibold text-muted hover:text-indigo-ink"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting || fileProcessing}
                    className="inline-flex items-center gap-2 rounded-full bg-brass px-6 py-2.5 text-sm font-semibold text-alabaster transition hover:bg-brass-bright disabled:opacity-60"
                  >
                    <Upload className="h-4 w-4" />
                    <span>
                      {isSubmitting
                        ? "Sending for approval..."
                        : "Submit to Archive"}
                    </span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default function ArchivePage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-20 text-center text-muted">
          Loading Digital Heritage Archive...
        </div>
      }
    >
      <ArchiveContent />
    </Suspense>
  );
}
