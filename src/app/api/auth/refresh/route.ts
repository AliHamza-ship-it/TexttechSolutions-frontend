import { NextResponse } from "next/server";
import { applySessionCookies, clearSessionCookies, refreshSession } from "@/lib/bff";

export async function POST() {
  const r = await refreshSession();
  if (!r) return NextResponse.json({ detail: "No active session." }, { status: 401 });
  if (!r.ok) {
    const errRes = NextResponse.json(r.data, { status: r.status === 502 ? 502 : 401 });
    if (r.status !== 502) clearSessionCookies(errRes);
    return errRes;
  }
  const d = r.data as { user?: unknown; message?: string; access_token?: string; refresh_token?: string; csrf_token?: string };
  const response = NextResponse.json({ user: d.user, message: d.message }, { status: 200 });
  applySessionCookies(response, d.access_token || "", d.refresh_token || "", d.csrf_token || "");
  return response;
}
