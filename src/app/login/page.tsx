"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { loginSchema } from "@/lib/validators";
import { useAuth } from "@/lib/auth-context";

type LoginInput = z.infer<typeof loginSchema>;

export default function LoginPage() {
  const router = useRouter();
  const { setUserImmediate, refetchUser } = useAuth();
  const [errorMsg, setErrorMsg] = useState("");
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
  });

  async function onSubmit(values: LoginInput) {
    setErrorMsg("");
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify(values),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      setErrorMsg(data.detail || "Invalid email or password.");
      return;
    }
    if (data.user) {
      setUserImmediate(data.user);
      router.push(data.user.role === "admin" ? "/admin/" : "/account/");
    } else {
      await refetchUser();
      router.push("/account/");
    }
  }

  return (
    <main id="content" className="tt-auth-wrap">
      <div className="tt-auth-card">
        <div className="tt-auth-switch" role="tablist" aria-label="Authentication mode">
          <Link href="/login/" className="is-active" aria-current="page">Sign In</Link>
          <Link href="/register/">Create Account</Link>
        </div>
        <p className="tt-eb" style={{ color: "var(--tt-primary)", marginBottom: 8 }}>Client Portal</p>
        <h1>Sign in to your account</h1>
        <p className="tt-auth-sub">
          Track project enquiries, manage your contact profile, or access administrator tools.
        </p>

        {errorMsg && <div className="tt-alert tt-alert--err">{errorMsg}</div>}

        <form onSubmit={handleSubmit(onSubmit)} className="tt-fgrid" noValidate>
          <div className="tt-field">
            <label htmlFor="login-email">Email address</label>
            <input id="login-email" type="email" autoComplete="email" {...register("email")} />
            {errors.email && <span className="tt-err">{errors.email.message}</span>}
          </div>

          <div className="tt-field">
            <label htmlFor="login-password">Password</label>
            <input id="login-password" type="password" autoComplete="current-password" {...register("password")} />
            {errors.password && <span className="tt-err">{errors.password.message}</span>}
          </div>

          <div style={{ textAlign: "right", fontSize: 13.5 }}>
            <Link href="/forgot-password/" style={{ color: "var(--tt-primary)", fontWeight: 600 }}>
              Forgot password?
            </Link>
          </div>

          <button type="submit" className="tt-btn tt-btn-full" disabled={isSubmitting}>
            {isSubmitting ? "Signing in..." : "Sign In"}
          </button>
        </form>

        <p style={{ marginTop: 20, fontSize: 14, color: "var(--tt-muted)", textAlign: "center" }}>
          New to Text Tech Ai innovations?{" "}
          <Link href="/register/" style={{ color: "var(--tt-primary)", fontWeight: 600 }}>
            Create an account
          </Link>
        </p>
      </div>
    </main>
  );
}
