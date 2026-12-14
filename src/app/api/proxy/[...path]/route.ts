import { NextRequest, NextResponse } from "next/server";
import { applySessionCookies, detailText, getBackendUrl, readAccessTokenCookie, refreshSession } from "@/lib/bff";

async function upstreamCall(targetUrl: string, method: string, token: string, contentType: string | null, body?: string) {
  const headers: Record<string, string> = {};
  if (token) headers["Authorization"] = `Bearer ${token}`;
  if (contentType) headers["Content-Type"] = contentType;
  return fetch(targetUrl, { method, headers, body, cache: "no-store" });
}

async function forward(req: NextRequest, params: { path: string[] }) {
  const subPath = (params.path || []).map(encodeURIComponent).join("/");
  const targetUrl = `${getBackendUrl()}/api/v1/${subPath}${req.nextUrl.search || ""}`;
  const contentType = req.headers.get("content-type");
  const body = ["GET", "HEAD"].includes(req.method) ? undefined : await req.text();

  let token = await readAccessTokenCookie();
  type Tokens = { access_token?: string; refresh_token?: string; csrf_token?: string };
  let refreshed: Tokens | null = null;
  let upstream: Response;
  try {
    upstream = await upstreamCall(targetUrl, req.method, token, contentType, body);
    // Access cookie expired (1 h) or missing -> refresh once and retry, so admin pages don't "log out" silently.
    if (upstream.status === 401) {
      const rr = await refreshSession();
      if (rr?.ok) {
        refreshed = rr.data as Tokens;
        token = refreshed.access_token || "";
        upstream = await upstreamCall(targetUrl, req.method, token, contentType, body);
      }
    }
  } catch {
    return NextResponse.json({ detail: `Cannot reach the backend at ${getBackendUrl()}.` }, { status: 502 });
  }

  let text = await upstream.text();
  const isJson = (upstream.headers.get("content-type") || "").includes("application/json");
  if (!upstream.ok && isJson) {
    try {
      const data = JSON.parse(text);
      text = JSON.stringify({ ...data, detail: detailText(data, "Request failed.") });
    } catch {
      /* keep original text */
    }
  }
  const res = new NextResponse(text, {
    status: upstream.status,
    headers: { "Content-Type": upstream.headers.get("content-type") || "application/json" },
  });
  if (refreshed?.access_token) {
    applySessionCookies(res, refreshed.access_token, refreshed.refresh_token || "", refreshed.csrf_token || "");
  }
  return res;
}

type Ctx = { params: Promise<{ path: string[] }> };
export async function GET(req: NextRequest, context: Ctx) { return forward(req, await context.params); }
export async function POST(req: NextRequest, context: Ctx) { return forward(req, await context.params); }
export async function PATCH(req: NextRequest, context: Ctx) { return forward(req, await context.params); }
export async function PUT(req: NextRequest, context: Ctx) { return forward(req, await context.params); }
export async function DELETE(req: NextRequest, context: Ctx) { return forward(req, await context.params); }
