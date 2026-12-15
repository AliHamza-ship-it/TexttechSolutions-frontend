"use client";

import { useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import { HeroOrbit } from "./HeroOrbit";

const LOGO_PATH =
  "M19.3 47.9C16.5 47.6 14.2 45.7 13.2 42.8C12.9 42.1 12.9 42.1 12.9 26L12.8 9.9L6.7 9.9C1.4 9.8 0.6 9.8 0.4 9.6C0.1 9.3 0.1 0.6 0.4 0.3C0.7 0.1 1 0.1 20.6 0.1L40.4 0.1L40.8 0.4C41.4 0.9 41.5 1 41.5 4.4C41.5 7.9 41.4 8.2 40.7 9.2C40.1 9.9 40.5 9.9 32 9.9L24.2 9.9L23.9 10.1C23.7 10.3 23.5 10.5 23.4 10.6C23.4 10.8 23.3 16.2 23.3 29.3C23.3 40.6 23.2 47.7 23.1 47.8C23 47.9 20.3 48 19.3 47.9ZM36.5 47.7C36.4 47.6 36.1 47.5 35.9 47.4C35.2 47.1 34.1 46.2 33.4 45.4C32.6 44.5 32.3 43.7 32.2 42.8C32.1 42.4 32 42 32 41.9C31.8 41.6 31.8 14.7 32 14.3C32.3 13.4 32.4 13.4 37.1 13.4C41.7 13.4 42 13.5 42.3 14.1C42.4 14.6 42.3 47.5 42.1 47.7C41.9 48 37 48 36.5 47.7Z";

const FIRST_MIN_MS = 1150; // logo is always visible at least this long on a fresh load
const FIRST_MAX_MS = 3000;
const LEAVE_MS = 420; // veil slides in
const ENTER_HOLD_MS = 520; // logo shown on the new page before the veil lifts
const LIFT_MS = 750; // veil slide-out duration + safety

function whenFontsAndPaint(cb: () => void) {
  requestAnimationFrame(() => requestAnimationFrame(cb));
}

/**
 * Page chrome: logo-reveal veil (first load + every page change), the scroll progress
 * line above the navbar, and the scroll-reveal choreography (fade-ups, word-by-word
 * headings, counters). CSS for all states lives in tt-design-system.css / tt-motion.css.
 */
export function PageChrome() {
  const pathname = usePathname();
  const router = useRouter();
  const barRef = useRef<HTMLDivElement>(null);
  const state = useRef({ first: true, leaving: false, io: null as IntersectionObserver | null, timers: [] as number[] });

  const root = () => document.documentElement;
  const later = (fn: () => void, ms: number) => {
    const id = window.setTimeout(fn, ms);
    state.current.timers.push(id);
  };

  /* ---------- scroll reveal choreography ---------- */
  function splitHeading(wrap: HTMLElement) {
    const h = wrap.querySelector<HTMLElement>("h1,h2,h3");
    if (!h || h.dataset.ttSplit) return;
    h.dataset.ttSplit = "1";
    const label = h.textContent || "";
    let i = 0;
    const walk = (node: Node) => {
      Array.from(node.childNodes).forEach((n) => {
        if (n.nodeType === 3) {
          const parts = (n.textContent || "").split(/(\s+)/);
          const frag = document.createDocumentFragment();
          parts.forEach((p) => {
            if (!p) return;
            if (/^\s+$/.test(p)) {
              frag.appendChild(document.createTextNode(" "));
            } else {
              const wm = document.createElement("span");
              wm.className = "tt-wm";
              wm.setAttribute("aria-hidden", "true");
              const wi = document.createElement("span");
              wi.className = "tt-wi";
              wi.style.setProperty("--i", String(i++));
              wi.textContent = p;
              wm.appendChild(wi);
              frag.appendChild(wm);
            }
          });
          n.parentNode?.replaceChild(frag, n);
        } else if (n.nodeType === 1 && (n as HTMLElement).tagName !== "BR") {
          walk(n);
        }
      });
    };
    walk(h);
    h.setAttribute("aria-label", label);
    wrap.classList.add("tt-sw");
  }

  function countUp(el: HTMLElement) {
    if (el.dataset.ttCounted) return;
    el.dataset.ttCounted = "1";
    const target = parseFloat(el.getAttribute("data-tt-count") || "0");
    const suffix = el.getAttribute("data-tt-suffix") || "";
    const t0 = performance.now();
    const dur = 1500;
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / dur);
      const e = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * e) + (p >= 1 ? suffix : "");
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  function initMotion() {
    state.current.io?.disconnect();
    const els = Array.from(document.querySelectorAll<HTMLElement>("#tt-page .tt-reveal, #tt-page .tt-stagger, .tt-auth-card, .tt-prose"));
    els.forEach((el) => {
      if (el.classList.contains("tt-reveal") && el.querySelector(":scope > h1, :scope > h2, :scope > h3")) splitHeading(el);
      if (el.classList.contains("tt-stagger")) {
        Array.from(el.children).forEach((c, i) => {
          (c as HTMLElement).style.transitionDelay = `${Math.min(i, 7) * 90}ms`;
        });
      }
    });
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const el = entry.target as HTMLElement;
          if (entry.isIntersecting) {
            el.classList.add("tt-in");
            el.querySelectorAll<HTMLElement>("[data-tt-count]").forEach(countUp);
            if (el.matches("[data-tt-count]")) countUp(el);
            window.setTimeout(() => {
              if (!el.classList.contains("tt-in")) return;
              el.classList.add("tt-settled");
              if (el.classList.contains("tt-stagger")) {
                Array.from(el.children).forEach((c) => ((c as HTMLElement).style.transitionDelay = ""));
              }
            }, 1400);
          } else if (entry.boundingClientRect.top > 0) {
            // scrolled back up past it: re-arm so it fades in again on the way down
            el.classList.remove("tt-in", "tt-settled");
            if (el.classList.contains("tt-stagger")) {
              Array.from(el.children).forEach((c, i) => {
                (c as HTMLElement).style.transitionDelay = `${Math.min(i, 7) * 90}ms`;
              });
            }
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    els.forEach((el) => io.observe(el));
    document.querySelectorAll<HTMLElement>("#tt-page [data-tt-count]").forEach((el) => io.observe(el));
    state.current.io = io;
  }

  /* ---------- veil state machine ---------- */
  function revealPage() {
    initMotion();
    window.dispatchEvent(new Event("tt:ready"));
    const hash = window.location.hash;
    if (hash.length > 1) {
      later(() => document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView({ behavior: "smooth", block: "start" }), 350);
    }
  }

  function enterSequence() {
    const r = root();
    r.classList.remove("tt-leaving", "tt-leave-start", "tt-first", "tt-done");
    r.classList.add("tt-entering");
    if (!window.location.hash) window.scrollTo(0, 0);
    whenFontsAndPaint(() => {
      later(() => {
        r.classList.add("tt-done"); // veil slides up and away
        revealPage(); // page content starts revealing as the veil lifts
        later(() => {
          r.classList.remove("tt-entering", "tt-done");
          state.current.leaving = false;
        }, LIFT_MS);
      }, ENTER_HOLD_MS);
    });
  }

  /* first load */
  useEffect(() => {
    const r = root();
    r.classList.add("tt-js");
    if (r.classList.contains("tt-rm") || r.classList.contains("tt-reload")) {
      // reduced motion, or the same page reloaded: no veil, just reveal the content
      revealPage();
      return;
    }
    r.classList.add("tt-first");
    const started = performance.now();
    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      const wait = Math.max(0, FIRST_MIN_MS - (performance.now() - started));
      later(() => {
        r.classList.add("tt-done");
        revealPage();
        later(() => r.classList.remove("tt-first", "tt-done"), 700);
      }, wait);
    };
    if (document.readyState === "complete") finish();
    else window.addEventListener("load", finish, { once: true });
    later(finish, FIRST_MAX_MS);
    return () => state.current.timers.forEach(clearTimeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* every route change */
  useEffect(() => {
    if (state.current.first) {
      state.current.first = false;
      return;
    }
    if (root().classList.contains("tt-rm")) {
      window.scrollTo(0, 0);
      revealPage();
      return;
    }
    enterSequence();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  /* intercept internal links -> veil slides in, then route */
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as HTMLElement).closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a || a.target === "_blank" || a.hasAttribute("download")) return;
      const href = a.getAttribute("href") || "";
      if (!href.startsWith("/") || href.startsWith("//") || href.startsWith("/api/")) return;
      const url = new URL(href, window.location.href);
      const samePath = url.pathname === window.location.pathname;
      if (samePath) {
        // same page: smooth scroll to the hash (or top) without a page transition
        e.preventDefault();
        e.stopPropagation();
        if (url.hash) {
          document.getElementById(decodeURIComponent(url.hash.slice(1)))?.scrollIntoView({ behavior: "smooth", block: "start" });
          history.pushState(null, "", url.pathname + url.hash);
        } else window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      if (root().classList.contains("tt-rm")) return; // let Next handle it natively
      e.preventDefault();
      e.stopPropagation();
      if (state.current.leaving) return;
      state.current.leaving = true;
      const r = root();
      r.classList.remove("tt-first", "tt-done", "tt-entering");
      r.classList.add("tt-leave-start");
      void r.offsetHeight;
      r.classList.remove("tt-leave-start");
      r.classList.add("tt-leaving");
      const target = url.pathname + url.search + url.hash;
      later(() => router.push(target), LEAVE_MS);
      // safety: if navigation never completes, drop the veil
      later(() => {
        if (state.current.leaving && root().classList.contains("tt-leaving")) {
          root().classList.remove("tt-leaving");
          state.current.leaving = false;
        }
      }, 6000);
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [router]);

  /* hero: art + copy react to scroll (reverses when scrolling back up) */
  useEffect(() => {
    const hero = document.querySelector<HTMLElement>("#tt-page .tt-hero");
    if (!hero || !hero.querySelector(".tt-sys") || root().classList.contains("tt-rm")) return; // home hero art only
    const RANGE = 420; // px of scroll for the full effect
    let cur = 0;
    let raf = 0;
    const target = () => Math.min(1, Math.max(0, window.scrollY / RANGE));
    const step = () => {
      raf = 0;
      const t = target();
      cur += (t - cur) * 0.16;
      if (Math.abs(t - cur) < 0.002) cur = t;
      hero.style.setProperty("--tt-sp", cur.toFixed(4));
      if (cur !== t) raf = requestAnimationFrame(step);
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(step);
    };
    cur = target();
    hero.style.setProperty("--tt-sp", cur.toFixed(4));
    window.addEventListener("scroll", kick, { passive: true });
    return () => {
      window.removeEventListener("scroll", kick);
      if (raf) cancelAnimationFrame(raf);
      hero.style.removeProperty("--tt-sp");
    };
  }, [pathname]);

  /* scroll progress line */
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      if (barRef.current) barRef.current.style.transform = `scaleX(${p})`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  return (
    <>
      <HeroOrbit />
      <div id="tt-progress" aria-hidden="true">
        <div ref={barRef} className="tt-progress__bar" />
      </div>
      <div id="tt-veil" aria-hidden="true">
        <div className="tt-veil__ring">
          <span />
        </div>
        <div className="tt-veil__mark">
          <svg className="tt-mk" viewBox="0 0 54.9 48" xmlns="http://www.w3.org/2000/svg" focusable="false">
            <path fill="#fff" d={LOGO_PATH} />
            <rect fill="#1BB9FD" x="45.1" y="0.1" width="9.6" height="9.8" />
          </svg>
        </div>
        <div className="tt-veil__name">Text Tech Ai innovations</div>
        <div className="tt-veil__bar">
          <i />
        </div>
      </div>
    </>
  );
}
