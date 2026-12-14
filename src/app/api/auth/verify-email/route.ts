import { NextRequest, NextResponse } from "next/server";
import { applySessionCookies, callBackend, readJson } from "@/lib/bff";

export async function POST(req: NextRequest) {
  const body = await readJson(req);
  const r = await callBackend(
    "/api/v1/auth/verify-email",
    { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) },
    "Verification failed."
  );
  if (!r.ok) return NextResponse.json(r.data, { status: r.status });
  const d = r.data as {
    signed_in?: boolean; user?: unknown; message?: string;
    access_token?: string; refresh_token?: string; csrf_token?: string;
  };
  // Never hand tokens to the browser JS: they only go into HttpOnly cookies.
  const response = NextResponse.json({ verified: true, signed_in: !!d.signed_in, user: d.user ?? null, message: d.message });
  if (d.signed_in && d.access_token) {
    applySessionCookies(response, d.access_token, d.refresh_token || "", d.csrf_token || "");
  }
  return response;
}
