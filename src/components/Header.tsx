"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { TT_ICONS } from "@/lib/icons";
import { useAuth } from "@/lib/auth-context";

function NavIcon({ name }: { name: string }) {
  return (
    <svg
      className="tt-svg"
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
      dangerouslySetInnerHTML={{ __html: TT_ICONS[name] || "" }}
    />
  );
}

export function Header() {
  const pathname = usePathname() || "/";
  const router = useRouter();
  const { user, setUserImmediate } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDd, setOpenDd] = useState<string | null>(null);
  // menu that was just used (item clicked / page changed): kept hidden until the pointer leaves it,
  // so it does not stay open through hover or :focus-within after you land on the new page
  const [hushDd, setHushDd] = useState<string | null>(null);

  const ddProps = (key: string) => ({
    className: `tt-dd${openDd === key ? " tt-open" : ""}${hushDd === key ? " tt-hush" : ""}`,
    "data-dd": key,
    onMouseLeave: (e: React.MouseEvent<HTMLDivElement>) => {
      setHushDd((h) => (h === key ? null : h));
      if (!window.matchMedia("(hover: hover)").matches) return;
      setOpenDd((o) => (o === key ? null : o));
      const a = document.activeElement as HTMLElement | null;
      // a link/button focused by a mouse click keeps :focus-within alive; release it. Keyboard focus stays.
      if (a && e.currentTarget.contains(a) && !a.matches(":focus-visible")) a.blur();
    },
  });

  async function handleSignOut() {
    await fetch("/api/auth/logout", { method: "POST", credentials: "include" }).catch(() => {});
    setUserImmediate(null);
    setOpenDd(null);
    setMobileOpen(false);
    router.push("/");
  }

  useEffect(() => {
    const onScroll = () => {
      document.documentElement.classList.toggle("tt-scrolled", window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDd(null);
    const a = document.activeElement as HTMLElement | null;
    if (a && a.closest?.(".tt-dd")) a.blur(); // page changed: drop focus so :focus-within can't keep a menu open
  }, [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        const a = document.activeElement as HTMLElement | null;
        const dd = a?.closest?.<HTMLElement>(".tt-dd");
        if (dd) setHushDd(dd.dataset.dd || null); // Escape also closes a menu held open by focus
        setOpenDd(null);
      }
    };
    const onDocClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target.closest(".tt-dd")) {
        setOpenDd(null);
      }
    };
    // capture phase: PageChrome stops propagation of internal link clicks, so React/bubble handlers never see them
    const onItemClick = (e: MouseEvent) => {
      const t = e.target as HTMLElement | null;
      if (!t?.closest) return;
      if (t.closest(".tt-dd-t")) {
        setHushDd(null); // arrow button = deliberate open/close
        return;
      }
      const hit = t.closest(".tt-dd a, .tt-dd .tt-dd-signout");
      const dd = hit?.closest<HTMLElement>(".tt-dd");
      if (!hit || !dd) return;
      setOpenDd(null);
      setHushDd(dd.dataset.dd || null);
      (document.activeElement as HTMLElement | null)?.blur?.();
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onDocClick);
    document.addEventListener("click", onItemClick, true);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onDocClick);
      document.removeEventListener("click", onItemClick, true);
    };
  }, []);

  const isCurrent = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <header
      className={`tt-header${mobileOpen ? " tt-nav-open" : ""}`}
      id="tt-header"
    >
      <div className="tt-header__in">
        <Link className="tt-logo" href="/" aria-label="Text Tech Ai innovations, home">
          <svg
            className="tt-lg"
            viewBox="0 0 54.9 48"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            focusable="false"
          >
            <path
              fill="currentColor"
              d="M19.3 47.9C16.5 47.6 14.2 45.7 13.2 42.8C12.9 42.1 12.9 42.1 12.9 26L12.8 9.9L6.7 9.9C1.4 9.8 0.6 9.8 0.4 9.6C0.1 9.3 0.1 0.6 0.4 0.3C0.7 0.1 1 0.1 20.6 0.1L40.4 0.1L40.8 0.4C41.4 0.9 41.5 1 41.5 4.4C41.5 7.9 41.4 8.2 40.7 9.2C40.1 9.9 40.5 9.9 32 9.9L24.2 9.9L23.9 10.1C23.7 10.3 23.5 10.5 23.4 10.6C23.4 10.8 23.3 16.2 23.3 29.3C23.3 40.6 23.2 47.7 23.1 47.8C23 47.9 20.3 48 19.3 47.9ZM36.5 47.7C36.4 47.6 36.1 47.5 35.9 47.4C35.2 47.1 34.1 46.2 33.4 45.4C32.6 44.5 32.3 43.7 32.2 42.8C32.1 42.4 32 42 32 41.9C31.8 41.6 31.8 14.7 32 14.3C32.3 13.4 32.4 13.4 37.1 13.4C41.7 13.4 42 13.5 42.3 14.1C42.4 14.6 42.3 47.5 42.1 47.7C41.9 48 37 48 36.5 47.7Z"
            />
            <rect fill="#1BB9FD" x="45.1" y="0.1" width="9.6" height="9.8" />
          </svg>
          <span className="tt-wordmark">Text Tech Ai innovations</span>
          <span className="tt-sr">Text Tech Ai innovations</span>
        </Link>

        <nav className="tt-nav" id="tt-nav" aria-label="Main">
          <Link href="/" aria-current={isCurrent("/") ? "page" : undefined}>
            Home
          </Link>

          <div {...ddProps("svc")}>
            <Link href="/services/" aria-current={isCurrent("/services") ? "page" : undefined}>
              Services
            </Link>
            <button
              type="button"
              className="tt-dd-t"
              aria-expanded={openDd === "svc"}
              aria-controls="tt-dd-svc"
              aria-label="Show services menu"
              onClick={() => setOpenDd(openDd === "svc" ? null : "svc")}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="m6 9 6 6 6-6" />
              </svg>
            </button>
            <div className="tt-dd-m tt-dd-wide" id="tt-dd-svc">
              <div className="tt-dd-g">
                <Link className="tt-mi" href="/services/web-development/">
                  <span className="tt-mi-i"><NavIcon name="monitor" /></span>
                  <span>
                    <b>Web development <em>Portfolio</em></b>
                    <small>Websites, online stores, landing pages and web apps</small>
                  </span>
                </Link>
                <Link className="tt-mi" href="/services/#automation">
                  <span className="tt-mi-i"><NavIcon name="workflow" /></span>
                  <span>
                    <b>AI and automation</b>
                    <small>WhatsApp automation, chatbots and voicebots</small>
                  </span>
                </Link>
                <Link className="tt-mi" href="/language-ai/">
                  <span className="tt-mi-i"><NavIcon name="languages" /></span>
                  <span>
                    <b>Language AI and NLP</b>
                    <small>Sindhi, Urdu, Punjabi, Saraiki and Dhatki</small>
                  </span>
                </Link>
                <Link className="tt-mi" href="/services/#software">
                  <span className="tt-mi-i"><NavIcon name="code" /></span>
                  <span>
                    <b>Custom software</b>
                    <small>Tools built around how you work</small>
                  </span>
                </Link>
                <Link className="tt-mi" href="/services/#websites">
                  <span className="tt-mi-i"><NavIcon name="globe" /></span>
                  <span>
                    <b>Digital business solutions</b>
                    <small>Business websites, catalogues and SEO setup</small>
                  </span>
                </Link>
                <Link className="tt-mi" href="/industries/">
                  <span className="tt-mi-i"><NavIcon name="building" /></span>
                  <span>
                    <b>Industries we serve</b>
                    <small>Clinics, retail, real estate, education and more</small>
                  </span>
                </Link>
              </div>
              <div className="tt-dd-f">
                <Link href="/services/web-development/#work">
                  <span className="tt-live" />See live projects
                </Link>
                <Link href="/services/">All services</Link>
                <Link className="tt-dd-cta" href="/start-a-project/">Get a free quote</Link>
              </div>
            </div>
          </div>

          <Link href="/language-ai/" aria-current={isCurrent("/language-ai") ? "page" : undefined}>
            Language AI
          </Link>

          <div {...ddProps("prd")}>
            <Link href="/products/" aria-current={isCurrent("/products") ? "page" : undefined}>
              Products
            </Link>
            <button
              type="button"
              className="tt-dd-t"
              aria-expanded={openDd === "prd"}
              aria-controls="tt-dd-prd"
              aria-label="Show products menu"
              onClick={() => setOpenDd(openDd === "prd" ? null : "prd")}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="m6 9 6 6 6-6" />
              </svg>
            </button>
            <div className="tt-dd-m" id="tt-dd-prd">
              <Link className="tt-mi" href="/products/martbook-ledger/">
                <span className="tt-mi-i"><NavIcon name="bag" /></span>
                <span>
                  <b>MartBook Ledger <em className="tt-dev">Live demo</em></b>
                  <small>Grocery POS &amp; double-entry accounting</small>
                </span>
              </Link>
              <Link className="tt-mi" href="/products/petroa/">
                <span className="tt-mi-i"><NavIcon name="fuel" /></span>
                <span>
                  <b>PetroA <em className="tt-dev">Live demo</em></b>
                  <small>Petrol station management</small>
                </span>
              </Link>
              <Link className="tt-mi" href="/products/an1-crm/">
                <span className="tt-mi-i"><NavIcon name="users" /></span>
                <span>
                  <b>AN1 CRM <em className="tt-dev">In development</em></b>
                  <small>Leads, sales and follow-ups</small>
                </span>
              </Link>
              <Link className="tt-mi" href="/products/twinly/">
                <span className="tt-mi-i"><NavIcon name="sparkles" /></span>
                <span>
                  <b>Twinly <em className="tt-dev">Private beta</em></b>
                  <small>Application writing assistant</small>
                </span>
              </Link>
              <Link className="tt-mi" href="/products/extracto/">
                <span className="tt-mi-i"><NavIcon name="pin" /></span>
                <span>
                  <b>Extracto</b>
                  <small>Google Maps lead research</small>
                </span>
              </Link>
              <div className="tt-dd-f">
                <Link href="/products/">All products</Link>
              </div>
            </div>
          </div>

          <Link href="/about/" aria-current={isCurrent("/about") ? "page" : undefined}>
            About
          </Link>

          <div {...ddProps("blg")}>
            <Link href="/blog/" aria-current={isCurrent("/blog") ? "page" : undefined}>
              Blog
            </Link>
            <button
              type="button"
              className="tt-dd-t"
              aria-expanded={openDd === "blg"}
              aria-controls="tt-dd-blg"
              aria-label="Show blog categories"
              onClick={() => setOpenDd(openDd === "blg" ? null : "blg")}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="m6 9 6 6 6-6" />
              </svg>
            </button>
            <div className="tt-dd-m" id="tt-dd-blg">
              <Link className="tt-mi" href="/blog/category/ai-automation/">
                <span className="tt-mi-i"><NavIcon name="workflow" /></span>
                <span><b>AI Automation</b></span>
              </Link>
              <Link className="tt-mi" href="/blog/category/websites-software/">
                <span className="tt-mi-i"><NavIcon name="code" /></span>
                <span><b>Websites and Software</b></span>
              </Link>
              <Link className="tt-mi" href="/blog/category/language-ai-nlp/">
                <span className="tt-mi-i"><NavIcon name="languages" /></span>
                <span><b>Language AI and NLP</b></span>
              </Link>
              <Link className="tt-mi" href="/blog/category/business-optimization/">
                <span className="tt-mi-i"><NavIcon name="chart" /></span>
                <span><b>Business Optimization</b></span>
              </Link>
              <div className="tt-dd-f">
                <Link href="/blog/">All articles</Link>
              </div>
            </div>
          </div>

          <Link href="/contact/" aria-current={isCurrent("/contact") ? "page" : undefined}>
            Contact
          </Link>

          <Link
            className="tt-nav-start"
            href="/start-a-project/"
            aria-current={isCurrent("/start-a-project") ? "page" : undefined}
          >
            Start a Project
          </Link>

          {user ? (
            <div {...ddProps("acct")}>
              <Link
                href="/account/"
                className="tt-nav-acct"
                aria-current={isCurrent("/account") || isCurrent("/admin") ? "page" : undefined}
              >
                Account
              </Link>
              <button
                type="button"
                className="tt-dd-t"
                aria-expanded={openDd === "acct"}
                aria-controls="tt-dd-acct"
                aria-label="Show account menu"
                onClick={() => setOpenDd(openDd === "acct" ? null : "acct")}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </button>
              <div className="tt-dd-m tt-dd-m--acct" id="tt-dd-acct">
                <Link className="tt-mi" href="/account/">
                  <span className="tt-mi-i"><NavIcon name="users" /></span>
                  <span>
                    <b>My Account</b>
                    <small>{user.full_name || user.email}</small>
                  </span>
                </Link>
                {user.role === "admin" && (
                  <Link className="tt-mi" href="/admin/">
                    <span className="tt-mi-i"><NavIcon name="chart" /></span>
                    <span>
                      <b>Admin Dashboard</b>
                      <small>Enquiries, users &amp; email logs</small>
                    </span>
                  </Link>
                )}
                <div className="tt-dd-f">
                  <button type="button" className="tt-dd-signout" onClick={handleSignOut}>
                    Sign Out
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div {...ddProps("acct")}>
              <Link
                href="/login/"
                className="tt-nav-acct"
                aria-current={isCurrent("/login") || isCurrent("/register") ? "page" : undefined}
              >
                Sign In
              </Link>
              <button
                type="button"
                className="tt-dd-t"
                aria-expanded={openDd === "acct"}
                aria-controls="tt-dd-acct"
                aria-label="Show sign in and registration menu"
                onClick={() => setOpenDd(openDd === "acct" ? null : "acct")}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </button>
              <div className="tt-dd-m tt-dd-m--acct" id="tt-dd-acct">
                <Link className="tt-mi" href="/login/">
                  <span className="tt-mi-i"><NavIcon name="users" /></span>
                  <span>
                    <b>Sign In</b>
                    <small>Access client portal &amp; enquiries</small>
                  </span>
                </Link>
                <Link className="tt-mi" href="/register/">
                  <span className="tt-mi-i"><NavIcon name="sparkles" /></span>
                  <span>
                    <b>Create Account</b>
                    <small>Register for a new client account</small>
                  </span>
                </Link>
              </div>
            </div>
          )}

          <a
            className="tt-b tt-cta-mob"
            href="https://wa.me/923053492108?text=Hello%20Text%20Tech%20Solutions%2C%20I%20would%20like%20to%20discuss%20a%20project."
            target="_blank"
            rel="noopener noreferrer"
          >
            Discuss Your Project
          </a>
        </nav>

        <a
          className="tt-b tt-cta-desk"
          href="https://wa.me/923053492108?text=Hello%20Text%20Tech%20Solutions%2C%20I%20would%20like%20to%20discuss%20a%20project."
          target="_blank"
          rel="noopener noreferrer"
        >
          Discuss Your Project
        </a>

        <button
          className="tt-burger"
          type="button"
          aria-controls="tt-nav"
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          <NavIcon name={mobileOpen ? "x" : "menu"} />
        </button>
      </div>
    </header>
  );
}
