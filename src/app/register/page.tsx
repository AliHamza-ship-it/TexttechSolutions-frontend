"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { registerSchema } from "@/lib/validators";

type RegisterInput = z.infer<typeof registerSchema>;

export default function RegisterPage() {
  const [status, setStatus] = useState<{ ok: boolean; text: string } | null>(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<RegisterInput>({
    resolver: zodResolver(registerSchema),
  });

  async function onSubmit(values: RegisterInput) {
    setStatus(null);
    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      setStatus({ ok: false, text: data.detail || "Registration failed." });
      return;
    }
    setStatus({
      ok: true,
      text: data.message || "Account created! Please check your email and verify your address before signing in.",
    });
    reset();
  }

  return (
    <main id="content" className="tt-auth-wrap">
      <div className="tt-auth-card">
        <div className="tt-auth-switch" role="tablist" aria-label="Authentication mode">
          <Link href="/login/">Sign In</Link>
          <Link href="/register/" className="is-active" aria-current="page">Create Account</Link>
        </div>
        <p className="tt-eb" style={{ color: "var(--tt-primary)", marginBottom: 8 }}>Create Account</p>
        <h1>Join the Text Tech portal</h1>
        <p className="tt-auth-sub">
          Register to keep your enquiries, project references, and product early-access requests in one place.
        </p>

        {status && (
          <div className={`tt-alert ${status.ok ? "tt-alert--ok" : "tt-alert--err"}`}>{status.text}</div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="tt-fgrid" noValidate>
          <div className="tt-field">
            <label htmlFor="reg-name">Full name</label>
            <input id="reg-name" type="text" autoComplete="name" {...register("full_name")} />
            {errors.full_name && <span className="tt-err">{errors.full_name.message}</span>}
          </div>

          <div className="tt-field">
            <label htmlFor="reg-email">Email address</label>
            <input id="reg-email" type="email" autoComplete="email" {...register("email")} />
            {errors.email && <span className="tt-err">{errors.email.message}</span>}
          </div>

          <div className="tt-field">
            <label htmlFor="reg-pass">Password (8+ characters)</label>
            <input id="reg-pass" type="password" autoComplete="new-password" {...register("password")} />
            {errors.password && <span className="tt-err">{errors.password.message}</span>}
          </div>

          <div className="tt-field">
            <label htmlFor="reg-cpass">Confirm password</label>
            <input id="reg-cpass" type="password" autoComplete="new-password" {...register("confirm_password")} />
            {errors.confirm_password && <span className="tt-err">{errors.confirm_password.message}</span>}
          </div>

          <button type="submit" className="tt-btn tt-btn-full" disabled={isSubmitting}>
            {isSubmitting ? "Creating account..." : "Create Account"}
          </button>
        </form>

        <p style={{ marginTop: 20, fontSize: 14, color: "var(--tt-muted)", textAlign: "center" }}>
          Already have an account?{" "}
          <Link href="/login/" style={{ color: "var(--tt-primary)", fontWeight: 600 }}>
            Sign in
          </Link>
        </p>
      </div>
    </main>
  );
}
