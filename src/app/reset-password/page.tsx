"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { resetPasswordSchema } from "@/lib/validators";

type ResetInput = z.infer<typeof resetPasswordSchema>;

export default function ResetPasswordPage() {
  const [recoveryToken, setRecoveryToken] = useState("");
  const [status, setStatus] = useState<{ ok: boolean; text: string } | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ResetInput>({
    resolver: zodResolver(resetPasswordSchema),
  });

  useEffect(() => {
    const hashParams = new URLSearchParams(window.location.hash.replace(/^#/, ""));
    const searchParams = new URLSearchParams(window.location.search);
    const token = hashParams.get("access_token") || searchParams.get("access_token") || "";
    const linkError = hashParams.get("error_description") || searchParams.get("error_description") || "";
    if (linkError) {
      setStatus({ ok: false, text: "This reset link has expired or was already used. Request a new one from 'Forgot password'." });
    }
    setRecoveryToken(token);
    if (token) window.history.replaceState(null, "", window.location.pathname);
  }, []);

  async function onSubmit(values: ResetInput) {
    setStatus(null);
    if (!recoveryToken) {
      setStatus({ ok: false, text: "Recovery token missing. Open this page from your password reset email." });
      return;
    }
    const res = await fetch("/api/auth/reset-password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        access_token: recoveryToken,
        new_password: values.new_password,
        confirm_password: values.confirm_password,
      }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      setStatus({ ok: false, text: data.detail || "Unable to update password." });
      return;
    }
    setStatus({ ok: true, text: data.message || "Password updated. Please sign in." });
  }

  return (
    <main id="content" className="tt-auth-wrap">
      <div className="tt-auth-card">
        <h1>Choose a new password</h1>
        <p className="tt-auth-sub">Enter your new account password below.</p>

        {!recoveryToken && (
          <div className="tt-alert tt-alert--info">
            Waiting for a valid recovery token from your password reset email link.
          </div>
        )}
        {status && (
          <div className={`tt-alert ${status.ok ? "tt-alert--ok" : "tt-alert--err"}`}>{status.text}</div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="tt-fgrid" noValidate>
          <div className="tt-field">
            <label htmlFor="rp-new">New password</label>
            <input id="rp-new" type="password" {...register("new_password")} />
            {errors.new_password && <span className="tt-err">{errors.new_password.message}</span>}
          </div>
          <div className="tt-field">
            <label htmlFor="rp-cnew">Confirm new password</label>
            <input id="rp-cnew" type="password" {...register("confirm_password")} />
            {errors.confirm_password && <span className="tt-err">{errors.confirm_password.message}</span>}
          </div>
          <button type="submit" className="tt-btn tt-btn-full" disabled={isSubmitting}>
            {isSubmitting ? "Updating..." : "Save New Password"}
          </button>
        </form>

        <p style={{ marginTop: 18, textAlign: "center", fontSize: 14 }}>
          <Link href="/login/" style={{ color: "var(--tt-primary)", fontWeight: 600 }}>
            Proceed to Sign In
          </Link>
        </p>
      </div>
    </main>
  );
}
