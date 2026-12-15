"use client";

import React, { useCallback, useEffect, useState } from "react";

/**
 * Admin "Website Changes" tab:
 *   prompt -> (AI drafts a precise ticket) -> ClickUp "Website Change Requests" list
 *   -> APPROVED FOR AI (here or in ClickUp) -> GitHub AI workflow -> pull request -> you merge -> Vercel deploys.
 * Backend: /api/v1/integrations/clickup/change-requests*
 */

const PAGES = [
  "", "/", "/about/", "/services/", "/services/web-development/", "/products/", "/products/petroa/",
  "/products/petroos/", "/products/martbook-ledger/", "/products/an1-crm/", "/products/twinly/",
  "/products/extracto/", "/industries/", "/language-ai/", "/blog/", "/contact/", "/start-a-project/",
  "/feedback/", "/privacy-policy/", "/terms-of-use/", "(header / navigation)", "(footer)", "(whole site styling)",
];

type Ticket = { id: string; name: string; status: string; status_color?: string; url: string; date_created?: string };
type Listing = { configured: boolean; pipeline_enabled: boolean; trigger_status: string; tasks: Ticket[] };
type Draft = { title: string; description: string; blocked?: boolean; source?: string };

const OUTCOME_TEXT: Record<string, string> = {
  "waiting-for-approval": "Ticket created in TO DO. Approve it with “Start AI” below, or set it to APPROVED FOR AI in ClickUp.",
  dispatched: "Ticket created and the AI has started. A pull request link will appear on the ClickUp ticket in a few minutes.",
  "dispatch-failed": "Ticket created, but GitHub refused to start the AI. Check GITHUB_DISPATCH_TOKEN / GITHUB_FRONTEND_REPO.",
  "pipeline-not-configured": "Ticket created, but the GitHub part is not configured on the backend yet.",
};

async function api<T>(path: string, init?: RequestInit): Promise<{ ok: boolean; data: T & { detail?: string } }> {
  const res = await fetch(`/api/proxy/integrations/clickup/${path}`, {
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    ...init,
  });
  const data = await res.json().catch(() => ({ detail: "Unexpected response from the server." }));
  return { ok: res.ok, data };
}

function when(ms?: string) {
  const n = Number(ms || 0);
  return n ? new Date(n).toLocaleString() : "";
}

