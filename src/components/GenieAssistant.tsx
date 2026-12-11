"use client";

import React, { useEffect, useRef, useState } from "react";

interface ChatMsg {
  role: "bot" | "user";
  html: string;
  showWa?: boolean;
}

const INITIAL_CHIPS = [
  "Our services",
  "Website development",
  "Language AI",
  "Products",
  "How to start a project",
];

const LOCAL_FALLBACK_KB: Array<{
  k: string[];
  a: string;
  c?: string[];
  wa?: boolean;
}> = [
  {
    k: ["hi", "hello", "hey", "salam", "salaam", "assalam", "aoa"],
    a: "<p>Hello, and welcome to Text Tech Ai innovations. I can answer questions about our services, products, prices and how to start a project. What would you like to know?</p>",
    c: ["Our services", "Website development", "Products", "Contact us"],
  },
  {
    k: ["service", "services", "offer", "automation", "chatbot", "voicebot"],
    a: "<p>We focus on four core areas:</p><ul><li><b>Digital Business Solutions:</b> Websites, online stores, landing pages and SEO setup</li><li><b>AI &amp; Business Automation:</b> WhatsApp automation, chatbots, voicebots and lead workflows</li><li><b>Language AI &amp; NLP:</b> Datasets, annotation and models for Sindhi, Urdu, Punjabi, Saraiki and Dhatki</li><li><b>Custom Software:</b> Operational dashboards and bespoke systems</li></ul><p><a href='/services/'>Explore all services</a></p>",
    c: ["Website development", "Language AI", "Products"],
  },
  {
    k: ["website", "web development", "portfolio", "store"],
    a: "<p>We design and build fast, mobile-first business websites, landing pages, online stores and custom web apps with technical SEO and WhatsApp lead routing.</p><p><a href='/services/web-development/'>View web development portfolio</a></p>",
    c: ["Pricing & quotes", "Start a project"],
    wa: true,
  },
  {
    k: ["language", "nlp", "sindhi", "urdu", "punjabi", "saraiki", "dhatki", "dataset"],
    a: "<p>We build datasets, corpora, annotation workflows, tokenizers and NLP benchmarks for Sindhi, Urdu, Punjabi, Saraiki and Dhatki — backed by open research on Hugging Face.</p><p><a href='/language-ai/'>Explore Language AI</a></p>",
    c: ["About Text Tech", "Contact us"],
    wa: true,
  },
  {
    k: ["product", "products", "petroa", "petroos", "martbook", "an1", "twinly", "extracto"],
    a: "<p>Our products include <b>PetroA</b> (petrol station management), <b>MartBook Ledger</b> (grocery POS &amp; double-entry accounting), <b>AN1 CRM</b>, <b>Twinly</b> (private beta), and <b>Extracto</b>.</p><p><a href='/products/'>Explore all products</a></p>",
    c: ["PetroA", "MartBook Ledger", "AN1 CRM"],
  },
  {
    k: ["price", "cost", "budget", "quote", "start", "project", "contact"],
    a: "<p>Share your project requirements on <a href='/start-a-project/'>Start a Project</a> or message us on WhatsApp at <b>+92 305 3492108</b> for a free scope and quote.</p>",
    c: ["Our services", "Products"],
    wa: true,
  },
];

function localGenieLookup(text: string): { reply_html: string; chips: string[]; show_whatsapp: boolean } {
  const clean = text.toLowerCase();
  for (const item of LOCAL_FALLBACK_KB) {
    if (item.k.some((kw) => clean.includes(kw))) {
      return {
        reply_html: item.a,
        chips: item.c || INITIAL_CHIPS,
        show_whatsapp: Boolean(item.wa),
      };
    }
  }
  return {
    reply_html:
      "<p>I can help with questions about Text Tech Ai innovations' services, software products, regional language AI, or starting a project. For specific project details, please chat with our team on WhatsApp.</p>",
    chips: INITIAL_CHIPS,
    show_whatsapp: true,
  };
}

