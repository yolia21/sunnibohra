import fs from "fs/promises";
import path from "path";
import crypto from "crypto";
import type { ArtifactCategory } from "@/data/artifacts";
import type { NotableField, StandardRegion } from "@/data/notableFigures";

export type SubmissionType = "archive" | "notable";
export type SubmissionStatus = "pending" | "approved" | "denied";

export interface ArchiveSubmissionPayload {
  title: string;
  category: ArtifactCategory;
  dateDisplay: string;
  provenanceVillage: string;
  currentRegion: string;
  branch: string;
  submittedBy: string;
  description: string;
  imageDataUrl?: string;
  fileName?: string;
}

export interface NotableSubmissionPayload {
  name: string;
  lifespan: string;
  field: NotableField;
  regions: StandardRegion[];
  ancestralOrigin: string;
  branch: string;
  roleTitle: string;
  biography: string;
  sourceCitation: string;
  submittedBy?: string;
}

export interface CommunitySubmission {
  id: string;
  type: SubmissionType;
  status: SubmissionStatus;
  submittedAt: string;
  reviewedAt?: string;
  reviewerNote?: string;
  payload: ArchiveSubmissionPayload | NotableSubmissionPayload;
}

interface SupabaseRow {
  id: string;
  type: SubmissionType;
  status: SubmissionStatus;
  submitted_at: string;
  reviewed_at: string | null;
  reviewer_note: string | null;
  payload: ArchiveSubmissionPayload | NotableSubmissionPayload;
}

const LOCAL_DATA_DIR = path.join(process.cwd(), ".data");
const LOCAL_DATA_FILE = path.join(LOCAL_DATA_DIR, "submissions.json");

function getSupabaseConfig() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim().replace(/\/$/, "");
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
  if (url && key) return { url, key };
  return null;
}

export function getStorageMode(): "supabase" | "local-json" {
  return getSupabaseConfig() ? "supabase" : "local-json";
}

function rowToSubmission(row: SupabaseRow): CommunitySubmission {
  return {
    id: row.id,
    type: row.type,
    status: row.status,
    submittedAt: row.submitted_at,
    reviewedAt: row.reviewed_at ?? undefined,
    reviewerNote: row.reviewer_note ?? undefined,
    payload: row.payload,
  };
}

