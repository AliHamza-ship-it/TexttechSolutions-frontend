import { NextRequest, NextResponse } from "next/server";
import {
  applySessionCookies,
  callBackend,
  clearSessionCookies,
  readAccessTokenCookie,
  readJson,
  refreshSession,
} from "@/lib/bff";

type Tokens = { access_token?: string; refresh_token?: string; csrf_token?: string };

/** Runs `call(token)`; if the access token is missing/expired, refreshes once with the refresh cookie and retries.
 *  Without this, users looked "logged out" one hour after signing in (the access cookie lifetime). */
async function withSession(call: (token: string) => Promise<{ ok: boolean; status: number; data: Record<string, unknown> }>) {
  let token = await readAccessTokenCookie();
  let refreshed: Tokens | null = null;
  let r = token ? await call(token) : null;
  if (!r || r.status === 401) {
    const rr = await refreshSession();
    if (rr?.ok) {
      refreshed = rr.data as Tokens;
      token = refreshed.access_token || "";
      r = await call(token);
    } else if (rr && rr.status !== 502) {
      return { r: { ok: false, status: 401, data: { detail: "Your session has ended. Please sign in again." } }, refreshed, expired: true };
    }
  }
  return { r, refreshed, expired: false };
}

function finish(
  body: unknown,
  status: number,
  refreshed: Tokens | null,
  expired: boolean
) {
  const res = NextResponse.json(body, { status });
  if (refreshed?.access_token) {
    applySessionCookies(res, refreshed.access_token, refreshed.refresh_token || "", refreshed.csrf_token || "");
  }
  if (expired) clearSessionCookies(res);
  return res;
}

export async function GET(req: NextRequest) {
  const soft = req.nextUrl.searchParams.get("soft") === "1";
  const { r, refreshed, expired } = await withSession((token) =>
    callBackend("/api/v1/auth/me", { headers: { Authorization: `Bearer ${token}` } }, "Unable to load profile.")
  );
  if (!r || !r.ok) {
    // ?soft=1 is used by the header: anonymous visitors get `null` instead of a console-noisy 401
    if (soft && (!r || r.status === 401 || r.status === 403)) return finish(null, 200, refreshed, expired);
    return finish(r ? r.data : { detail: "Not authenticated." }, r ? r.status : 401, refreshed, expired);
  }
  return finish(r.data, 200, refreshed, expired);
}

export async function PATCH(req: NextRequest) {
  const body = JSON.stringify(await readJson(req));
  const { r, refreshed, expired } = await withSession((token) =>
    callBackend(
      "/api/v1/auth/me",
      { method: "PATCH", headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" }, body },
      "Update failed."
    )
  );
  if (!r) return finish({ detail: "Not authenticated." }, 401, refreshed, expired);
  return finish(r.data, r.status, refreshed, expired);
}
