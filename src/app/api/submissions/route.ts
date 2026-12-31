import { NextRequest, NextResponse } from "next/server";
import { getAdminSession } from "@/lib/adminAuth";
import {
  ArchiveSubmissionPayload,
  createSubmission,
  getStorageMode,
  listSubmissions,
  NotableSubmissionPayload,
  SubmissionStatus,
  SubmissionType,
} from "@/lib/submissionsStore";

const VALID_STATUSES: SubmissionStatus[] = ["pending", "approved", "denied"];
const VALID_TYPES: SubmissionType[] = ["archive", "notable"];
// ~3.5 MB binary image encoded in base64 is ~4.7M chars
const MAX_IMAGE_DATA_URL_CHARS = 4_800_000;

function sanitizeErrorDetails(err: unknown): string {
  const raw = err instanceof Error ? err.message : String(err);
  // Never leak keys or JWTs in API responses
  return raw
    .replace(/sb_secret_[A-Za-z0-9_-]+/g, "[redacted]")
    .replace(/eyJ[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+/g, "[redacted]")
    .slice(0, 300);
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const statusParam = searchParams.get("status");
    const typeParam = searchParams.get("type");

    const typeFilter =
      typeParam && VALID_TYPES.includes(typeParam as SubmissionType)
        ? (typeParam as SubmissionType)
        : undefined;

    // Public access is strictly limited to ?status=approved
    if (statusParam === "approved") {
      const items = await listSubmissions({
        status: "approved",
        type: typeFilter,
      });
      return NextResponse.json({ submissions: items });
    }

    // Pending, denied, or full queue listing requires valid Admin session
    const session = await getAdminSession();
    if (!session.authenticated) {
      return NextResponse.json(
        { error: "Unauthorized. Curator login required." },
        { status: 401 }
      );
    }

    const statusFilter =
      statusParam && VALID_STATUSES.includes(statusParam as SubmissionStatus)
        ? (statusParam as SubmissionStatus)
        : undefined;

    const items = await listSubmissions({
      status: statusFilter,
      type: typeFilter,
    });
    return NextResponse.json({ submissions: items });
  } catch (err) {
    console.error("GET /api/submissions error:", err);
    return NextResponse.json(
      {
        error: "Failed to load submissions.",
        details: sanitizeErrorDetails(err),
        storageMode: getStorageMode(),
      },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as {
      type?: SubmissionType;
      payload?: Partial<ArchiveSubmissionPayload & NotableSubmissionPayload>;
    };

    if (!body.type || !VALID_TYPES.includes(body.type) || !body.payload) {
      return NextResponse.json(
        { error: "Invalid submission type or payload." },
        { status: 400 }
      );
    }

    if (body.type === "archive") {
      const p = body.payload as Partial<ArchiveSubmissionPayload>;
      if (!p.title?.trim() || !p.description?.trim()) {
        return NextResponse.json(
          { error: "Artifact title and description are required." },
          { status: 400 }
        );
      }
      if (p.imageDataUrl && p.imageDataUrl.length > MAX_IMAGE_DATA_URL_CHARS) {
        return NextResponse.json(
          { error: "Image is too large. Please upload a photo under 3 MB." },
          { status: 413 }
        );
      }

      const cleanPayload: ArchiveSubmissionPayload = {
        title: p.title.trim(),
        category: p.category ?? "Historic Photographs",
        dateDisplay: p.dateDisplay?.trim() || "Mid-20th Century",
        provenanceVillage: p.provenanceVillage?.trim() || "Gujarat Heartland",
        currentRegion: p.currentRegion?.trim() || "Global Diaspora",
        branch: p.branch?.trim() || "Surti Sunni Bohras",
        submittedBy: p.submittedBy?.trim() || "Community Contributor",
        description: p.description.trim(),
        imageDataUrl: p.imageDataUrl,
        fileName: p.fileName,
      };

      const created = await createSubmission({
        type: "archive",
        payload: cleanPayload,
      });
      return NextResponse.json({ submission: created }, { status: 201 });
    }

    // Notable Figure nomination
    const p = body.payload as Partial<NotableSubmissionPayload>;
    if (!p.name?.trim() || !p.sourceCitation?.trim()) {
      return NextResponse.json(
        { error: "Full name and published source citation are required." },
        { status: 400 }
      );
    }

    const cleanPayload: NotableSubmissionPayload = {
      name: p.name.trim(),
      lifespan: p.lifespan?.trim() || "Historical / Modern",
      field: p.field ?? "Scholarship & Education",
      regions:
        Array.isArray(p.regions) && p.regions.length > 0
          ? p.regions
          : ["Gujarat / India"],
      ancestralOrigin: p.ancestralOrigin?.trim() || "Gujarat Heartland",
      branch: p.branch?.trim() || "Sunni Bohra Heritage",
      roleTitle: p.roleTitle?.trim() || "Community & Historical Figure",
      biography: p.biography?.trim() || p.sourceCitation.trim(),
      sourceCitation: p.sourceCitation.trim(),
      submittedBy: p.submittedBy?.trim() || "Community Historian",
    };

    const created = await createSubmission({
      type: "notable",
      payload: cleanPayload,
    });
    return NextResponse.json({ submission: created }, { status: 201 });
  } catch (err) {
    console.error("POST /api/submissions error:", err);
    return NextResponse.json(
      {
        error: "Failed to save submission.",
        details: sanitizeErrorDetails(err),
        storageMode: getStorageMode(),
      },
      { status: 500 }
    );
  }
}
