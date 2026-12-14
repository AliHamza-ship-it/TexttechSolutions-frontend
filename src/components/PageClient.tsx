"use client";

import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { TT_ICONS, WD_THEMES } from "@/lib/icons";
import { ContactForm, FeedbackForm, ProductWaitlistForm, ProjectForm } from "./Forms";

/** Client-only extras for a page: web-dev portfolio mockups/filters and live form slots. */
export function PageClient({ slug }: { slug: string }) {
  const [formHost, setFormHost] = useState<{ el: Element; kind: string } | null>(null);

  useEffect(() => {
    const root = document.getElementById("tt-page");
    if (!root) return;

    // 3. Hydrate web-development portfolio mockups (.wd .ms) and interactive filter/showreel
    if (slug === "services-web-development") {
      root.querySelectorAll(".wd .ms").forEach((m) => {
        const st = m.getAttribute("style") || "";
        const k = (st.match(/--m1:(#[0-9A-Fa-f]{6})/) || [])[1] || "#0B1220";
        const t = WD_THEMES[k] || WD_THEMES["#0B1220"];
        (["bg", "nb", "fg", "mu", "ac", "on", "cd", "ln", "ln2", "gr"] as const).forEach((p) => {
          (m as HTMLElement).style.setProperty(`--${p}`, t[p]);
        });
        (m as HTMLElement).style.background = t.bg;
        m.classList.add("mk");
        m.setAttribute("aria-hidden", "true");
        const esc = (s: string) =>
          String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c] || c));
        m.innerHTML =
          `<div class="mn"><span class="lg"><i></i>${esc(t.n)}</span><span class="nl">${t.nav.map((x) => `<span>${esc(x)}</span>`).join("")}</span><span class="nb">${esc(t.cta)}</span></div>` +
          `<div class="hc"><div class="ey">${esc(t.ey)}</div><div class="hh">${esc(t.h)}</div><div class="hs">${esc(t.s)}</div><div class="bt"><span>${esc(t.b[0])}</span><span>${esc(t.b[1])}</span></div></div>` +
          `<div class="vi"><svg viewBox="0 0 24 24">${TT_ICONS[t.ic] || ""}</svg></div>` +
          `<div class="fc"><b></b><span>${esc(t.f[0])}${t.f[1] ? `<small>${esc(t.f[1])}</small>` : ""}</span></div>` +
          `<div class="cr">${t.c.map((x) => `<div><i></i><span>${esc(x)}</span></div>`).join("")}</div>`;
      });

      const filterBtns = root.querySelectorAll(".wd .filters button");
      const cards = root.querySelectorAll(".wd .pj");
      filterBtns.forEach((b) => {
        b.addEventListener("click", () => {
          const f = b.getAttribute("data-f") || "all";
          filterBtns.forEach((x) => x.setAttribute("aria-pressed", x === b ? "true" : "false"));
          cards.forEach((c) => {
            c.classList.toggle("hide", f !== "all" && ` ${c.getAttribute("data-c") || ""} `.indexOf(` ${f} `) < 0);
          });
        });
      });

      const box = root.querySelector("#wd-reel-box");
      if (box) {
        const slides = box.querySelectorAll(".slide");
        let idx = 0;
        const tEl = root.querySelector("#wd-reel-t");
        const dEl = root.querySelector("#wd-reel-d");
        const kEl = root.querySelector("#wd-reel-k");
        const cntEl = box.querySelector(".cnt");
        const show = (n: number) => {
          idx = (n + slides.length) % slides.length;
          slides.forEach((s, j) => s.classList.toggle("on", j === idx));
          const s = slides[idx];
          if (tEl) tEl.textContent = s.getAttribute("data-t");
          if (dEl) dEl.textContent = s.getAttribute("data-d");
          if (kEl) {
            kEl.innerHTML = "";
            (s.getAttribute("data-k") || "").split(",").forEach((x) => {
              const li = document.createElement("li");
              li.textContent = x;
              kEl.appendChild(li);
            });
          }
          if (cntEl) cntEl.innerHTML = `<b>${(`0${idx + 1}`).slice(-2)}</b> / ${(`0${slides.length}`).slice(-2)}`;
        };
        box.querySelectorAll(".rc button").forEach((b) => {
          b.addEventListener("click", () => {
            show(idx + parseInt(b.getAttribute("data-dir") || "1", 10));
          });
        });
      }
    }

    // 6. Locate form portal host if page includes an interactive form slot
    const slot = root.querySelector("[data-tt-form-slot]");
    if (slot) {
      setFormHost({ el: slot, kind: slot.getAttribute("data-tt-form-slot") || "" });
    } else {
      setFormHost(null);
    }

    return () => {
      setFormHost(null);
    };
  }, [slug]);

  if (!formHost) return null;
  const { el, kind } = formHost;
  if (kind === "CONTACT") return createPortal(<ContactForm sourcePage="/contact/" />, el);
  if (kind === "WEB_CONTACT") return createPortal(<ContactForm sourcePage="/services/web-development/" />, el);
  if (kind === "PROJECT") return createPortal(<ProjectForm />, el);
  if (kind === "FEEDBACK") return createPortal(<FeedbackForm />, el);
  if (kind === "AN1_WAITLIST") return createPortal(<ProductWaitlistForm productSlug="an1-crm" />, el);
  if (kind === "TWINLY_WAITLIST") return createPortal(<ProductWaitlistForm productSlug="twinly" />, el);
  return null;
}
