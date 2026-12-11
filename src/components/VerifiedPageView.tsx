"use client";

import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useRouter } from "next/navigation";
import { renderHeroArtSvg, TT_ICONS, WD_THEMES } from "@/lib/icons";
import verifiedPages from "@/data/verified-pages.json";
import {
  ContactForm,
  FeedbackForm,
  ProductWaitlistForm,
  ProjectForm,
} from "./Forms";

type PageSlug = keyof typeof verifiedPages;

const HERO_ART_MAP: Partial<Record<PageSlug, string>> = {
  services: "services",
  products: "products",
  industries: "industries",
  about: "about",
  contact: "contact",
  "start-a-project": "start",
};

export function VerifiedPageView({ slug }: { slug: PageSlug }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const [formHost, setFormHost] = useState<{
    el: Element;
    kind: string;
  } | null>(null);

  const html = verifiedPages[slug] || "";

  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;

    // 1. Hydrate all <i data-i="..."> placeholders with exact original SVG stroke icons
    root.querySelectorAll("i[data-i]").forEach((el) => {
      const name = el.getAttribute("data-i") || "";
      if (TT_ICONS[name]) {
        el.outerHTML = `<svg class="tt-svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${TT_ICONS[name]}</svg>`;
      }
    });

    // 2. Inject secondary page hero animated SVGs (.tt-ha)
    const artKey = HERO_ART_MAP[slug];
    if (artKey) {
      const hero = root.querySelector(".tt-page-hero");
      const svgMarkup = renderHeroArtSvg(artKey);
      if (hero && svgMarkup && !hero.querySelector(".tt-ha")) {
        const host = hero.querySelector(":scope > .e-con-inner, :scope > .tt-raw__in") || hero;
        host.classList.add("tt-ha-host");
        if (getComputedStyle(host).position === "static") {
          (host as HTMLElement).style.position = "relative";
        }
        const div = document.createElement("div");
        div.className = `tt-ha tt-ha--${artKey}`;
        div.setAttribute("aria-hidden", "true");
        div.innerHTML = svgMarkup;
        host.appendChild(div);
      }
    }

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

    // 3b. Inject kinetic marquee band (.tt-mq) right after home statband (matching live site)
    if (slug === "home") {
      const stat = root.querySelector(".elementor-10 > .tt-statband");
      if (stat && (!stat.nextElementSibling || !stat.nextElementSibling.classList.contains("tt-mq"))) {
        const words = ["Websites", "AI Automation", "Language AI", "Custom Software", "WhatsApp Bots", "E-commerce"];
        const makeRow = (alt: boolean) => {
          let h = "";
          for (let n = 0; n < 2; n++) {
            h +=
              "<span>" +
              words.map((w, i) => `${i % 2 ? `<b>${w}</b>` : w}<i>&#10022;</i>`).join("") +
              "</span>";
          }
          return `<div class="tt-mq-row${alt ? " alt" : ""}">${h}</div>`;
        };
        const mq = document.createElement("div");
        mq.className = "tt-mq tt-lite";
        mq.setAttribute("aria-hidden", "true");
        mq.innerHTML = makeRow(false) + makeRow(true);
        stat.parentNode?.insertBefore(mq, stat.nextSibling);
      }
    }

    // 4. Scroll-reveal choreography
    root.querySelectorAll(".tt-hero .tt-reveal, .tt-hero .tt-stagger, .tt-page-hero .tt-reveal, .tt-page-hero .tt-stagger").forEach((el) => {
      el.classList.add("tt-in", "tt-settled");
    });
    const revealEls = root.querySelectorAll(".tt-reveal, .tt-stagger");
    root.querySelectorAll(".tt-stagger").forEach((g) => {
      Array.from(g.children).forEach((c, i) => {
        (c as HTMLElement).style.transitionDelay = `${Math.min(i, 5) * 80}ms`;
      });
    });

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("tt-in", "tt-settled");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.05 }
    );
    revealEls.forEach((el) => io.observe(el));

    // 5. Intercept internal anchor clicks for instant Next.js SPA navigation
    const onLinkClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest("a[href]") as HTMLAnchorElement | null;
      if (!a || a.target === "_blank" || a.hasAttribute("download")) return;
      const href = a.getAttribute("href") || "";
      if (href.startsWith("/") && !href.startsWith("//")) {
        e.preventDefault();
        router.push(href);
      }
    };
    root.addEventListener("click", onLinkClick);

    // 6. Locate form portal host if page includes an interactive form slot
    const slot = root.querySelector("[data-tt-form-slot]");
    if (slot) {
      setFormHost({ el: slot, kind: slot.getAttribute("data-tt-form-slot") || "" });
    } else {
      setFormHost(null);
    }

    return () => {
      io.disconnect();
      root.removeEventListener("click", onLinkClick);
    };
  }, [slug, router]);

  function renderFormSlot() {
    if (!formHost) return null;
    if (formHost.kind === "CONTACT") return createPortal(<ContactForm sourcePage="/contact/" />, formHost.el);
    if (formHost.kind === "WEB_CONTACT") return createPortal(<ContactForm sourcePage="/services/web-development/" />, formHost.el);
    if (formHost.kind === "PROJECT") return createPortal(<ProjectForm />, formHost.el);
    if (formHost.kind === "FEEDBACK") return createPortal(<FeedbackForm />, formHost.el);
    if (formHost.kind === "AN1_WAITLIST") return createPortal(<ProductWaitlistForm productSlug="an1-crm" />, formHost.el);
    if (formHost.kind === "TWINLY_WAITLIST") return createPortal(<ProductWaitlistForm productSlug="twinly" />, formHost.el);
    return null;
  }

  return (
    <main id="content">
      <div ref={containerRef} dangerouslySetInnerHTML={{ __html: html }} />
      {renderFormSlot()}
    </main>
  );
}