export function GenieAssistant() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [chips, setChips] = useState<string[]>(INITIAL_CHIPS);
  const [messages, setMessages] = useState<ChatMsg[]>([
    {
      role: "bot",
      html: "<p>Hello. I am the Text Tech Ai innovations assistant. Ask me about our services, products, website development, language AI or how to get started.</p>",
    },
  ]);
  const [sending, setSending] = useState(false);
  const logRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (logRef.current) {
      logRef.current.scrollTop = logRef.current.scrollHeight;
    }
  }, [messages, open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  async function askQuestion(questionText: string) {
    const q = questionText.trim();
    if (!q || sending) return;

    const escaped = q.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c] || c));
    setMessages((prev) => [...prev, { role: "user", html: `<p>${escaped}</p>` }]);
    setInput("");
    setSending(true);

    try {
      const res = await fetch("/api/proxy/genie/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: q }),
      });
      if (res.ok) {
        const data = await res.json();
        setMessages((prev) => [
          ...prev,
          { role: "bot", html: data.reply_html, showWa: Boolean(data.show_whatsapp) },
        ]);
        if (Array.isArray(data.chips) && data.chips.length > 0) {
          setChips(data.chips);
        }
      } else {
        const fb = localGenieLookup(q);
        setMessages((prev) => [...prev, { role: "bot", html: fb.reply_html, showWa: fb.show_whatsapp }]);
        setChips(fb.chips);
      }
    } catch {
      const fb = localGenieLookup(q);
      setMessages((prev) => [...prev, { role: "bot", html: fb.reply_html, showWa: fb.show_whatsapp }]);
      setChips(fb.chips);
    } finally {
      setSending(false);
    }
  }

  return (
    <div id="ttb" className="ttb" data-open={open ? "1" : "0"} data-ready="1">
      <span className="ttb-puffs" aria-hidden="true" />
      <button
        type="button"
        className="ttb-fab"
        aria-controls="ttb-panel"
        aria-expanded={open}
        aria-label="Open the Text Tech assistant"
        onClick={() => setOpen((v) => !v)}
      >
        <span className="ttb-glow" aria-hidden="true" />
        <svg className="ttb-genie" viewBox="0 0 90 110" aria-hidden="true">
          <defs>
            <linearGradient id="ttbG1" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#7DB4FF" />
              <stop offset="1" stopColor="#2563EB" />
            </linearGradient>
            <linearGradient id="ttbG2" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#3B82F6" />
              <stop offset=".55" stopColor="#22D3EE" stopOpacity=".85" />
              <stop offset="1" stopColor="#22D3EE" stopOpacity=".05" />
            </linearGradient>
          </defs>
          <g className="g-body">
            <path
              className="g-tail"
              d="M29 57Q45 70 61 57Q63 76 51 86Q41 94 52 103Q37 101 35 90Q33 80 42 74Q33 70 29 57Z"
              fill="url(#ttbG2)"
            />
            <path d="M27 56Q29 43 45 43Q61 43 63 56Q57 65 45 65Q33 65 27 56Z" fill="url(#ttbG1)" />
            <path d="M33 51Q45 58 57 51" stroke="#22D3EE" strokeWidth="2.6" fill="none" strokeLinecap="round" />
            <path d="M30 49Q21 54 26 61" stroke="#4F8DF5" strokeWidth="5.2" strokeLinecap="round" fill="none" />
            <g className="g-arm">
              <path d="M60 49Q70 49 72 40" stroke="#4F8DF5" strokeWidth="5.2" strokeLinecap="round" fill="none" />
              <circle cx="72.5" cy="38" r="3.8" fill="#A5C8FF" />
            </g>
            <circle cx="45" cy="29" r="14" fill="url(#ttbG1)" />
            <path d="M30.5 24Q33 10 45 10Q57 10 59.5 24Q45 19 30.5 24Z" fill="#0B1220" />
            <path d="M31 24Q45 19 59 24" stroke="#22D3EE" strokeWidth="2" fill="none" />
            <rect x="42" y="13" width="6" height="6" rx="1.2" fill="#22D3EE" />
            <g className="g-eyes">
              <ellipse cx="40" cy="30" rx="2.3" ry="2.9" fill="#fff" />
              <ellipse cx="50" cy="30" rx="2.3" ry="2.9" fill="#fff" />
              <circle cx="40.6" cy="30.6" r="1.25" fill="#0B1220" />
              <circle cx="50.6" cy="30.6" r="1.25" fill="#0B1220" />
            </g>
            <path d="M41 36.5Q45 39.5 49 36.5" stroke="#0B1220" strokeWidth="1.6" fill="none" strokeLinecap="round" />
          </g>
          <g className="g-spark">
            <path d="M14 30l1.6 3.4 3.4 1.6-3.4 1.6L14 40l-1.6-3.4L9 35l3.4-1.6z" fill="#A5F3FC" />
            <path d="M76 66l1 2 2 1-2 1-1 2-1-2-2-1 2-1z" fill="#A5F3FC" />
          </g>
        </svg>
        <span className="ttb-tip">Ask the Text Tech genie</span>
      </button>

      <section
        id="ttb-panel"
        className="ttb-panel"
        role="dialog"
        aria-modal="false"
        aria-labelledby="ttb-title"
        hidden={!open}
      >
        <span className="ttb-liquid" aria-hidden="true">
          <i />
          <i />
          <i />
          <b />
          <b />
          <b />
          <b />
        </span>
        <header className="ttb-head">
          <span className="ttb-logo" aria-hidden="true">
            TT
          </span>
          <div>
            <p id="ttb-title" className="ttb-h">
              Text Tech Genie
            </p>
            <p>
              <i />
              Ask about our services and products
            </p>
          </div>
          <button
            type="button"
            className="ttb-x"
            aria-label="Close assistant"
            onClick={() => setOpen(false)}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        </header>

        <div className="ttb-log" ref={logRef} role="log" aria-live="polite" aria-relevant="additions">
          {messages.map((m, idx) => (
            <div key={idx} className={`ttb-m ttb-m--${m.role === "user" ? "u" : "b"}`}>
              <div className="ttb-bub" dangerouslySetInnerHTML={{ __html: m.html }} />
              {m.showWa && (
                <a
                  className="ttb-wa"
                  href="https://wa.me/923053492108"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Chat on WhatsApp
                </a>
              )}
            </div>
          ))}
        </div>

        <div className="ttb-chips" aria-label="Suggested questions">
          {chips.map((c) => (
            <button key={c} type="button" onClick={() => askQuestion(c)}>
              {c}
            </button>
          ))}
        </div>

        <form
          className="ttb-form"
          autoComplete="off"
          onSubmit={(e) => {
            e.preventDefault();
            askQuestion(input);
          }}
        >
          <label htmlFor="ttb-in" className="ttb-sr">
            Type your question
          </label>
          <input
            id="ttb-in"
            type="text"
            maxLength={200}
            placeholder="Ask the genie..."
            enterKeyHint="send"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button type="submit" aria-label="Send" disabled={sending}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M22 2 11 13" />
              <path d="M22 2 15 22l-4-9-9-4z" />
            </svg>
          </button>
        </form>

        <p className="ttb-foot">
          Automated answers.{" "}
          <a href="https://wa.me/923053492108" target="_blank" rel="noopener noreferrer">
            Talk to a person on WhatsApp
          </a>
        </p>
      </section>
    </div>
  );
}
