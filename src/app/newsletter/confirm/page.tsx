"use client";

import React, { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

function ConfirmInner() {
  const params = useSearchParams();
  const token = params.get("token") || "";
  const [state, setState] = useState<"loading" | "ok" | "err">(token ? "loading" : "err");
  const [msg, setMsg] = useState(
    token ? "Confirming your subscription..." : "Confirmation token is missing."
  );

  useEffect(() => {
    if (!token) return;
    fetch(`/api/proxy/newsletter/confirm?token=${encodeURIComponent(token)}`)
      .then(async (r) => {
        const d = await r.json().catch(() => ({}));
        if (!r.ok) throw new Error(d.detail || "Confirmation link invalid or expired.");
        setState("ok");
        setMsg(d.message || "Your subscription is confirmed!");
      })
      .catch((e) => {
        setState("err");
        setMsg(e.message || "Unable to confirm subscription.");
      });
  }, [token]);

  return (
    <div className="tt-auth-card">
      <h1>Newsletter Confirmation</h1>
      <div className={`tt-alert ${state === "ok" ? "tt-alert--ok" : state === "err" ? "tt-alert--err" : "tt-alert--info"}`}>
        {msg}
      </div>
      <Link href="/blog/" className="tt-btn">Browse our Blog</Link>
    </div>
  );
}

export default function NewsletterConfirmPage() {
  return (
    <main id="content" className="tt-auth-wrap">
      <Suspense fallback={<div className="tt-auth-card"><p>Loading...</p></div>}>
        <ConfirmInner />
      </Suspense>
    </main>
  );
}
