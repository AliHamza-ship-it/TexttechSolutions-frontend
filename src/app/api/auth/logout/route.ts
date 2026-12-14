import { NextResponse } from "next/server";
import { callBackend, clearSessionCookies, readAccessTokenCookie } from "@/lib/bff";

export async function POST() {
  const token = await readAccessTokenCookie();
  if (token) {
    await callBackend("/api/v1/auth/logout", { method: "POST", headers: { Authorization: `Bearer ${token}` } });
  }
  const response = NextResponse.json({ message: "Signed out." }, { status: 200 });
  clearSessionCookies(response);
  return response;
}
