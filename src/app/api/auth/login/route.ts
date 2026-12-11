import { NextRequest, NextResponse } from "next/server";
import { applySessionCookies, getBackendUrl } from "@/lib/bff";

export async function POST(req: NextRequest) {
  const body = await req.json();
  const res = await fetch(`${getBackendUrl()}/api/v1/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = await res.json().catch(() => ({ detail: "Login failed." }));
  if (!res.ok) {
    return NextResponse.json(data, { status: res.status });
  }
  const response = NextResponse.json(
    { user: data.user, message: data.message },
    { status: 200 }
  );
  applySessionCookies(
    response,
    data.access_token || "",
    data.refresh_token || "",
    data.csrf_token || ""
  );
  return response;
}
