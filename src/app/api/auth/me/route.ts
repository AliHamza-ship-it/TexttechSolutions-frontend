import { NextRequest, NextResponse } from "next/server";
import { getBackendUrl, readAccessTokenCookie } from "@/lib/bff";

export async function GET() {
  const token = await readAccessTokenCookie();
  if (!token) {
    return NextResponse.json({ detail: "Not authenticated." }, { status: 401 });
  }
  const res = await fetch(`${getBackendUrl()}/api/v1/auth/me`, {
    headers: { Authorization: `Bearer ${token}` },
    cache: "no-store",
  });
  const data = await res.json().catch(() => ({ detail: "Unable to load profile." }));
  return NextResponse.json(data, { status: res.status });
}

export async function PATCH(req: NextRequest) {
  const token = await readAccessTokenCookie();
  if (!token) {
    return NextResponse.json({ detail: "Not authenticated." }, { status: 401 });
  }
  const body = await req.json();
  const res = await fetch(`${getBackendUrl()}/api/v1/auth/me`, {
    method: "PATCH",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });
  const data = await res.json().catch(() => ({ detail: "Update failed." }));
  return NextResponse.json(data, { status: res.status });
}