export default function ChangeRequestsPanel() {
  const [prompt, setPrompt] = useState("");
  const [page, setPage] = useState("");
  const [priority, setPriority] = useState("normal");
  const [startNow, setStartNow] = useState(false);
  const [draft, setDraft] = useState<Draft | null>(null);
  const [busy, setBusy] = useState<"" | "draft" | "create" | string>("");
  const [msg, setMsg] = useState<{ ok: boolean; text: string; url?: string } | null>(null);
  const [listing, setListing] = useState<Listing | null>(null);

  const load = useCallback(async () => {
    const r = await api<Listing>("change-requests");
    if (r.ok) setListing(r.data);
    else setMsg({ ok: false, text: r.data.detail || "Could not load change tickets." });
  }, []);

  useEffect(() => {
    load();
    const t = setInterval(load, 20000); // statuses move on their own (AI WORKING -> IN REVIEW -> DEPLOYED)
    return () => clearInterval(t);
  }, [load]);

  async function makeDraft() {
    setMsg(null);
    setBusy("draft");
    const r = await api<Draft>("change-requests/draft", { method: "POST", body: JSON.stringify({ prompt, page }) });
    setBusy("");
    if (!r.ok) return setMsg({ ok: false, text: r.data.detail || "Could not draft the ticket." });
    setDraft(r.data);
    if (r.data.blocked) {
      setStartNow(false);
      setMsg({ ok: false, text: "This touches protected code (login, API, CI or secrets). The AI won't be allowed to run it." });
    }
  }

  async function createTicket() {
    setMsg(null);
    setBusy("create");
    const r = await api<{ id: string; url: string; outcome: string; title: string }>("change-requests", {
      method: "POST",
      body: JSON.stringify({
        prompt,
        page,
        priority,
        start_now: startNow,
        title: draft?.title || "",
        description: draft?.description || "",
      }),
    });
    setBusy("");
    if (!r.ok) return setMsg({ ok: false, text: r.data.detail || "Could not create the ticket." });
    setMsg({ ok: r.data.outcome !== "dispatch-failed", text: OUTCOME_TEXT[r.data.outcome] || "Ticket created.", url: r.data.url });
    setPrompt("");
    setDraft(null);
    setStartNow(false);
    load();
  }

  async function startTicket(id: string) {
    setMsg(null);
    setBusy(id);
    const r = await api<{ outcome: string }>(`change-requests/${encodeURIComponent(id)}/start`, { method: "POST" });
    setBusy("");
    if (!r.ok) return setMsg({ ok: false, text: r.data.detail || "Could not start the AI." });
    setMsg({ ok: r.data.outcome === "dispatched", text: OUTCOME_TEXT[r.data.outcome] || r.data.outcome });
    load();
  }

  const canSubmit = prompt.trim().length >= 8 && !busy;

  return (
    <div className="tt-fgrid">
      {listing && !listing.configured && (
        <div className="tt-alert tt-alert--err">
          ClickUp is not connected for website changes. In the backend <code>.env</code> set <code>CLICKUP_API_TOKEN</code> and{" "}
          <code>CLICKUP_CHANGE_LIST_ID</code>, then restart the backend.
        </div>
      )}
      {listing && listing.configured && !listing.pipeline_enabled && (
        <div className="tt-alert tt-alert--info">
          Tickets will be created, but the AI can&apos;t start until <code>GITHUB_DISPATCH_TOKEN</code> and{" "}
          <code>GITHUB_FRONTEND_REPO</code> are set on the backend.
        </div>
      )}
      {msg && (
        <div className={`tt-alert ${msg.ok ? "tt-alert--ok" : "tt-alert--err"}`}>
          {msg.text}{" "}
          {msg.url && (
            <a href={msg.url} target="_blank" rel="noreferrer" style={{ fontWeight: 700 }}>Open in ClickUp ↗</a>
          )}
        </div>
      )}

      <div className="tt-fgrid tt-fgrid--2">
        <div className="tt-field">
          <label htmlFor="cr-page">Page</label>
          <select id="cr-page" value={page} onChange={(e) => setPage(e.target.value)}>
            {PAGES.map((p) => (
              <option key={p} value={p}>{p || "Not sure / find it site-wide"}</option>
            ))}
          </select>
        </div>
        <div className="tt-field">
          <label htmlFor="cr-priority">Priority</label>
          <select id="cr-priority" value={priority} onChange={(e) => setPriority(e.target.value)}>
            <option value="urgent">Urgent</option>
            <option value="high">High</option>
            <option value="normal">Normal</option>
            <option value="low">Low</option>
          </select>
        </div>
      </div>

      <div className="tt-field">
        <label htmlFor="cr-prompt">Describe the change</label>
        <textarea
          id="cr-prompt"
          rows={4}
          maxLength={4000}
          value={prompt}
          onChange={(e) => { setPrompt(e.target.value); setDraft(null); }}
          placeholder='e.g. On the home page, change the hero button text to "Book a free call" and make it green.'
        />
      </div>

      {draft && (
        <div className="tt-card" style={{ padding: 16 }}>
          <p className="tt-eb" style={{ color: "var(--tt-primary)", marginBottom: 8 }}>
            Ticket draft {draft.source && draft.source !== "template" ? "(written by AI, edit freely)" : "(template, edit freely)"}
          </p>
          <div className="tt-field">
            <label htmlFor="cr-title">Title</label>
            <input id="cr-title" value={draft.title} maxLength={200} onChange={(e) => setDraft({ ...draft, title: e.target.value })} />
          </div>
          <div className="tt-field">
            <label htmlFor="cr-desc">Description (what the AI developer will read)</label>
            <textarea id="cr-desc" rows={12} maxLength={8000} value={draft.description}
              onChange={(e) => setDraft({ ...draft, description: e.target.value })} style={{ fontFamily: "ui-monospace, monospace", fontSize: 13 }} />
          </div>
        </div>
      )}

      <label style={{ display: "flex", gap: 10, alignItems: "flex-start", fontSize: 14 }}>
        <input type="checkbox" checked={startNow} disabled={!!draft?.blocked} onChange={(e) => setStartNow(e.target.checked)} style={{ marginTop: 3 }} />
        <span>
          <b>Start the AI now</b> (I approve this ticket). Leave unticked to review it in ClickUp first.
          Nothing goes live either way until you merge the pull request.
        </span>
      </label>

      <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
        <button type="button" className="tt-btn" disabled={!canSubmit} onClick={makeDraft}
          style={{ background: "transparent", color: "var(--tt-primary)", boxShadow: "inset 0 0 0 2px var(--tt-primary)" }}>
          {busy === "draft" ? "Drafting..." : draft ? "Re-draft from prompt" : "1. Draft ticket"}
        </button>
        <button type="button" className="tt-btn" disabled={!canSubmit} onClick={createTicket}>
          {busy === "create" ? "Creating..." : startNow ? "Create ticket & start AI" : draft ? "2. Create ClickUp ticket" : "Create ClickUp ticket"}
        </button>
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 12 }}>
        <h3 style={{ margin: 0 }}>Recent change tickets</h3>
        <button type="button" className="tt-btn" onClick={load} style={{ padding: "6px 14px", fontSize: 13 }}>Refresh</button>
      </div>
      <div className="tt-table-wrap">
        <table className="tt-table">
          <thead>
            <tr><th>Ticket</th><th>Status</th><th>Created</th><th></th></tr>
          </thead>
          <tbody>
            {(listing?.tasks || []).map((t) => {
              const st = t.status.toLowerCase();
              const canStart = listing?.pipeline_enabled && ["to do", "ai failed", "open"].includes(st);
              return (
                <tr key={t.id}>
                  <td><a href={t.url} target="_blank" rel="noreferrer">{t.name}</a></td>
                  <td>
                    <span style={{ display: "inline-flex", alignItems: "center", gap: 6, fontWeight: 700, textTransform: "uppercase", fontSize: 12 }}>
                      <span style={{ width: 9, height: 9, borderRadius: 9, background: t.status_color || "#999" }} />
                      {t.status}
                    </span>
                  </td>
                  <td style={{ whiteSpace: "nowrap" }}>{when(t.date_created)}</td>
                  <td>
                    {canStart && (
                      <button type="button" className="tt-btn" disabled={!!busy} onClick={() => startTicket(t.id)} style={{ padding: "6px 12px", fontSize: 13 }}>
                        {busy === t.id ? "Starting..." : st === "ai failed" ? "Retry AI" : "Start AI"}
                      </button>
                    )}
                  </td>
                </tr>
              );
            })}
            {listing && listing.tasks.length === 0 && (
              <tr><td colSpan={4} style={{ color: "var(--tt-muted)" }}>No change tickets yet.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
