// Lightweight signed-cookie session for the admin dashboard.
// Uses Web Crypto (HMAC-SHA256) so it runs in both Edge middleware and
// Node.js route handlers. No external dependencies.

export const ADMIN_COOKIE = "kz_admin_session";
const SESSION_TTL_MS = 1000 * 60 * 60 * 12; // 12 hours

function getSecret(): string {
  const secret = process.env.ADMIN_SESSION_SECRET;
  if (!secret || secret.length < 16) {
    // Fallback keeps dev working, but warns. Set a real secret in .env.
    return "insecure-dev-secret-please-change-in-env-file";
  }
  return secret;
}

function base64url(bytes: Uint8Array): string {
  let bin = "";
  for (const b of bytes) bin += String.fromCharCode(b);
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function fromBase64url(str: string): Uint8Array {
  const pad = str.length % 4 === 0 ? "" : "=".repeat(4 - (str.length % 4));
  const bin = atob(str.replace(/-/g, "+").replace(/_/g, "/") + pad);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return bytes;
}

async function hmac(data: string): Promise<string> {
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(getSecret()),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const sig = await crypto.subtle.sign(
    "HMAC",
    key,
    new TextEncoder().encode(data),
  );
  return base64url(new Uint8Array(sig));
}

/** Create a signed session token valid for SESSION_TTL_MS. */
export async function createSessionToken(): Promise<string> {
  const payload = base64url(
    new TextEncoder().encode(
      JSON.stringify({ role: "admin", exp: Date.now() + SESSION_TTL_MS }),
    ),
  );
  const sig = await hmac(payload);
  return `${payload}.${sig}`;
}

/** Verify a session token's signature and expiry. Timing-safe comparison. */
export async function verifySessionToken(
  token: string | undefined | null,
): Promise<boolean> {
  if (!token || !token.includes(".")) return false;
  const [payload, sig] = token.split(".");
  if (!payload || !sig) return false;

  const expected = await hmac(payload);
  if (!timingSafeEqual(sig, expected)) return false;

  try {
    const data = JSON.parse(
      new TextDecoder().decode(fromBase64url(payload)),
    ) as { role?: string; exp?: number };
    if (data.role !== "admin") return false;
    if (!data.exp || Date.now() > data.exp) return false;
    return true;
  } catch {
    return false;
  }
}

function timingSafeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let result = 0;
  for (let i = 0; i < a.length; i++) result |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return result === 0;
}

export const sessionCookieOptions = {
  httpOnly: true,
  sameSite: "lax" as const,
  secure: process.env.NODE_ENV === "production",
  path: "/",
  maxAge: SESSION_TTL_MS / 1000,
};
