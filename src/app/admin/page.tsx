"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  Archive,
  Check,
  CheckCircle2,
  Clock,
  Database,
  Lock,
  LogOut,
  MapPin,
  RefreshCw,
  ShieldCheck,
  Trash2,
  Users,
  XCircle,
} from "lucide-react";
import type {
  ArchiveSubmissionPayload,
  CommunitySubmission,
  NotableSubmissionPayload,
  SubmissionStatus,
  SubmissionType,
} from "@/lib/submissionsStore";

export default function AdminPortalPage() {
  const [authChecked, setAuthChecked] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);
  const [adminEmail, setAdminEmail] = useState<string | undefined>();
  const [authConfigured, setAuthConfigured] = useState(true);
  const [storageMode, setStorageMode] = useState<string | undefined>();

  // Login Form
  const [emailInput, setEmailInput] = useState("");
  const [passwordInput, setPasswordInput] = useState("");
  const [loginError, setLoginError] = useState<string | null>(null);
  const [loggingIn, setLoggingIn] = useState(false);

  // Moderation Queue State
  const [submissions, setSubmissions] = useState<CommunitySubmission[]>([]);
  const [loadingQueue, setLoadingQueue] = useState(false);
  const [statusTab, setStatusTab] = useState<SubmissionStatus>("pending");
  const [typeFilter, setTypeFilter] = useState<"all" | SubmissionType>("all");
  const [actionFeedback, setActionFeedback] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [reviewerNotes, setReviewerNotes] = useState<Record<string, string>>(
    {}
  );

  const loadSubmissions = useCallback(async () => {
    setLoadingQueue(true);
    try {
      const res = await fetch("/api/submissions", { cache: "no-store" });
      if (res.status === 401) {
        setAuthenticated(false);
        return;
      }
      if (!res.ok) return;
      const data = (await res.json()) as {
        submissions?: CommunitySubmission[];
      };
      if (Array.isArray(data.submissions)) {
        setSubmissions(data.submissions);
      }
    } finally {
      setLoadingQueue(false);
    }
  }, []);

  const checkSession = useCallback(async () => {
    try {
      const res = await fetch("/api/admin/me", { cache: "no-store" });
      const data = (await res.json()) as {
        authenticated?: boolean;
        email?: string;
        configured?: boolean;
        storageMode?: string;
      };
      setAuthenticated(Boolean(data.authenticated));
      setAdminEmail(data.email);
      setAuthConfigured(data.configured !== false);
      setStorageMode(data.storageMode);
      if (data.authenticated) {
        await loadSubmissions();
      }
    } finally {
      setAuthChecked(true);
    }
  }, [loadSubmissions]);

  useEffect(() => {
    checkSession();
  }, [checkSession]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError(null);
    setLoggingIn(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: emailInput, password: passwordInput }),
      });
      const data = (await res.json()) as {
        authenticated?: boolean;
        email?: string;
        error?: string;
      };
      if (!res.ok || !data.authenticated) {
        setLoginError(data.error ?? "Authentication failed.");
        return;
      }
      setPasswordInput("");
      await checkSession();
    } catch {
      setLoginError("Unable to reach authentication server.");
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    setAuthenticated(false);
    setAdminEmail(undefined);
    setSubmissions([]);
  };

  const handleModeration = async (
    id: string,
    newStatus: SubmissionStatus
  ) => {
    setBusyId(id);
    setActionFeedback(null);
    try {
      const res = await fetch(`/api/submissions/${encodeURIComponent(id)}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          status: newStatus,
          reviewerNote: reviewerNotes[id] ?? undefined,
        }),
      });
      if (!res.ok) return;
      const data = (await res.json()) as { submission: CommunitySubmission };
      setSubmissions((prev) =>
        prev.map((item) => (item.id === id ? data.submission : item))
      );
      setActionFeedback(
        newStatus === "approved"
          ? "Submission approved and published live with a Community Verified badge."
          : "Submission moved to Denied."
      );
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (id: string) => {
    setBusyId(id);
    setActionFeedback(null);
    try {
      const res = await fetch(`/api/submissions/${encodeURIComponent(id)}`, {
        method: "DELETE",
      });
      if (!res.ok) return;
      setSubmissions((prev) => prev.filter((item) => item.id !== id));
      setActionFeedback("Submission permanently deleted.");
    } finally {
      setBusyId(null);
    }
  };

  const counts = useMemo(() => {
    return {
      pending: submissions.filter((s) => s.status === "pending").length,
      approved: submissions.filter((s) => s.status === "approved").length,
      denied: submissions.filter((s) => s.status === "denied").length,
    };
  }, [submissions]);

  const filtered = useMemo(() => {
    return submissions.filter((s) => {
      if (s.status !== statusTab) return false;
      if (typeFilter !== "all" && s.type !== typeFilter) return false;
      return true;
    });
  }, [submissions, statusTab, typeFilter]);

  if (!authChecked) {
    return (
      <div className="mx-auto max-w-xl px-4 py-24 text-center text-sm text-muted">
        Verifying curator session...
      </div>
    );
  }

  if (!authenticated) {
    return (
      <section className="mx-auto max-w-md px-4 py-20 sm:px-6">
        <div className="archival-card overflow-hidden rounded-2xl">
          <div className="bg-indigo-ink px-6 py-6 text-alabaster">
            <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest text-brass-bright uppercase">
              <Lock className="h-3.5 w-3.5" />
              <span>Restricted Access</span>
            </div>
            <h1 className="mt-2 font-serif text-3xl font-bold">
              Curator Admin Portal
            </h1>
            <p className="mt-1 text-xs text-alabaster/75">
              Sign in to review pending community archive submissions and
              notable figure nominations.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4 p-6">
            {!authConfigured && (
              <div className="rounded-xl border border-brass/50 bg-sand/70 p-3.5 text-xs leading-relaxed text-indigo-ink">
                <strong>Environment setup required:</strong> Add{" "}
                <code>ADMIN_EMAIL</code>, <code>ADMIN_PASSWORD</code>, and{" "}
                <code>ADMIN_SESSION_SECRET</code> to <code>.env.local</code>{" "}
                (see <code>.env.example</code>) and restart the server.
              </div>
            )}

            {loginError && (
              <div className="rounded-xl border border-terracotta/40 bg-terracotta/10 px-4 py-2.5 text-xs font-semibold text-terracotta">
                {loginError}
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-indigo-ink">
                Curator Email
              </label>
              <input
                required
                type="email"
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                placeholder="curator@example.com"
                autoComplete="username"
                className="mt-1 w-full rounded-xl border border-archival-border-strong bg-parchment px-3.5 py-2.5 text-sm text-charcoal focus:border-brass focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-indigo-ink">
                Password
              </label>
              <input
                required
                type="password"
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                placeholder="••••••••••••"
                autoComplete="current-password"
                className="mt-1 w-full rounded-xl border border-archival-border-strong bg-parchment px-3.5 py-2.5 text-sm text-charcoal focus:border-brass focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={loggingIn}
              className="w-full rounded-full bg-indigo-ink px-5 py-2.5 text-sm font-semibold text-alabaster transition hover:bg-brass disabled:opacity-60"
            >
              {loggingIn ? "Signing in..." : "Sign In to Moderation Queue"}
            </button>
          </form>
        </div>
      </section>
    );
  }

  return (
    <div className="pb-20">
      {/* Header */}
      <section className="haveli-lattice border-b border-archival-border bg-sand/50 py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest text-brass uppercase">
                <ShieldCheck className="h-4 w-4" />
                <span>Curator Moderation Queue</span>
              </div>
              <h1 className="mt-1 font-serif text-3xl font-bold text-indigo-ink sm:text-4xl">
                Admin Portal &amp; Submission Review
              </h1>
              <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-muted">
                <span>Signed in as {adminEmail}</span>
                <span>·</span>
                <span className="inline-flex items-center gap-1 rounded-full bg-alabaster px-2.5 py-0.5 font-medium text-indigo-ink">
                  <Database className="h-3 w-3 text-brass" />
                  Storage:{" "}
                  {storageMode === "supabase"
                    ? "Supabase"
                    : "Local JSON (.data/submissions.json)"}
                </span>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={loadSubmissions}
                disabled={loadingQueue}
                className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-archival-border-strong bg-alabaster px-4 py-2 text-xs font-semibold text-indigo-ink transition hover:border-brass"
              >
                <RefreshCw
                  className={`h-3.5 w-3.5 ${loadingQueue ? "animate-spin" : ""}`}
                />
                <span>Refresh</span>
              </button>
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-indigo-ink px-4 py-2 text-xs font-semibold text-alabaster transition hover:bg-terracotta"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span>Sign Out</span>
              </button>
            </div>
          </div>

          {/* Summary Stats Bar */}
          <div className="mt-8 grid grid-cols-3 gap-4">
            <div className="archival-card rounded-2xl p-4 sm:p-5">
              <div className="flex items-center gap-2 text-xs font-semibold text-brass uppercase">
                <Clock className="h-4 w-4" />
                <span>Pending Review</span>
              </div>
              <p className="mt-2 font-serif text-3xl font-bold text-indigo-ink">
                {counts.pending}
              </p>
            </div>
            <div className="archival-card rounded-2xl p-4 sm:p-5">
              <div className="flex items-center gap-2 text-xs font-semibold text-emerald-700 uppercase">
                <CheckCircle2 className="h-4 w-4" />
                <span>Approved</span>
              </div>
              <p className="mt-2 font-serif text-3xl font-bold text-indigo-ink">
                {counts.approved}
              </p>
            </div>
            <div className="archival-card rounded-2xl p-4 sm:p-5">
              <div className="flex items-center gap-2 text-xs font-semibold text-terracotta uppercase">
                <XCircle className="h-4 w-4" />
                <span>Denied</span>
              </div>
              <p className="mt-2 font-serif text-3xl font-bold text-indigo-ink">
                {counts.denied}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Filters & Review Queue */}
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {actionFeedback && (
          <div className="mb-6 flex items-center justify-between rounded-xl border border-brass/40 bg-alabaster px-4 py-3 text-xs font-semibold text-indigo-ink shadow-xs">
            <span>{actionFeedback}</span>
            <button
              type="button"
              onClick={() => setActionFeedback(null)}
              className="text-muted hover:text-indigo-ink"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Filter Tabs */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex flex-wrap gap-2">
            {(["pending", "approved", "denied"] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setStatusTab(tab)}
                className={`rounded-full px-4 py-2 text-xs font-semibold capitalize transition ${
                  statusTab === tab
                    ? "bg-indigo-ink text-alabaster"
                    : "border border-archival-border-strong bg-alabaster text-charcoal hover:border-brass"
                }`}
              >
                {tab} ({counts[tab]})
              </button>
            ))}
          </div>

          <div className="flex flex-wrap gap-2">
            {(
              [
                { id: "all", label: "All Submissions" },
                { id: "archive", label: "Archive Artifacts" },
                { id: "notable", label: "Notable Figures" },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setTypeFilter(opt.id)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                  typeFilter === opt.id
                    ? "bg-brass text-alabaster"
                    : "border border-archival-border-strong bg-alabaster text-charcoal hover:border-brass"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Review Cards */}
        <div className="mt-8 space-y-6">
          {filtered.length === 0 ? (
            <div className="archival-card rounded-2xl p-12 text-center text-sm text-muted">
              No {statusTab} submissions in this category.
            </div>
          ) : (
            filtered.map((sub) => {
              const isArchive = sub.type === "archive";
              const arch = isArchive
                ? (sub.payload as ArchiveSubmissionPayload)
                : null;
              const notab = !isArchive
                ? (sub.payload as NotableSubmissionPayload)
                : null;

              return (
                <article
                  key={sub.id}
                  className="archival-card overflow-hidden rounded-2xl p-6"
                >
                  <div className="grid gap-6 lg:grid-cols-12">
                    {/* Optional Uploaded Image Preview */}
                    {arch?.imageDataUrl && (
                      <div className="overflow-hidden rounded-xl border border-archival-border bg-parchment lg:col-span-4">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={arch.imageDataUrl}
                          alt={arch.title}
                          className="h-56 w-full object-cover"
                        />
                      </div>
                    )}

                    {/* Submission Details */}
                    <div
                      className={
                        arch?.imageDataUrl ? "lg:col-span-8" : "lg:col-span-12"
                      }
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="inline-flex items-center gap-1 rounded-full bg-indigo-ink px-3 py-0.5 text-[11px] font-semibold text-alabaster">
                            {isArchive ? (
                              <Archive className="h-3 w-3" />
                            ) : (
                              <Users className="h-3 w-3" />
                            )}
                            <span>
                              {isArchive
                                ? `Archive · ${arch?.category}`
                                : `Notable Figure · ${notab?.field}`}
                            </span>
                          </span>
                          <span className="rounded-full bg-sand px-2.5 py-0.5 font-mono text-[10px] text-muted">
                            {sub.id}
                          </span>
                        </div>
                        <span className="text-xs text-muted">
                          Submitted{" "}
                          {new Date(sub.submittedAt).toLocaleString()}
                        </span>
                      </div>

                      <h2 className="mt-3 font-serif text-2xl font-bold text-indigo-ink">
                        {isArchive ? arch?.title : notab?.name}
                      </h2>

                      <div className="mt-2 flex flex-wrap gap-3 text-xs text-muted">
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="h-3.5 w-3.5 text-terracotta" />
                          {isArchive
                            ? `${arch?.provenanceVillage} · ${arch?.currentRegion}`
                            : `${notab?.ancestralOrigin} · ${notab?.regions.join(", ")}`}
                        </span>
                        <span>·</span>
                        <span>
                          Branch: {isArchive ? arch?.branch : notab?.branch}
                        </span>
                        {isArchive && arch?.dateDisplay && (
                          <>
                            <span>·</span>
                            <span>Era: {arch.dateDisplay}</span>
                          </>
                        )}
                      </div>

                      <p className="mt-4 rounded-xl border border-archival-border bg-parchment p-4 text-sm leading-relaxed text-charcoal">
                        {isArchive ? arch?.description : notab?.biography}
                      </p>

                      {!isArchive && notab?.sourceCitation && (
                        <p className="mt-2 text-xs text-muted">
                          <strong className="text-indigo-ink">
                            Source Citation:
                          </strong>{" "}
                          {notab.sourceCitation}
                        </p>
                      )}

                      <div className="mt-4 flex flex-col gap-3 border-t border-archival-border pt-4 sm:flex-row sm:items-center sm:justify-between">
                        <input
                          type="text"
                          value={
                            reviewerNotes[sub.id] ?? sub.reviewerNote ?? ""
                          }
                          onChange={(e) =>
                            setReviewerNotes((prev) => ({
                              ...prev,
                              [sub.id]: e.target.value,
                            }))
                          }
                          placeholder="Optional curator note..."
                          className="w-full rounded-full border border-archival-border-strong bg-parchment px-3.5 py-1.5 text-xs text-charcoal focus:border-brass focus:outline-none sm:max-w-xs"
                        />

                        <div className="flex flex-wrap items-center gap-2">
                          {sub.status !== "approved" && (
                            <button
                              type="button"
                              disabled={busyId === sub.id}
                              onClick={() =>
                                handleModeration(sub.id, "approved")
                              }
                              className="inline-flex items-center gap-1.5 rounded-full bg-emerald-700 px-4 py-2 text-xs font-semibold text-white transition hover:bg-emerald-800 disabled:opacity-60"
                            >
                              <Check className="h-3.5 w-3.5" />
                              <span>Approve</span>
                            </button>
                          )}

                          {sub.status !== "denied" && (
                            <button
                              type="button"
                              disabled={busyId === sub.id}
                              onClick={() => handleModeration(sub.id, "denied")}
                              className="inline-flex items-center gap-1.5 rounded-full bg-terracotta px-4 py-2 text-xs font-semibold text-alabaster transition hover:opacity-90 disabled:opacity-60"
                            >
                              <XCircle className="h-3.5 w-3.5" />
                              <span>Deny</span>
                            </button>
                          )}

                          <button
                            type="button"
                            disabled={busyId === sub.id}
                            onClick={() => handleDelete(sub.id)}
                            className="inline-flex items-center gap-1.5 rounded-full border border-archival-border-strong bg-alabaster px-3.5 py-2 text-xs font-semibold text-muted transition hover:border-terracotta hover:text-terracotta disabled:opacity-60"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                            <span>Delete</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })
          )}
        </div>
      </section>
    </div>
  );
}
