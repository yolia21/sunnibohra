import { NextResponse } from "next/server";
import {
  createAdminSessionToken,
  getAdminCookieOptions,
  verifyAdminCredentials,
} from "@/lib/adminAuth";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      email?: string;
      password?: string;
    };
    const email = body.email?.trim() ?? "";
    const password = body.password ?? "";

    if (!email || !password) {
      return NextResponse.json(
        { error: "Email and password are required." },
        { status: 400 }
      );
    }

    const { valid, configured } = verifyAdminCredentials(email, password);
    if (!configured) {
      return NextResponse.json(
        {
          error:
            "Admin credentials are not configured. Set ADMIN_EMAIL, ADMIN_PASSWORD, and ADMIN_SESSION_SECRET in .env.local.",
        },
        { status: 503 }
      );
    }

    if (!valid) {
      return NextResponse.json(
        { error: "Invalid curator email or password." },
        { status: 401 }
      );
    }

    const token = createAdminSessionToken(email);
    const res = NextResponse.json({ authenticated: true, email });
    res.cookies.set({
      ...getAdminCookieOptions(),
      value: token,
    });
    return res;
  } catch {
    return NextResponse.json(
      { error: "Invalid login request." },
      { status: 400 }
    );
  }
}
