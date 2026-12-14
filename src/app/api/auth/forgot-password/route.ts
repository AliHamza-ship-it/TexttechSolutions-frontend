import { NextRequest, NextResponse } from "next/server";
import { callBackend, readJson } from "@/lib/bff";

export async function POST(req: NextRequest) {
  const body = await readJson(req);
  const r = await callBackend(
    "/api/v1/auth/forgot-password",
    { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) },
    "Could not request a reset link."
  );
  return NextResponse.json(r.data, { status: r.status });
}
