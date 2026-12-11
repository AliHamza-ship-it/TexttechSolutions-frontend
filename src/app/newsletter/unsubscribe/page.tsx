"use client";

import React, { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

function UnsubscribeInner() {
  const params = useSearchParams();
  const token = params.get("token") || "";
  const [state, setState] = useState<"loading" | "ok" | "err">(token ? "loading" : "err");
  const [msg, setMsg] = useState(
    token ? "Processing your unsubscribe request..." : "Unsubscribe token is missing."
  );

  useEffect(() => {
    if (!token) return;
    fetch(`/api/proxy/newsletter/unsubscribe?token=${encodeURIComponent(token)}`)
      .then(async (r) => {
        const d = await r.json().catch(() => ({}));
        if (!r.ok) throw new Error(d.detail || "Unsubscribe link invalid or expired.");
        setState("ok");
        setMsg(d.message || "You have been unsubscribed.");
      })
      .catch((e) => {
        setState("err");
        setMsg(e.message || "Unable to process request.");
      });
  }, [token]);

  return (
    <div className="tt-auth-card">
      <h1>Unsubscribe</h1>
      <div className={`tt-alert ${state === "ok" ? "tt-alert--ok" : state === "err" ? "tt-alert--err" : "tt-alert--info"}`}>
        {msg}
      </div>
      <Link href="/" className="tt-btn">Return Home</Link>
    </div>
  );
}

export default function NewsletterUnsubscribePage() {
  return (
    <main id="content" className="tt-auth-wrap">
      <Suspense fallback={<div className="tt-auth-card"><p>Loading...</p></div>}>
        <UnsubscribeInner />
      </Suspense>
    </main>
  );
}
