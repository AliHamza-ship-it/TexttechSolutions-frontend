import { NextRequest, NextResponse } from "next/server";
import { getBackendUrl } from "@/lib/bff";

export async function POST(req: NextRequest) {
  const body = await req.json();
  const res = await fetch(`${getBackendUrl()}/api/v1/auth/reset-password`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = await res.json().catch(() => ({ detail: "Password reset failed." }));
  return NextResponse.json(data, { status: res.status });
}
