import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export const ACCESS_COOKIE = "tt_access_token";
export const REFRESH_COOKIE = "tt_refresh_token";
export const CSRF_COOKIE = "tt_csrf_token";

export function getBackendUrl(): string {
  return (process.env.BACKEND_URL || "http://localhost:8000").replace(/\/+$/, "");
}

export function applySessionCookies(
  response: NextResponse,
  accessToken: string,
  refreshToken: string,
  csrfToken: string
): void {
  const isProd = process.env.NODE_ENV === "production";
  response.cookies.set(ACCESS_COOKIE, accessToken, {
    httpOnly: true,
    secure: isProd,
    sameSite: "lax",
    path: "/",
    maxAge: 3600,
  });
  if (refreshToken) {
    response.cookies.set(REFRESH_COOKIE, refreshToken, {
      httpOnly: true,
      secure: isProd,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 14,
    });
  }
  if (csrfToken) {
    response.cookies.set(CSRF_COOKIE, csrfToken, {
      httpOnly: false,
      secure: isProd,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 14,
    });
  }
}

export function clearSessionCookies(response: NextResponse): void {
  const isProd = process.env.NODE_ENV === "production";
  for (const name of [ACCESS_COOKIE, REFRESH_COOKIE, CSRF_COOKIE]) {
    response.cookies.set(name, "", {
      httpOnly: name !== CSRF_COOKIE,
      secure: isProd,
      sameSite: "lax",
      path: "/",
      maxAge: 0,
    });
  }
}

export async function readAccessTokenCookie(): Promise<string> {
  const store = await cookies();
  return store.get(ACCESS_COOKIE)?.value || "";
}

export async function readRefreshTokenCookie(): Promise<string> {
  const store = await cookies();
  return store.get(REFRESH_COOKIE)?.value || "";
}

/** FastAPI returns `detail` as a string OR (for 422 validation errors) an array of objects.
 *  Rendering that array in React crashes the page, so every BFF response is normalised to a string. */
export function detailText(data: unknown, fallback: string): string {
  if (!data || typeof data !== "object") return fallback;
  const d = (data as { detail?: unknown }).detail;
  if (typeof d === "string" && d.trim()) return d;
  if (Array.isArray(d) && d.length) {
    return d
      .map((e) => {
        const msg = String((e as { msg?: string })?.msg || "").replace(/^Value error, /, "");
        const loc = (e as { loc?: unknown[] })?.loc;
        const field = Array.isArray(loc) ? String(loc[loc.length - 1] ?? "") : "";
        return field && !["body", "__root__"].includes(field) ? `${field.replace(/_/g, " ")}: ${msg}` : msg;
      })
      .filter(Boolean)
      .map((m) => (/[.!?]$/.test(m) ? m : `${m}.`))
      .join(" ");
  }
  return fallback;
}

export type BackendResult = { ok: boolean; status: number; data: Record<string, unknown> };

/** Calls the FastAPI backend. Never throws: a stopped backend becomes a clear 502 message. */
export async function callBackend(path: string, init: RequestInit = {}, fallbackError = "Request failed."): Promise<BackendResult> {
  let res: Response;
  try {
    res = await fetch(`${getBackendUrl()}${path}`, { cache: "no-store", ...init });
  } catch {
    return {
      ok: false,
      status: 502,
      data: { detail: `Cannot reach the backend at ${getBackendUrl()}. Is it running? (uv run uvicorn main:app --reload --port 8000)` },
    };
  }
  const raw = await res.text();
  let data: Record<string, unknown> = {};
  try {
    const parsed = raw ? JSON.parse(raw) : {};
    data = parsed && typeof parsed === "object" ? parsed : { value: parsed };
  } catch {
    data = { detail: raw.slice(0, 200) || fallbackError };
  }
  if (!res.ok) data = { ...data, detail: detailText(data, fallbackError) };
  return { ok: res.ok, status: res.status, data };
}

/** Reads a JSON body without throwing on an empty or broken body. */
export async function readJson(req: Request): Promise<Record<string, unknown>> {
  try {
    const body = await req.json();
    return body && typeof body === "object" ? body : {};
  } catch {
    return {};
  }
}

/** Uses the refresh cookie to get a fresh access token (access cookie lasts 1 hour, refresh 14 days). */
export async function refreshSession(): Promise<BackendResult | null> {
  const refreshToken = await readRefreshTokenCookie();
  if (!refreshToken) return null;
  const r = await callBackend(
    "/api/v1/auth/refresh",
    { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ refresh_token: refreshToken }) },
    "Session expired."
  );
  return r;
}
