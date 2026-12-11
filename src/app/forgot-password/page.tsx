"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { forgotPasswordSchema } from "@/lib/validators";

type ForgotInput = z.infer<typeof forgotPasswordSchema>;

export default function ForgotPasswordPage() {
  const [doneMsg, setDoneMsg] = useState("");
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ForgotInput>({
    resolver: zodResolver(forgotPasswordSchema),
  });

  async function onSubmit(values: ForgotInput) {
    const res = await fetch("/api/auth/forgot-password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
    });
    const data = await res.json().catch(() => ({}));
    setDoneMsg(
      data.message ||
        "If an account exists for that email, password reset instructions have been sent."
    );
  }

  return (
    <main id="content" className="tt-auth-wrap">
      <div className="tt-auth-card">
        <h1>Reset your password</h1>
        <p className="tt-auth-sub">
          Enter the email address you registered with and we will send a recovery link.
        </p>

        {doneMsg && <div className="tt-alert tt-alert--ok">{doneMsg}</div>}

        <form onSubmit={handleSubmit(onSubmit)} className="tt-fgrid" noValidate>
          <div className="tt-field">
            <label htmlFor="fp-email">Email address</label>
            <input id="fp-email" type="email" {...register("email")} />
            {errors.email && <span className="tt-err">{errors.email.message}</span>}
          </div>

          <button type="submit" className="tt-btn tt-btn-full" disabled={isSubmitting}>
            {isSubmitting ? "Sending..." : "Send Reset Link"}
          </button>
        </form>

        <p style={{ marginTop: 18, textAlign: "center", fontSize: 14 }}>
          <Link href="/login/" style={{ color: "var(--tt-primary)", fontWeight: 600 }}>
            Back to Sign In
          </Link>
        </p>
      </div>
    </main>
  );
}
