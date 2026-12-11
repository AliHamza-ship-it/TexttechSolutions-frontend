"use client";

import React, { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

function VerifyEmailInner() {
  const params = useSearchParams();
  const tokenHash = params.get("token_hash") || "";
  const type = params.get("type") || "signup";
  const [state, setState] = useState<"idle" | "ok" | "err">(tokenHash ? "idle" : "err");
  const [msg, setMsg] = useState(
    tokenHash
      ? "Verifying your email address..."
      : "No verification token found. Please open the verification link sent to your email."
  );

  useEffect(() => {
    if (!tokenHash) return;
    fetch("/api/auth/verify-email", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token_hash: tokenHash, type }),
    })
      .then(async (r) => {
        const d = await r.json().catch(() => ({}));
        if (!r.ok) throw new Error(d.detail || "Verification failed.");
        setState("ok");
        setMsg(d.message || "Email verified! You can now sign in.");
      })
      .catch((e) => {
        setState("err");
        setMsg(e.message || "Verification failed.");
      });
  }, [tokenHash, type]);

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
