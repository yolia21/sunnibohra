import { NextResponse } from "next/server";
import { getAdminSession, isAdminAuthConfigured } from "@/lib/adminAuth";
import { getStorageMode } from "@/lib/submissionsStore";

export async function GET() {
  const session = await getAdminSession();
  return NextResponse.json({
    authenticated: session.authenticated,
    email: session.email,
    configured: isAdminAuthConfigured(),
    storageMode: session.authenticated ? getStorageMode() : undefined,
  });
}
