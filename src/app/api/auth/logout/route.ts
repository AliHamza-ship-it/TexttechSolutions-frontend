import { NextResponse } from "next/server";
import { clearSessionCookies, getBackendUrl, readAccessTokenCookie } from "@/lib/bff";

export async function POST() {
  const token = await readAccessTokenCookie();
  if (token) {
    await fetch(`${getBackendUrl()}/api/v1/auth/logout`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
    }).catch(() => {});
  }
  const response = NextResponse.json({ message: "Signed out." }, { status: 200 });
  clearSessionCookies(response);
  return response;
}