async function readLocalStore(): Promise<CommunitySubmission[]> {
  try {
    const raw = await fs.readFile(LOCAL_DATA_FILE, "utf8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as CommunitySubmission[]) : [];
  } catch {
    return [];
  }
}

async function writeLocalStore(items: CommunitySubmission[]): Promise<void> {
  await fs.mkdir(LOCAL_DATA_DIR, { recursive: true });
  await fs.writeFile(LOCAL_DATA_FILE, JSON.stringify(items, null, 2), "utf8");
}

export async function listSubmissions(filter?: {
  status?: SubmissionStatus;
  type?: SubmissionType;
}): Promise<CommunitySubmission[]> {
  const sb = getSupabaseConfig();
  if (sb) {
    const params = new URLSearchParams();
    params.set("select", "*");
    params.set("order", "submitted_at.desc");
    if (filter?.status) params.set("status", `eq.${filter.status}`);
    if (filter?.type) params.set("type", `eq.${filter.type}`);

    const res = await fetch(
      `${sb.url}/rest/v1/community_submissions?${params.toString()}`,
      {
        headers: {
          apikey: sb.key,
          Authorization: `Bearer ${sb.key}`,
        },
        cache: "no-store",
      }
    );
    if (!res.ok) {
      throw new Error(`Supabase list failed: ${res.status}`);
    }
    const rows = (await res.json()) as SupabaseRow[];
    return rows.map(rowToSubmission);
  }

  const all = await readLocalStore();
  return all
    .filter((item) => {
      if (filter?.status && item.status !== filter.status) return false;
      if (filter?.type && item.type !== filter.type) return false;
      return true;
    })
    .sort((a, b) => b.submittedAt.localeCompare(a.submittedAt));
}

export async function createSubmission(input: {
  type: SubmissionType;
  payload: ArchiveSubmissionPayload | NotableSubmissionPayload;
}): Promise<CommunitySubmission> {
  const record: CommunitySubmission = {
    id: `sub_${Date.now()}_${crypto.randomBytes(3).toString("hex")}`,
    type: input.type,
    status: "pending",
    submittedAt: new Date().toISOString(),
    payload: input.payload,
  };

  const sb = getSupabaseConfig();
  if (sb) {
    const res = await fetch(`${sb.url}/rest/v1/community_submissions`, {
      method: "POST",
      headers: {
        apikey: sb.key,
        Authorization: `Bearer ${sb.key}`,
        "Content-Type": "application/json",
        Prefer: "return=representation",
      },
      body: JSON.stringify({
        id: record.id,
        type: record.type,
        status: record.status,
        submitted_at: record.submittedAt,
        payload: record.payload,
      }),
    });
    if (!res.ok) {
      throw new Error(`Supabase insert failed: ${res.status}`);
    }
    const rows = (await res.json()) as SupabaseRow[];
    return rows[0] ? rowToSubmission(rows[0]) : record;
  }

  const all = await readLocalStore();
  all.unshift(record);
  await writeLocalStore(all);
  return record;
}

export async function updateSubmission(
  id: string,
  patch: {
    status?: SubmissionStatus;
    reviewerNote?: string;
    payload?: Partial<ArchiveSubmissionPayload | NotableSubmissionPayload>;
  }
): Promise<CommunitySubmission | null> {
  const reviewedAt = new Date().toISOString();
  const sb = getSupabaseConfig();

  if (sb) {
    // Fetch existing row first if payload merge is requested
    const existingList = await listSubmissions();
    const existing = existingList.find((item) => item.id === id);
    if (!existing) return null;

    const mergedPayload = patch.payload
      ? { ...existing.payload, ...patch.payload }
      : existing.payload;

    const res = await fetch(
      `${sb.url}/rest/v1/community_submissions?id=eq.${encodeURIComponent(id)}`,
      {
        method: "PATCH",
        headers: {
          apikey: sb.key,
          Authorization: `Bearer ${sb.key}`,
          "Content-Type": "application/json",
          Prefer: "return=representation",
        },
        body: JSON.stringify({
          status: patch.status ?? existing.status,
          reviewed_at: reviewedAt,
          reviewer_note:
            patch.reviewerNote !== undefined
              ? patch.reviewerNote
              : existing.reviewerNote ?? null,
          payload: mergedPayload,
        }),
      }
    );
    if (!res.ok) {
      throw new Error(`Supabase update failed: ${res.status}`);
    }
    const rows = (await res.json()) as SupabaseRow[];
    return rows[0] ? rowToSubmission(rows[0]) : null;
  }

  const all = await readLocalStore();
  const idx = all.findIndex((item) => item.id === id);
  if (idx === -1) return null;

  const existing = all[idx];
  const updated: CommunitySubmission = {
    ...existing,
    status: patch.status ?? existing.status,
    reviewedAt,
    reviewerNote:
      patch.reviewerNote !== undefined
        ? patch.reviewerNote
        : existing.reviewerNote,
    payload: patch.payload
      ? ({ ...existing.payload, ...patch.payload } as
          | ArchiveSubmissionPayload
          | NotableSubmissionPayload)
      : existing.payload,
  };
  all[idx] = updated;
  await writeLocalStore(all);
  return updated;
}

export async function deleteSubmission(id: string): Promise<boolean> {
  const sb = getSupabaseConfig();
  if (sb) {
    const res = await fetch(
      `${sb.url}/rest/v1/community_submissions?id=eq.${encodeURIComponent(id)}`,
      {
        method: "DELETE",
        headers: {
          apikey: sb.key,
          Authorization: `Bearer ${sb.key}`,
        },
      }
    );
    return res.ok;
  }

  const all = await readLocalStore();
  const next = all.filter((item) => item.id !== id);
  if (next.length === all.length) return false;
  await writeLocalStore(next);
  return true;
}
