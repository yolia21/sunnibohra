import crypto from "crypto";
import { cookies } from "next/headers";

export const ADMIN_SESSION_COOKIE = "sbh_admin_session";
const SESSION_TTL_SECONDS = 60 * 60 * 24; // 24 hours

interface SessionPayload {
  email: string;
  exp: number;
}

function getAuthEnv() {
  const email = process.env.ADMIN_EMAIL?.trim();
  const password = process.env.ADMIN_PASSWORD;
  const secret = process.env.ADMIN_SESSION_SECRET;
  return { email, password, secret };
}

export function isAdminAuthConfigured(): boolean {
  const { email, password, secret } = getAuthEnv();
  return Boolean(email && password && secret);
}

function safeEqual(a: string, b: string): boolean {
  const bufA = Buffer.from(a, "utf8");
  const bufB = Buffer.from(b, "utf8");
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

export function verifyAdminCredentials(
  inputEmail: string,
  inputPassword: string
): { valid: boolean; configured: boolean } {
  const { email, password, secret } = getAuthEnv();
  if (!email || !password || !secret) {
    return { valid: false, configured: false };
  }
  const emailMatch = safeEqual(inputEmail.trim().toLowerCase(), email.toLowerCase());
  const passwordMatch = safeEqual(inputPassword, password);
  return { valid: emailMatch && passwordMatch, configured: true };
}

function signPayload(encodedPayload: string, secret: string): string {
  return crypto
    .createHmac("sha256", secret)
    .update(encodedPayload)
    .digest("hex");
}

export function createAdminSessionToken(email: string): string {
  const { secret } = getAuthEnv();
  if (!secret) {
    throw new Error("ADMIN_SESSION_SECRET is not configured.");
  }
  const payload: SessionPayload = {
    email,
    exp: Date.now() + SESSION_TTL_SECONDS * 1000,
  };
  const encoded = Buffer.from(JSON.stringify(payload), "utf8").toString(
    "base64url"
  );
  const sig = signPayload(encoded, secret);
  return `${encoded}.${sig}`;
}

export function verifyAdminSessionToken(
  token: string | undefined
): { authenticated: boolean; email?: string } {
  if (!token) return { authenticated: false };
  const { secret } = getAuthEnv();
  if (!secret) return { authenticated: false };

  const parts = token.split(".");
  if (parts.length !== 2) return { authenticated: false };

  const [encoded, sig] = parts;
  const expectedSig = signPayload(encoded, secret);
  if (!safeEqual(sig, expectedSig)) return { authenticated: false };

  try {
    const parsed = JSON.parse(
      Buffer.from(encoded, "base64url").toString("utf8")
    ) as SessionPayload;
    if (!parsed.email || typeof parsed.exp !== "number") {
      return { authenticated: false };
    }
    if (Date.now() > parsed.exp) {
      return { authenticated: false };
    }
    return { authenticated: true, email: parsed.email };
  } catch {
    return { authenticated: false };
  }
}

export async function getAdminSession(): Promise<{
  authenticated: boolean;
  email?: string;
}> {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_SESSION_COOKIE)?.value;
  return verifyAdminSessionToken(token);
}

export function getAdminCookieOptions() {
  return {
    name: ADMIN_SESSION_COOKIE,
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_TTL_SECONDS,
  };
}
