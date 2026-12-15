"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth-context";
import ChangeRequestsPanel from "@/components/ChangeRequestsPanel";

type AdminTab = "enquiries" | "changes" | "subscribers" | "users" | "blog" | "emails";

export default function AdminDashboardPage() {
  const router = useRouter();
  const { user, isLoading } = useAuth();
  const [tab, setTab] = useState<AdminTab>("enquiries");
  const [overview, setOverview] = useState<Record<string, number> | null>(null);
  const [enquiries, setEnquiries] = useState<any>(null);
  const [subscribers, setSubscribers] = useState<any[]>([]);
  const [users, setUsers] = useState<any[]>([]);
  const [emailLogs, setEmailLogs] = useState<any[]>([]);
  const [blogForm, setBlogForm] = useState({
    slug: "",
    title: "",
    h1: "",
    excerpt: "",
    meta_description: "",
    body_html: "<p></p>",
    category_slug: "ai-automation",
  });
  const [feedback, setFeedback] = useState("");

  async function loadDashboard() {
    const [ov, enq, sub, usr, eml] = await Promise.all([
      fetch("/api/proxy/admin/overview", { credentials: "include" }).then((r) => (r.ok ? r.json() : null)),
      fetch("/api/proxy/admin/enquiries", { credentials: "include" }).then((r) => (r.ok ? r.json() : null)),
      fetch("/api/proxy/admin/subscribers", { credentials: "include" }).then((r) => (r.ok ? r.json() : [])),
      fetch("/api/proxy/admin/users", { credentials: "include" }).then((r) => (r.ok ? r.json() : [])),
      fetch("/api/proxy/admin/email-logs", { credentials: "include" }).then((r) => (r.ok ? r.json() : [])),
    ]);
    if (ov?.counts) setOverview(ov.counts);
    if (enq) setEnquiries(enq);
    if (Array.isArray(sub)) setSubscribers(sub);
    if (Array.isArray(usr)) setUsers(usr);
    if (Array.isArray(eml)) setEmailLogs(eml);
  }

  useEffect(() => {
    if (!isLoading) {
      if (!user) {
        router.replace("/login/");
        return;
      }
      if (user.role !== "admin") {
        router.replace("/account/");
        return;
      }
      loadDashboard();
    }
  }, [user, isLoading, router]);

  async function updateStatus(kind: string, id: string, status: string) {
    const res = await fetch(`/api/proxy/admin/enquiries/${kind}/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      setFeedback(`Updated ${kind} enquiry status to ${status}.`);
      await loadDashboard();
    }
  }

  async function publishArticle(e: React.FormEvent) {
    e.preventDefault();
    setFeedback("");
    const res = await fetch("/api/proxy/admin/blog", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({
        slug: blogForm.slug,
        title: blogForm.title,
        h1: blogForm.h1,
        excerpt: blogForm.excerpt,
        meta_description: blogForm.meta_description,
        body_html: blogForm.body_html,
        category_slugs: [blogForm.category_slug],
      }),
    });
    const d = await res.json().catch(() => ({}));
    if (!res.ok) {
      setFeedback(d.detail || "Unable to publish article.");
      return;
    }
    setFeedback(`Published article /blog/${d.slug}/`);
    setBlogForm({
      slug: "",
      title: "",
      h1: "",
      excerpt: "",
      meta_description: "",
      body_html: "<p></p>",
      category_slug: "ai-automation",
    });
    await loadDashboard();
  }

  if (isLoading || !user || user.role !== "admin") {
    return (
      <main id="content" className="tt-auth-wrap">
        <div className="tt-auth-card"><p>Verifying administrator access...</p></div>
      </main>
    );
  }

  return (
    <main id="content" className="tt-auth-wrap">
      <div className="tt-auth-card tt-auth-card--wide">
        <p className="tt-eb" style={{ color: "var(--tt-primary)", marginBottom: 6 }}>RBAC Admin Portal</p>
        <h1>Text Tech Operations Dashboard</h1>
        <p className="tt-auth-sub">
          Review client enquiries, newsletter subscribers, role assignments, and SMTP delivery logs.
        </p>

        {overview && (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(160px,1fr))", gap: 12, marginBottom: 24 }}>
            {Object.entries(overview).map(([k, v]) => (
              <div key={k} className="tt-card" style={{ padding: 16 }}>
                <div style={{ fontSize: 12, textTransform: "uppercase", color: "var(--tt-muted)", fontWeight: 600 }}>
                  {k.replace(/_/g, " ")}
                </div>
                <div style={{ font: "800 26px/1.2 var(--tt-display)", color: "var(--tt-ink)", marginTop: 4 }}>{v}</div>
              </div>
            ))}
          </div>
        )}

        {feedback && <div className="tt-alert tt-alert--ok">{feedback}</div>}

        <div className="tt-tabs">
          {(["enquiries", "changes", "subscribers", "users", "blog", "emails"] as AdminTab[]).map((t) => (
            <button
              key={t}
              type="button"
              className={`tt-tab${tab === t ? " is-active" : ""}`}
              onClick={() => setTab(t)}
            >
              {t === "enquiries"
                ? "Enquiries"
                : t === "changes"
                ? "Website Changes"
                : t === "subscribers"
                ? "Newsletter"
                : t === "users"
                ? "Users & Roles"
                : t === "blog"
                ? "Publish Article"
                : "SMTP Email Logs"}
            </button>
          ))}
        </div>

        {tab === "enquiries" && enquiries && (
          <div className="tt-table-wrap">
            <table className="tt-table">
              <thead>
                <tr>
                  <th>Type</th>
                  <th>Name / Contact</th>
                  <th>Details</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ...(enquiries.project_enquiries || []).map((x: any) => ({ ...x, _kind: "project", _title: x.enquiry_type, _detail: x.project_details })),
                  ...(enquiries.contact_enquiries || []).map((x: any) => ({ ...x, _kind: "contact", _title: x.service, _detail: x.message })),
                  ...(enquiries.waitlist_enquiries || []).map((x: any) => ({ ...x, _kind: "waitlist", _title: x.product_slug, _detail: x.notes || x.use_case || "Waitlist" })),
                  ...(enquiries.feedback_submissions || []).map((x: any) => ({ ...x, _kind: "feedback", _title: `${x.service} (${x.rating})`, _detail: x.feedback })),
                ].map((row: any) => (
                  <tr key={`${row._kind}-${row.id}`}>
                    <td><strong>{row._kind}</strong></td>
                    <td>
                      {row.full_name}<br />
                      <small style={{ color: "var(--tt-muted)" }}>{row.phone || row.email}</small>
                    </td>
                    <td>
                      <strong>{row._title}</strong><br />
                      <small>{row._detail}</small>
                    </td>
                    <td>
                      <select
                        value={row.status || "new"}
                        onChange={(e) => updateStatus(row._kind, row.id, e.target.value)}
                      >
                        <option value="new">new</option>
                        <option value="reviewed">reviewed</option>
                        <option value="replied">replied</option>
                        <option value="closed">closed</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {tab === "changes" && <ChangeRequestsPanel />}

        {tab === "subscribers" && (
          <div className="tt-table-wrap">
            <table className="tt-table">
              <thead>
                <tr><th>Email</th><th>First Name</th><th>Status</th></tr>
              </thead>
              <tbody>
                {subscribers.map((s: any, idx) => (
                  <tr key={idx}>
                    <td>{s.email}</td>
                    <td>{s.first_name || "—"}</td>
                    <td><strong>{s.status}</strong></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {tab === "users" && (
          <div className="tt-table-wrap">
            <table className="tt-table">
              <thead>
                <tr><th>Full Name</th><th>Email</th><th>Role</th></tr>
              </thead>
              <tbody>
                {users.map((u: any) => (
                  <tr key={u.id}>
                    <td>{u.full_name}</td>
                    <td>{u.email}</td>
                    <td><strong>{u.role}</strong></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {tab === "blog" && (
          <form onSubmit={publishArticle} className="tt-fgrid">
            <div className="tt-fgrid tt-fgrid--2">
              <div className="tt-field">
                <label>URL Slug</label>
                <input required value={blogForm.slug} onChange={(e) => setBlogForm({ ...blogForm, slug: e.target.value })} placeholder="sindhi-ocr-guide" />
              </div>
              <div className="tt-field">
                <label>Category</label>
                <select value={blogForm.category_slug} onChange={(e) => setBlogForm({ ...blogForm, category_slug: e.target.value })}>
                  <option value="ai-automation">AI Automation</option>
                  <option value="websites-software">Websites &amp; Software</option>
                  <option value="language-ai-nlp">Language AI &amp; NLP</option>
                  <option value="business-optimization">Business Optimization</option>
                </select>
              </div>
            </div>
            <div className="tt-field">
              <label>Article Title</label>
              <input required value={blogForm.title} onChange={(e) => setBlogForm({ ...blogForm, title: e.target.value, h1: e.target.value })} />
            </div>
            <div className="tt-field">
              <label>Excerpt</label>
              <textarea rows={2} required value={blogForm.excerpt} onChange={(e) => setBlogForm({ ...blogForm, excerpt: e.target.value, meta_description: e.target.value })} />
            </div>
            <div className="tt-field">
              <label>Body HTML</label>
              <textarea rows={6} required value={blogForm.body_html} onChange={(e) => setBlogForm({ ...blogForm, body_html: e.target.value })} />
            </div>
            <button type="submit" className="tt-btn">Publish Article</button>
          </form>
        )}

        {tab === "emails" && (
          <div className="tt-table-wrap">
            <table className="tt-table">
              <thead>
                <tr><th>Recipient</th><th>Subject</th><th>Template</th><th>Status</th><th>Reason</th></tr>
              </thead>
              <tbody>
                {emailLogs.map((l: any, idx) => (
                  <tr key={idx}>
                    <td>{l.recipient_email}</td>
                    <td>{l.subject}</td>
                    <td>{l.template_name}</td>
                    <td><strong>{l.status}</strong></td>
                    <td style={{ maxWidth: 380, fontSize: 12, lineHeight: 1.45, whiteSpace: "normal", wordBreak: "break-word" }}>
                      {l.status === "sent" ? "—" : l.error_message || (l.status === "queued" ? "SMTP is not configured, so nothing was sent" : "—")}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </main>
  );
}
