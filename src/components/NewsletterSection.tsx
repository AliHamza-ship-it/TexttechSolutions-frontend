"use client";

import React, { useState } from "react";

export function NewsletterSection() {
  const [firstName, setFirstName] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "ok" | "err">("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim()) {
      setStatus("err");
      setMessage("Please enter your email address.");
      return;
    }
    setStatus("loading");
    setMessage("");
    try {
      const res = await fetch("/api/proxy/newsletter/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ first_name: firstName, email }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus("err");
        setMessage(data.detail || "Unable to subscribe right now.");
      } else {
        setStatus("ok");
        setMessage(data.message || "Please check your inbox to confirm your subscription.");
        setFirstName("");
        setEmail("");
      }
    } catch {
      setStatus("err");
      setMessage("Network error. Please try again.");
    }
  }

  return (
    <section className="tt-news" aria-labelledby="tt-news-h">
      <div className="tt-news__in">
        <div className="tt-news__box tt-reveal tt-in">
          <div className="tt-news__copy">
            <p className="tt-news__eb">Newsletter</p>
            <h2 id="tt-news-h">Join the Text Tech Ai innovations community</h2>
            <p className="tt-news__ld">
              Be the first to hear about new product launches, research insights from our language
              AI work, and new articles on the blog.
            </p>
            <ul className="tt-news__pts">
              <li>Product launches</li>
              <li>Research insights</li>
              <li>New blog posts</li>
            </ul>
          </div>

          <div className="tt-news__form">
            <form onSubmit={onSubmit} className="frm-fluent-form" noValidate>
              <div className="ff-el-group">
                <div className="ff-el-input--label">
                  <label htmlFor="tt-news-fname">First name</label>
                </div>
                <div className="ff-el-input--content">
                  <input
                    id="tt-news-fname"
                    type="text"
                    className="ff-el-form-control"
                    placeholder="Your first name"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                  />
                </div>
              </div>

              <div className="ff-el-group" style={{ marginTop: 12 }}>
                <div className="ff-el-input--label ff-el-is-required">
                  <label htmlFor="tt-news-email">Email address</label>
                </div>
                <div className="ff-el-input--content">
                  <input
                    id="tt-news-email"
                    type="email"
                    className="ff-el-form-control"
                    placeholder="Your email address"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
              </div>

              <div className="ff-el-group ff_submit_btn_wrapper" style={{ marginTop: 14 }}>
                <button
                  type="submit"
                  className="ff-btn ff-btn-submit"
                  disabled={status === "loading"}
                  style={{ backgroundColor: "#2563EB", color: "#fff" }}
                >
                  {status === "loading" ? "Subscribing..." : "Subscribe"}
                </button>
              </div>

              {message && (
                <p
                  className={`tt-alert ${status === "ok" ? "tt-alert--ok" : "tt-alert--err"}`}
                  style={{ marginTop: 12 }}
                >
                  {message}
                </p>
              )}
            </form>
            <p className="tt-news__fine">
              Occasional emails only, no spam. We will ask you to confirm by email, and you can
              unsubscribe at any time.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
