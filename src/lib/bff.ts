import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export const ACCESS_COOKIE = "tt_access_token";
export const REFRESH_COOKIE = "tt_refresh_token";
export const CSRF_COOKIE = "tt_csrf_token";

export function getBackendUrl(): string {
  return (process.env.BACKEND_URL || "http://localhost:8000").replace(/\/+$/, "");
}

export function applySessionCookies(
  response: NextResponse,
  accessToken: string,
  refreshToken: string,
  csrfToken: string
): void {
  const isProd = process.env.NODE_ENV === "production";
  response.cookies.set(ACCESS_COOKIE, accessToken, {
    httpOnly: true,
    secure: isProd,
    sameSite: "lax",
    path: "/",
    maxAge: 3600,
  });
  if (refreshToken) {
    response.cookies.set(REFRESH_COOKIE, refreshToken, {
      httpOnly: true,
      secure: isProd,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 14,
    });
  }
  if (csrfToken) {
    response.cookies.set(CSRF_COOKIE, csrfToken, {
      httpOnly: false,
      secure: isProd,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 14,
    });
  }
}

export function clearSessionCookies(response: NextResponse): void {
  const isProd = process.env.NODE_ENV === "production";
  for (const name of [ACCESS_COOKIE, REFRESH_COOKIE, CSRF_COOKIE]) {
    response.cookies.set(name, "", {
      httpOnly: name !== CSRF_COOKIE,
      secure: isProd,
      sameSite: "lax",
      path: "/",
      maxAge: 0,
    });
  }
}

export async function readAccessTokenCookie(): Promise<string> {
  const store = await cookies();
  return store.get(ACCESS_COOKIE)?.value || "";
}

export async function readRefreshTokenCookie(): Promise<string> {
  const store = await cookies();
  return store.get(REFRESH_COOKIE)?.value || "";
}
