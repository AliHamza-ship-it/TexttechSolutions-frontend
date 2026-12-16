"use client";

import React, { Fragment, useCallback, useEffect, useMemo, useState } from "react";
import "@/styles/tt-email-logs.css";

type Attempt = { provider: string; status: string; reason: string; duration_ms?: number; at?: string };
type LogRow = {
  id?: string;
  recipient_email: string;
  subject: string;
  template_name: string;
  status: string;
  error_message?: string;
  provider?: string;
  fallback_used?: boolean;
  attempts?: Attempt[];
  created_at?: string;
};
type EmailStatus = {
  first_choice: string;
  fallback_enabled: boolean;
  order: string[];
  owner_email: string;
  resend: { configured: boolean; from_email: string; testing_sender: boolean };
  gmail: { configured: boolean; url_set: boolean; token_set: boolean };
  smtp: { configured: boolean; host: string; port: number; username: string; from_email: string };
};
type TestResult = { to: string; status: string; reason: string; provider: string; fallback_used: boolean; attempts: Attempt[] };

const NAME: Record<string, string> = { resend: "Resend", gmail: "Gmail relay", smtp: "SMTP" };
const label = (p?: string) => (p ? NAME[p] || p : "—");

function formatTime(iso?: string) {
  if (!iso) return "—";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleString(undefined, { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit", second: "2-digit" });
}

function rowBadge(l: LogRow) {
  if (l.status === "sent" && l.fallback_used) return <span className="tt-el__tag tt-el__tag--warn">Sent via fallback</span>;
  if (l.status === "sent") return <span className="tt-el__tag tt-el__tag--ok">Sent</span>;
  if (l.status === "queued") return <span className="tt-el__tag tt-el__tag--info">Not sent</span>;
  return <span className="tt-el__tag tt-el__tag--bad">Failed</span>;
}

function AttemptList({ attempts, fallbackReason }: { attempts?: Attempt[]; fallbackReason?: string }) {
  if (!attempts || attempts.length === 0) {
    return (
      <div className="tt-el__attempts">
        <div className="tt-el__attempt is-bad">
          <span className="tt-el__tag tt-el__tag--info">No attempt recorded</span>
          <span className="tt-el__why">{fallbackReason || "No email provider was configured, so nothing was sent."}</span>
        </div>
      </div>
    );
  }
  return (
    <div className="tt-el__attempts">
      {attempts.map((a, i) => (
        <div key={i} className={`tt-el__attempt ${a.status === "sent" ? "is-ok" : "is-bad"}`}>
          <span className={`tt-el__tag ${a.status === "sent" ? "tt-el__tag--ok" : "tt-el__tag--bad"}`}>
            {i + 1}. {label(a.provider)} {a.status === "sent" ? "delivered" : "failed"}
          </span>
          <span className="tt-el__time">
            {formatTime(a.at)}
            {typeof a.duration_ms === "number" ? ` · ${a.duration_ms} ms` : ""}
          </span>
          <span className="tt-el__why">{a.status === "sent" ? "Accepted by the provider." : a.reason || "No reason was returned."}</span>
        </div>
      ))}
    </div>
  );
}

export default function EmailLogsPanel() {
  const [rows, setRows] = useState<LogRow[]>([]);
  const [status, setStatus] = useState<EmailStatus | null>(null);
  const [filter, setFilter] = useState<"all" | "failed" | "sent">("all");
  const [open, setOpen] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [testing, setTesting] = useState("");
  const [result, setResult] = useState<TestResult | null>(null);
  const [testError, setTestError] = useState("");

  const load = useCallback(async () => {
    setLoadError("");
    try {
      const [logsRes, statusRes] = await Promise.all([
        fetch("/api/proxy/admin/email-logs?limit=300", { credentials: "include" }),
        fetch("/api/proxy/admin/email-status", { credentials: "include" }),
      ]);
      if (logsRes.ok) {
        const data = await logsRes.json();
        if (Array.isArray(data)) setRows(data);
      } else {
        setLoadError(`Could not load the email logs (HTTP ${logsRes.status}).`);
      }
      if (statusRes.ok) setStatus(await statusRes.json());
    } catch {
      setLoadError("Could not reach the server to load the email logs.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  async function sendTest(provider: "auto" | "resend" | "gmail" | "smtp") {
    setTesting(provider);
    setResult(null);
    setTestError("");
    try {
      const res = await fetch("/api/proxy/admin/email-test", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ provider }),
      });
      const d = await res.json().catch(() => ({}));
      if (!res.ok) setTestError(typeof d.detail === "string" ? d.detail : `The test could not be sent (HTTP ${res.status}).`);
      else setResult(d);
    } catch {
      setTestError("Could not reach the server to send the test email.");
    }
    setTesting("");
    await load();
  }

  const counts = useMemo(() => {
    const failed = rows.filter((r) => r.status === "failed").length;
    const sent = rows.filter((r) => r.status === "sent").length;
    const viaFallback = rows.filter((r) => r.status === "sent" && r.fallback_used).length;
    return { total: rows.length, sent, failed, viaFallback };
  }, [rows]);

  const visible = rows.filter((r) => (filter === "all" ? true : r.status === filter));

  return (
    <div className="tt-el">
      {status && (
        <div className="tt-el__grid">
          <div className="tt-el__card">
            <h3>How emails are sent</h3>
            <div className="tt-el__order">
              {status.order.length === 0 && <span className="tt-el__tag tt-el__tag--bad">Nothing configured</span>}
              {status.order.map((p, i) => (
                <Fragment key={p}>
                  {i > 0 && <span aria-hidden="true">→ if that fails →</span>}
                  <span className={`tt-el__tag ${i === 0 ? "tt-el__tag--ok" : "tt-el__tag--warn"}`}>
                    {i === 0 ? "First: " : "Fallback: "}
                    {label(p)}
                  </span>
                </Fragment>
              ))}
            </div>
            <p style={{ marginTop: 8 }}>
              Fallback is <b>{status.fallback_enabled ? "on" : "off"}</b> (EMAIL_FALLBACK). Owner copy of every form goes to{" "}
              <b>{status.owner_email || "— (set OWNER_EMAIL or an email SMTP_USERNAME)"}</b>.
            </p>
          </div>
          <div className="tt-el__card">
            <h3>
              Resend{" "}
              <span className={`tt-el__tag ${status.resend.configured ? "tt-el__tag--ok" : "tt-el__tag--bad"}`}>
                {status.resend.configured ? "API key set" : "No API key"}
              </span>
            </h3>
            <div className="tt-el__kv">
              <b>From</b>
              <span>{status.resend.from_email || "—"}</span>
            </div>
          </div>
          <div className="tt-el__card">
            <h3>
              Gmail relay{" "}
              <span className={`tt-el__tag ${status.gmail?.configured ? "tt-el__tag--ok" : "tt-el__tag--bad"}`}>
                {status.gmail?.configured ? "Configured" : "Not configured"}
              </span>
            </h3>
            <p>
              Sends from your own Gmail over HTTPS (no domain needed).
              {!status.gmail?.configured && " Set GMAIL_RELAY_URL and GMAIL_RELAY_TOKEN on the backend."}
            </p>
          </div>
          <div className="tt-el__card">
            <h3>
              SMTP{" "}
              <span className={`tt-el__tag ${status.smtp.configured ? "tt-el__tag--ok" : "tt-el__tag--bad"}`}>
                {status.smtp.configured ? "Configured" : "Not configured"}
              </span>
            </h3>
            <div className="tt-el__kv">
              <b>Server</b>
              <span>{status.smtp.host ? `${status.smtp.host}:${status.smtp.port}` : "—"}</span>
              <b>Login</b>
              <span>{status.smtp.username || "—"}</span>
              <b>From</b>
              <span>{status.smtp.from_email || "—"}</span>
            </div>
          </div>
        </div>
      )}

      {status?.resend.configured && status.resend.testing_sender && (
        <div className="tt-el__warn" role="alert">
          <b>Resend is using the test sender ({status.resend.from_email}).</b> Resend only delivers test-sender emails to the address that owns the
          Resend account. Either verify a domain you own in Resend and set <b>RESEND_FROM_EMAIL</b> to an address on it, or send through the
          Gmail relay, which needs no domain.
        </div>
      )}

      <div className="tt-el__stats">
        <div className="tt-el__stat"><small>Shown</small><strong>{counts.total}</strong></div>
        <div className="tt-el__stat"><small>Sent</small><strong>{counts.sent}</strong></div>
        <div className="tt-el__stat"><small>Failed</small><strong style={{ color: counts.failed ? "#B91C1C" : undefined }}>{counts.failed}</strong></div>
        <div className="tt-el__stat"><small>Via fallback</small><strong>{counts.viaFallback}</strong></div>
      </div>

      <div className="tt-el__bar">
        <button type="button" className="tt-el__btn tt-el__btn--primary" disabled={!!testing} onClick={() => sendTest("auto")}>
          {testing === "auto" ? "Sending…" : "Send test email"}
        </button>
        <button type="button" className="tt-el__btn" disabled={!!testing || !status?.resend.configured} onClick={() => sendTest("resend")}>
          {testing === "resend" ? "Sending…" : "Test Resend only"}
        </button>
        <button type="button" className="tt-el__btn" disabled={!!testing || !status?.gmail?.configured} onClick={() => sendTest("gmail")}>
          {testing === "gmail" ? "Sending…" : "Test Gmail relay only"}
        </button>
        <button type="button" className="tt-el__btn" disabled={!!testing || !status?.smtp.configured} onClick={() => sendTest("smtp")}>
          {testing === "smtp" ? "Sending…" : "Test SMTP only"}
        </button>
        <span className="tt-el__spacer" />
        {(["all", "failed", "sent"] as const).map((f) => (
          <button key={f} type="button" className={`tt-el__btn${filter === f ? " is-on" : ""}`} onClick={() => setFilter(f)}>
            {f === "all" ? "All" : f === "failed" ? "Failed" : "Sent"}
          </button>
        ))}
        <button type="button" className="tt-el__btn" onClick={() => load()}>Refresh</button>
      </div>

      {testError && <div className="tt-el__result is-bad">{testError}</div>}
      {result && (
        <div className={`tt-el__result ${result.status === "sent" ? "is-ok" : result.status === "failed" ? "is-bad" : ""}`}>
          <b>
            {result.status === "sent"
              ? `Test email sent to ${result.to} via ${label(result.provider)}${result.fallback_used ? " (fallback)" : ""}.`
              : result.status === "failed"
              ? `Test email to ${result.to} failed.`
              : `Test email was not sent: ${result.reason}`}
          </b>
          {result.attempts.length > 0 && <AttemptList attempts={result.attempts} />}
        </div>
      )}

      {loadError && <div className="tt-el__result is-bad">{loadError}</div>}

      <div className="tt-table-wrap">
        <table className="tt-table tt-el__table">
          <thead>
            <tr>
              <th>Time</th>
              <th>Recipient</th>
              <th>Subject</th>
              <th>Template</th>
              <th>Status</th>
              <th>Sent via</th>
              <th>Details</th>
            </tr>
          </thead>
          <tbody>
            {visible.map((l, idx) => {
              const key = l.id || `${l.created_at || ""}-${idx}`;
              const isOpen = open === key;
              return (
                <Fragment key={key}>
                  <tr>
                    <td data-label="Time" className="tt-el__time">{formatTime(l.created_at)}</td>
                    <td data-label="Recipient" className="tt-el__wrap">{l.recipient_email}</td>
                    <td data-label="Subject" className="tt-el__wrap">{l.subject}</td>
                    <td data-label="Template" className="tt-el__wrap">{l.template_name}</td>
                    <td data-label="Status">{rowBadge(l)}</td>
                    <td data-label="Sent via">
                      {l.status === "sent"
                        ? label(l.provider)
                        : l.attempts && l.attempts.length > 0
                        ? l.attempts.map((a) => label(a.provider)).join(" → ")
                        : "—"}
                    </td>
                    <td data-label="Details">
                      <button type="button" className="tt-el__btn" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : key)}>
                        {isOpen ? "Hide" : l.status === "sent" && !l.fallback_used ? "View" : "View reason"}
                      </button>
                    </td>
                  </tr>
                  {isOpen && (
                    <tr className="tt-el__detail">
                      <td colSpan={7}>
                        <AttemptList
                          attempts={l.attempts}
                          fallbackReason={l.error_message || (l.status === "queued" ? "No email provider is configured, so nothing was sent." : "")}
                        />
                      </td>
                    </tr>
                  )}
                </Fragment>
              );
            })}
          </tbody>
        </table>
        {!loading && visible.length === 0 && (
          <div className="tt-el__empty">{filter === "all" ? "No emails have been logged yet." : `No ${filter} emails in the log.`}</div>
        )}
        {loading && <div className="tt-el__empty">Loading email logs…</div>}
      </div>
    </div>
  );
}
