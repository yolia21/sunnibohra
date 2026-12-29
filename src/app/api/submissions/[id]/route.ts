import { NextRequest, NextResponse } from "next/server";
import { getAdminSession } from "@/lib/adminAuth";
import {
  deleteSubmission,
  SubmissionStatus,
  updateSubmission,
} from "@/lib/submissionsStore";

const VALID_STATUSES: SubmissionStatus[] = ["pending", "approved", "denied"];

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session.authenticated) {
    return NextResponse.json(
      { error: "Unauthorized. Curator login required." },
      { status: 401 }
    );
  }

  try {
    const { id } = await context.params;
    const body = (await request.json()) as {
      status?: SubmissionStatus;
      reviewerNote?: string;
      payload?: Record<string, unknown>;
    };

    if (body.status && !VALID_STATUSES.includes(body.status)) {
      return NextResponse.json(
        { error: "Invalid moderation status." },
        { status: 400 }
      );
    }

    const updated = await updateSubmission(id, {
      status: body.status,
      reviewerNote: body.reviewerNote,
      payload: body.payload,
    });

    if (!updated) {
      return NextResponse.json(
        { error: "Submission not found." },
        { status: 404 }
      );
    }

    return NextResponse.json({ submission: updated });
  } catch (err) {
    console.error("PATCH /api/submissions/[id] error:", err);
    return NextResponse.json(
      { error: "Failed to update submission." },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session.authenticated) {
    return NextResponse.json(
      { error: "Unauthorized. Curator login required." },
      { status: 401 }
    );
  }

  try {
    const { id } = await context.params;
    const deleted = await deleteSubmission(id);
    if (!deleted) {
      return NextResponse.json(
        { error: "Submission not found." },
        { status: 404 }
      );
    }
    return NextResponse.json({ deleted: true, id });
  } catch (err) {
    console.error("DELETE /api/submissions/[id] error:", err);
    return NextResponse.json(
      { error: "Failed to delete submission." },
      { status: 500 }
    );
  }
}
