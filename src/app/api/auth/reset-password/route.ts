import { NextRequest, NextResponse } from "next/server";
import { callBackend, readJson } from "@/lib/bff";

export async function POST(req: NextRequest) {
  const body = await readJson(req);
  const r = await callBackend(
    "/api/v1/auth/reset-password",
    { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) },
    "Password reset failed."
  );
  return NextResponse.json(r.data, { status: r.status });
}
