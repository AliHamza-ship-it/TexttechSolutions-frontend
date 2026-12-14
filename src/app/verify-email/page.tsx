"use client";

import React, { Suspense, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth, type AuthUser } from "@/lib/auth-context";

type State = "working" | "ok" | "err";

/**
 * Handles every shape of Supabase confirmation link:
 *  1. Default template ({{ .ConfirmationURL }}): Supabase confirms the email itself, then redirects here with
 *     #access_token=...&refresh_token=...&type=signup  -> we sign the user in.
 *  2. Custom template: /verify-email/?token_hash=...&type=email  -> we verify the hash.
 *  3. Expired/used link: Supabase redirects with #error=...&error_description=...
 */
function VerifyEmailInner() {
  const router = useRouter();
  const { setUserImmediate } = useAuth();
  const [state, setState] = useState<State>("working");
  const [msg, setMsg] = useState("Verifying your email address...");
  const started = useRef(false);

  useEffect(() => {
    if (started.current) return; // React strict mode runs effects twice in dev; tokens are single-use
    started.current = true;

    const hash = new URLSearchParams(window.location.hash.replace(/^#/, ""));
    const query = new URLSearchParams(window.location.search);
    const get = (k: string) => hash.get(k) || query.get(k) || "";

    const errorDescription = get("error_description");
    if (errorDescription) {
      setState("err");
      setMsg(
        /expired|invalid/i.test(errorDescription)
          ? "This verification link has expired or was already used. Try signing in; if that fails, register again to get a new link."
          : errorDescription.replace(/\+/g, " ")
      );
      return;
    }

    const accessToken = get("access_token");
    const tokenHash = get("token_hash");
    if (!accessToken && !tokenHash) {
      setState("err");
      setMsg("No verification token found. Please open the verification link sent to your email.");
      return;
    }

    // Remove tokens from the address bar and browser history straight away.
    window.history.replaceState(null, "", window.location.pathname);

    const body = accessToken
      ? { access_token: accessToken, refresh_token: get("refresh_token") }
      : { token_hash: tokenHash, type: get("type") || "email" };

    fetch("/api/auth/verify-email", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify(body),
    })
      .then(async (r) => {
        const d = await r.json().catch(() => ({}));
        if (!r.ok) throw new Error(typeof d.detail === "string" ? d.detail : "Verification failed.");
        setState("ok");
        if (d.signed_in && d.user) {
          setUserImmediate(d.user as AuthUser);
          setMsg("Email verified. You are signed in, taking you to your account...");
          setTimeout(() => router.push((d.user as AuthUser).role === "admin" ? "/admin/" : "/account/"), 1200);
        } else {
          setMsg(d.message || "Email verified! You can now sign in.");
        }
      })
      .catch((e: Error) => {
        setState("err");
        setMsg(e.message || "Verification failed.");
      });
  }, [router, setUserImmediate]);

  return (
    <div className="tt-auth-card">
      <h1>Email Verification</h1>
      <div className={`tt-alert ${state === "ok" ? "tt-alert--ok" : state === "err" ? "tt-alert--err" : "tt-alert--info"}`}>
        {msg}
      </div>
      <Link href="/login/" className="tt-btn">Go to Sign In</Link>
    </div>
  );
}

export default function VerifyEmailPage() {
  return (
    <main id="content" className="tt-auth-wrap">
      <Suspense fallback={<div className="tt-auth-card"><p>Loading...</p></div>}>
        <VerifyEmailInner />
      </Suspense>
    </main>
  );
}
