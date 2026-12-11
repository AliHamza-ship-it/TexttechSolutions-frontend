import Link from "next/link";

export default function NotFound() {
  return (
    <main id="content">
      <section className="tt-raw tt-page-hero tt-dark">
        <div className="tt-raw__in">
          <p className="tt-eb">404</p>
          <h1 className="tt-ph">Page not found</h1>
          <p className="tt-ld">
            The page you requested could not be found. Return home or explore our services and products.
          </p>
          <div className="tt-hero-ctas" style={{ display: "flex", gap: 12, marginTop: 12 }}>
            <Link href="/" className="tt-btn">Back to Home</Link>
            <Link href="/contact/" className="tt-btn tt-btn--ghost">Contact Us</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
