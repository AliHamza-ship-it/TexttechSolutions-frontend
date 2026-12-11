"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth-context";

interface EnquirySummary {
  contact_enquiries: Array<{ id: string; service: string; message: string; status: string; created_at?: string }>;
  project_enquiries: Array<{ id: string; enquiry_type: string; project_details: string; status: string; created_at?: string }>;
}

export default function AccountPage() {
  const router = useRouter();
  const { user, isLoading, refetchUser, setUserImmediate } = useAuth();
  const [fullName, setFullName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [phone, setPhone] = useState("");
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [enquiries, setEnquiries] = useState<EnquirySummary | null>(null);

  useEffect(() => {
    if (!isLoading && !user) {
      router.replace("/login/");
    }
    if (user) {
      setFullName(user.full_name || "");
      setCompanyName(user.company_name || "");
      setPhone(user.phone || "");
      fetch("/api/proxy/auth/my-enquiries", { credentials: "include" })
        .then((r) => (r.ok ? r.json() : null))
        .then((d) => {
          if (d) setEnquiries(d);
        })
        .catch(() => {});
    }
  }, [user, isLoading, router]);

  async function saveProfile(e: React.FormEvent) {
    e.preventDefault();
    setMsg(null);
    const res = await fetch("/api/auth/me", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ full_name: fullName, company_name: companyName, phone }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      setMsg({ ok: false, text: data.detail || "Unable to update profile." });
      return;
    }
    setUserImmediate(data);
    await refetchUser();
    setMsg({ ok: true, text: "Profile updated." });
  }

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST", credentials: "include" });
    setUserImmediate(null);
    router.push("/");
  }

  if (isLoading || !user) {
    return (
      <main id="content" className="tt-auth-wrap">
        <div className="tt-auth-card"><p>Loading your account...</p></div>
      </main>
    );
  }

  return (
    <main id="content" className="tt-auth-wrap">
      <div className="tt-auth-card tt-auth-card--wide">
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 12, marginBottom: 24 }}>
          <div>
            <p className="tt-eb" style={{ color: "var(--tt-primary)", marginBottom: 6 }}>Client Account</p>
            <h1>Welcome, {user.full_name || user.email}</h1>
            <p className="tt-auth-sub" style={{ marginBottom: 0 }}>
              Signed in as {user.email} &middot; Role: <strong>{user.role}</strong>
            </p>
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            {user.role === "admin" && (
              <Link href="/admin/" className="tt-btn">Admin Dashboard</Link>
            )}
            <button type="button" onClick={handleLogout} className="tt-btn tt-btn--light">
              Sign Out
            </button>
          </div>
        </div>

        <div className="tt-fgrid tt-fgrid--2" style={{ alignItems: "start", gap: 28 }}>
          <form onSubmit={saveProfile} className="tt-card tt-fgrid" style={{ padding: 24 }}>
            <h2 style={{ font: "700 20px var(--tt-display)", margin: 0 }}>Profile Details</h2>
            {msg && (
              <div className={`tt-alert ${msg.ok ? "tt-alert--ok" : "tt-alert--err"}`}>{msg.text}</div>
            )}
            <div className="tt-field">
              <label htmlFor="ac-name">Full name</label>
              <input id="ac-name" value={fullName} onChange={(e) => setFullName(e.target.value)} required />
            </div>
            <div className="tt-field">
              <label htmlFor="ac-biz">Company / organization</label>
              <input id="ac-biz" value={companyName} onChange={(e) => setCompanyName(e.target.value)} />
            </div>
            <div className="tt-field">
              <label htmlFor="ac-phone">WhatsApp / phone</label>
              <input id="ac-phone" value={phone} onChange={(e) => setPhone(e.target.value)} />
            </div>
            <button type="submit" className="tt-btn">Save Changes</button>
          </form>

          <div className="tt-card" style={{ padding: 24 }}>
            <h2 style={{ font: "700 20px var(--tt-display)", margin: "0 0 14px" }}>Your Enquiries</h2>
            {!enquiries ? (
              <p style={{ color: "var(--tt-muted)" }}>Loading your submissions...</p>
            ) : enquiries.contact_enquiries.length === 0 && enquiries.project_enquiries.length === 0 ? (
              <div>
                <p style={{ color: "var(--tt-muted)", marginBottom: 14 }}>
                  No enquiries submitted while signed in yet.
                </p>
                <Link href="/start-a-project/" className="tt-btn">Start a Project</Link>
              </div>
            ) : (
              <div className="tt-fgrid">
                {enquiries.project_enquiries.map((p) => (
                  <div key={p.id} style={{ padding: 12, border: "1px solid var(--tt-border)", borderRadius: 12 }}>
                    <div style={{ fontSize: 13, fontWeight: 700 }}>{p.enquiry_type} · Status: {p.status}</div>
                    <p style={{ margin: "4px 0 0", fontSize: 14, color: "var(--tt-muted)" }}>{p.project_details}</p>
                  </div>
                ))}
                {enquiries.contact_enquiries.map((c) => (
                  <div key={c.id} style={{ padding: 12, border: "1px solid var(--tt-border)", borderRadius: 12 }}>
                    <div style={{ fontSize: 13, fontWeight: 700 }}>{c.service} · Status: {c.status}</div>
                    <p style={{ margin: "4px 0 0", fontSize: 14, color: "var(--tt-muted)" }}>{c.message}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
