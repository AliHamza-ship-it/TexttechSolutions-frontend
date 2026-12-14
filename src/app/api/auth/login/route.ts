import { NextRequest, NextResponse } from "next/server";
import { applySessionCookies, callBackend, readJson } from "@/lib/bff";

export async function POST(req: NextRequest) {
  const body = await readJson(req);
  const r = await callBackend(
    "/api/v1/auth/login",
    { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) },
    "Sign in failed."
  );
  if (!r.ok) return NextResponse.json(r.data, { status: r.status });
  const d = r.data as { user?: unknown; message?: string; access_token?: string; refresh_token?: string; csrf_token?: string };
  const response = NextResponse.json({ user: d.user, message: d.message }, { status: 200 });
  applySessionCookies(response, d.access_token || "", d.refresh_token || "", d.csrf_token || "");
  return response;
}
