import fs from "fs/promises";
import path from "path";
import crypto from "crypto";
import { createClient, SupabaseClient } from "@supabase/supabase-js";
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
const TABLE_NAME = "community_submissions";

function getSupabaseClient(): SupabaseClient | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
  if (!url || !key) return null;

  // @supabase/supabase-js handles both legacy JWT (eyJ...) and new sb_secret_... keys automatically
  return createClient(url, key, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
}

export function getStorageMode(): "supabase" | "local-json" {
  return getSupabaseClient() ? "supabase" : "local-json";
}

function formatSupabaseError(
  operation: string,
  err: { message?: string; code?: string; hint?: string; details?: string }
): Error {
  const parts = [
    `Supabase ${operation} error`,
    err.code ? `[${err.code}]` : null,
    err.message || "Unknown database error",
    err.hint ? `Hint: ${err.hint}` : null,
  ].filter(Boolean);
  return new Error(parts.join(" — "));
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
  const supabase = getSupabaseClient();
  if (supabase) {
    let query = supabase
      .from(TABLE_NAME)
      .select("*")
      .order("submitted_at", { ascending: false });

    if (filter?.status) query = query.eq("status", filter.status);
    if (filter?.type) query = query.eq("type", filter.type);

    const { data, error } = await query;
    if (error) {
      throw formatSupabaseError("select", error);
    }
    return ((data ?? []) as SupabaseRow[]).map(rowToSubmission);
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

  const supabase = getSupabaseClient();
  if (supabase) {
    const { data, error } = await supabase
      .from(TABLE_NAME)
      .insert({
        id: record.id,
        type: record.type,
        status: record.status,
        submitted_at: record.submittedAt,
        payload: record.payload,
      })
      .select("*")
      .single();

    if (error) {
      throw formatSupabaseError("insert", error);
    }
    return data ? rowToSubmission(data as SupabaseRow) : record;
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
  const supabase = getSupabaseClient();

  if (supabase) {
    const { data: existingData, error: fetchError } = await supabase
      .from(TABLE_NAME)
      .select("*")
      .eq("id", id)
      .maybeSingle();

    if (fetchError) {
      throw formatSupabaseError("fetch", fetchError);
    }
    if (!existingData) return null;

    const existing = rowToSubmission(existingData as SupabaseRow);
    const mergedPayload = patch.payload
      ? { ...existing.payload, ...patch.payload }
      : existing.payload;

    const { data, error } = await supabase
      .from(TABLE_NAME)
      .update({
        status: patch.status ?? existing.status,
        reviewed_at: reviewedAt,
        reviewer_note:
          patch.reviewerNote !== undefined
            ? patch.reviewerNote
            : existing.reviewerNote ?? null,
        payload: mergedPayload,
      })
      .eq("id", id)
      .select("*")
      .single();

    if (error) {
      throw formatSupabaseError("update", error);
    }
    return data ? rowToSubmission(data as SupabaseRow) : null;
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
  const supabase = getSupabaseClient();
  if (supabase) {
    const { error } = await supabase.from(TABLE_NAME).delete().eq("id", id);
    if (error) {
      throw formatSupabaseError("delete", error);
    }
    return true;
  }

  const all = await readLocalStore();
  const next = all.filter((item) => item.id !== id);
  if (next.length === all.length) return false;
  await writeLocalStore(next);
  return true;
}
