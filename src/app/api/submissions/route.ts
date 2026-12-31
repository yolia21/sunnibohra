import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { getAdminSession } from "@/lib/adminAuth";
import {
  ArchiveSubmissionPayload,
  CommunitySubmission,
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
const ADMIN_PORTAL_URL = "https://sunnibohra.vercel.app/admin";

function sanitizeErrorDetails(err: unknown): string {
  const raw = err instanceof Error ? err.message : String(err);
  // Never leak keys or JWTs in API responses
  return raw
    .replace(/sb_secret_[A-Za-z0-9_-]+/g, "[redacted]")
    .replace(/re_[A-Za-z0-9_-]+/g, "[redacted]")
    .replace(/eyJ[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+/g, "[redacted]")
    .slice(0, 300);
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

async function notifyCuratorByEmail(submission: CommunitySubmission) {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const adminEmail = process.env.ADMIN_EMAIL?.trim();
  if (!apiKey || !adminEmail) return;

  try {
    const resend = new Resend(apiKey);
    const fromAddress =
      process.env.RESEND_FROM_EMAIL?.trim() ||
      "Sunni Bohra Heritage Portal <onboarding@resend.dev>";

    const isArchive = submission.type === "archive";
    const typeLabel = isArchive ? "Archive Artifact" : "Notable Figure";

    let titleOrName = "";
    let branchVillage = "";
    let submitter = "";
    let note = "";

    if (isArchive) {
      const p = submission.payload as ArchiveSubmissionPayload;
      titleOrName = p.title;
      branchVillage = `${p.branch} · ${p.provenanceVillage} (${p.currentRegion})`;
      submitter = p.submittedBy || "Community Contributor";
      note = p.description;
    } else {
      const p = submission.payload as NotableSubmissionPayload;
      titleOrName = p.name;
      branchVillage = `${p.branch} · ${p.ancestralOrigin}`;
      submitter = p.submittedBy || "Community Historian";
      note = p.biography || p.sourceCitation;
    }

    await resend.emails.send({
      from: fromAddress,
      to: [adminEmail],
      subject: `[Sunni Bohra Portal] New ${typeLabel} Pending Review: ${titleOrName}`,
      html: `
        <div style="font-family: Georgia, serif; background:#F7F3EB; padding:24px; color:#231F20;">
          <div style="max-width:600px; margin:0 auto; background:#FDFBF7; border:1px solid #DDD3C0; border-radius:12px; overflow:hidden;">
            <div style="background:#1B2A4A; color:#FDFBF7; padding:20px 24px;">
              <p style="margin:0; font-size:11px; letter-spacing:1.5px; text-transform:uppercase; color:#C59B27;">
                Moderation Queue Notification
              </p>
              <h1 style="margin:6px 0 0; font-size:22px; font-weight:700;">
                New ${escapeHtml(typeLabel)} Submitted
              </h1>
            </div>
            <div style="padding:24px; font-family: system-ui, -apple-system, sans-serif; font-size:14px; line-height:1.6;">
              <p style="margin:0 0 12px;"><strong>Type:</strong> ${escapeHtml(typeLabel)}</p>
              <p style="margin:0 0 12px;"><strong>Title / Name:</strong> ${escapeHtml(titleOrName)}</p>
              <p style="margin:0 0 12px;"><strong>Branch / Village:</strong> ${escapeHtml(branchVillage)}</p>
              <p style="margin:0 0 12px;"><strong>Submitted By:</strong> ${escapeHtml(submitter)}</p>
              <div style="background:#F7F3EB; border-left:3px solid #B8860B; padding:12px 16px; margin:16px 0; border-radius:6px;">
                <p style="margin:0; white-space:pre-wrap;">${escapeHtml(note)}</p>
              </div>
              <p style="margin:24px 0 0;">
                <a href="${ADMIN_PORTAL_URL}" style="display:inline-block; background:#1B2A4A; color:#FDFBF7; text-decoration:none; padding:10px 20px; border-radius:999px; font-weight:600; font-size:13px;">
                  Review in Admin Portal →
                </a>
              </p>
            </div>
          </div>
        </div>
      `,
      text: [
        `New ${typeLabel} Pending Review`,
        `Title / Name: ${titleOrName}`,
        `Branch / Village: ${branchVillage}`,
        `Submitted By: ${submitter}`,
        "",
        `Notes / Description:`,
        note,
        "",
        `Review and approve or deny in the Admin Portal: ${ADMIN_PORTAL_URL}`,
      ].join("\n"),
    });
  } catch (emailErr) {
    console.error("Resend curator notification error (non-fatal):", emailErr);
  }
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
      await notifyCuratorByEmail(created);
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
    await notifyCuratorByEmail(created);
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
