import { NextResponse } from "next/server";
import { applySessionCookies, clearSessionCookies, getBackendUrl, readRefreshTokenCookie } from "@/lib/bff";

export async function POST() {
  const refreshToken = await readRefreshTokenCookie();
  if (!refreshToken) {
    return NextResponse.json({ detail: "No active session." }, { status: 401 });
  }
  const res = await fetch(`${getBackendUrl()}/api/v1/auth/refresh`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ refresh_token: refreshToken }),
  });
  const data = await res.json().catch(() => ({ detail: "Refresh failed." }));
  if (!res.ok) {
    const errRes = NextResponse.json(data, { status: 401 });
    clearSessionCookies(errRes);
    return errRes;
  }
  const response = NextResponse.json({ user: data.user, message: data.message }, { status: 200 });
  applySessionCookies(
    response,
    data.access_token || "",
    data.refresh_token || "",
    data.csrf_token || ""
  );
  return response;
}
