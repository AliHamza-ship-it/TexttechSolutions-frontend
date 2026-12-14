"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import verifiedBlog from "@/data/verified-blog.json";
import { renderHeroArtSvg } from "@/lib/icons";

export interface BlogPostItem {
  id: string;
  slug: string;
  title: string;
  h1: string;
  excerpt: string;
  meta_description: string;
  cover_image: string;
  cover_alt: string;
  read_time: string;
  author_name: string;
  is_featured: boolean;
  published_at: string;
  published_label: string;
  categories: Array<{ slug: string; name: string }>;
  body_html: string;
}

const CATEGORY_DESCRIPTIONS: Record<string, string> = {
  "ai-automation": "WhatsApp automation, chatbots, voicebots and workflows that save businesses time.",
  "websites-software": "Web development pricing, business websites, and custom software.",
  "language-ai-nlp": "Sindhi, Urdu, Punjabi, Saraiki, and Dhatki NLP research and corpora.",
  "business-optimization": "Operational systems, fuel station management, and margin protection.",
  "case-studies-updates": "Company updates and project case studies.",
  sustainability: "Sustainable business and digital efficiency.",
};

const CATEGORIES = [
  { slug: "all", name: "All", href: "/blog/" },
  { slug: "ai-automation", name: "AI Automation", href: "/blog/category/ai-automation/" },
  { slug: "business-optimization", name: "Business Optimization", href: "/blog/category/business-optimization/" },
  { slug: "case-studies-updates", name: "Case Studies & Updates", href: "/blog/category/case-studies-updates/" },
  { slug: "language-ai-nlp", name: "Language AI & NLP", href: "/blog/category/language-ai-nlp/" },
  { slug: "sustainability", name: "Sustainability", href: "/blog/category/sustainability/" },
  { slug: "websites-software", name: "Websites & Software", href: "/blog/category/websites-software/" },
];

export function BlogIndexView({ activeCategory = "all" }: { activeCategory?: string }) {
  const [search, setSearch] = useState("");
  const posts = verifiedBlog as BlogPostItem[];

  const filtered = useMemo(() => {
    return posts.filter((p) => {
      const catMatch =
        activeCategory === "all" || p.categories.some((c) => c.slug === activeCategory);
      const q = search.trim().toLowerCase();
      const textMatch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.h1.toLowerCase().includes(q) ||
        p.excerpt.toLowerCase().includes(q);
      return catMatch && textMatch;
    });
  }, [posts, activeCategory, search]);

  const featured =
    activeCategory === "all" && !search.trim()
      ? filtered.find((p) => p.is_featured) || filtered[0]
      : null;
  const gridPosts = featured ? filtered.filter((p) => p.slug !== featured.slug) : filtered;
  const activeCatMeta = CATEGORIES.find((c) => c.slug === activeCategory);
  const heroSvg = renderHeroArtSvg("blog");

  return (
    <main id="content" className="tt-blog">
      <section className="tt-raw tt-page-hero tt-dark">
        <div className="tt-raw__in tt-ha-host" style={{ position: "relative" }}>
          <nav className="tt-crumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link> /{" "}
            {activeCategory === "all" ? (
              <span aria-current="page">Blog</span>
            ) : (
              <>
                <Link href="/blog/">Blog</Link> / <span aria-current="page">{activeCatMeta?.name || activeCategory}</span>
              </>
            )}
          </nav>
          <p className="tt-eb">Blog &amp; Insights</p>
          <h1 className="tt-ph">
            {activeCategory === "all"
              ? "Ideas, guides and notes from our work."
              : activeCatMeta?.name || activeCategory}
          </h1>
          <p className="tt-ld">
            {activeCategory === "all"
              ? "Practical writing on business websites, WhatsApp and AI automation, operational software, and building language technology for Sindhi, Urdu and regional languages."
              : CATEGORY_DESCRIPTIONS[activeCategory] ||
                "Practical writing on business websites, WhatsApp and AI automation, operational software, and building language technology for Sindhi, Urdu and regional languages."}
          </p>
          {heroSvg && (
            <div
              className="tt-ha tt-ha--blog"
              aria-hidden="true"
              dangerouslySetInnerHTML={{ __html: heroSvg }}
            />
          )}
        </div>
      </section>

      <section className="tt-raw" style={{ background: "var(--tt-bg)" }}>
        <div className="tt-raw__in">
          <div className="tt-blogbar" style={{ marginBottom: 28, display: "flex", flexWrap: "wrap", gap: 14, justifyContent: "space-between", alignItems: "center" }}>
            <div className="tt-cats" style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {CATEGORIES.map((c) => {
                const active = c.slug === activeCategory;
                return (
                  <Link
                    key={c.slug}
                    href={c.href}
                    className={`tt-cat${active ? " is-active" : ""}`}
                    aria-current={active ? "page" : undefined}
                  >
                    {c.name}
                  </Link>
                );
              })}
            </div>
            <input
              type="search"
              placeholder="Search articles..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{
                padding: "10px 14px",
                borderRadius: 12,
                border: "1px solid var(--tt-border)",
                background: "#fff",
                minWidth: 230,
                fontSize: 14,
              }}
            />
          </div>

          {featured && (
            <article className="tt-bcard tt-bcard--feat" style={{ marginBottom: 28 }}>
              <Link href={`/blog/${featured.slug}/`} className="tt-bcard__media">
                {featured.cover_image ? (
                  <img src={featured.cover_image} alt={featured.cover_alt} />
                ) : (
                  <div className="tt-bcard__ph">Text Tech Ai innovations</div>
                )}
              </Link>
              <div className="tt-bcard__body">
                <div className="tt-bcard__meta">
                  <span className="tt-cat">{featured.categories[0]?.name || "Research"}</span>
                  <span>{featured.published_label}</span>
                  <span>{featured.read_time}</span>
                </div>
                <h2>
                  <Link href={`/blog/${featured.slug}/`}>{featured.h1}</Link>
                </h2>
                <p>{featured.excerpt}</p>
                <Link className="tt-link" href={`/blog/${featured.slug}/`}>
                  Read article -&gt;
                </Link>
              </div>
            </article>
          )}

          {gridPosts.length === 0 ? (
            <div className="tt-card" style={{ textAlign: "center", padding: 36 }}>
              <h3>No articles in this filter yet</h3>
              <p style={{ color: "var(--tt-muted)" }}>
                Try another category or browse all published guides and research articles.
              </p>
              <Link href="/blog/" className="tt-btn" style={{ marginTop: 12 }}>
                View all articles
              </Link>
            </div>
          ) : (
            <div className="tt-bgrid">
              {gridPosts.map((post) => (
                <article key={post.slug} className="tt-bcard">
                  <Link href={`/blog/${post.slug}/`} className="tt-bcard__media">
                    {post.cover_image ? (
                      <img src={post.cover_image} alt={post.cover_alt} />
                    ) : (
                      <div className="tt-bcard__ph">
                        <span>{post.categories[0]?.name || "Guide"}</span>
                      </div>
                    )}
                  </Link>
                  <div className="tt-bcard__body">
                    <div className="tt-bcard__meta">
                      <span>{post.categories[0]?.name || "Insight"}</span>
                      <span>{post.published_label}</span>
                      <span>{post.read_time}</span>
                    </div>
                    <h3>
                      <Link href={`/blog/${post.slug}/`}>{post.h1}</Link>
                    </h3>
                    <p>{post.excerpt}</p>
                    <Link className="tt-link" href={`/blog/${post.slug}/`}>
                      Read article -&gt;
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}

export function BlogDetailView({ slug }: { slug: string }) {
  const posts = verifiedBlog as BlogPostItem[];
  const post = posts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <main id="content" className="tt-blog">
        <section className="tt-raw tt-page-hero tt-dark">
          <div className="tt-raw__in">
            <h1 className="tt-ph">Article not found</h1>
            <p className="tt-ld">The article you requested could not be found.</p>
            <Link href="/blog/" className="tt-btn" style={{ width: "fit-content" }}>
              Back to Blog
            </Link>
          </div>
        </section>
      </main>
    );
  }

  const related = posts.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <main id="content" className="tt-blog">
      <section className="tt-raw tt-page-hero tt-dark">
        <div className="tt-raw__in">
          <nav className="tt-crumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link> / <Link href="/blog/">Blog</Link> /{" "}
            <span aria-current="page">{post.title}</span>
          </nav>
          <div className="tt-bcard__meta" style={{ color: "#93C5FD" }}>
            <span>{post.categories[0]?.name || "Insights"}</span>
            <span>{post.published_label}</span>
            <span>{post.read_time}</span>
          </div>
          <h1 className="tt-ph" style={{ maxWidth: "24ch" }}>{post.h1}</h1>
          <p className="tt-ld">{post.excerpt}</p>
        </div>
      </section>

      <section className="tt-raw tt-abody">
        <div className="tt-raw__in">
          {post.cover_image && (
            <figure className="tt-acover">
              <img src={post.cover_image} alt={post.cover_alt} />
            </figure>
          )}
          <div
            className="tt-prose"
            dangerouslySetInnerHTML={{ __html: post.body_html }}
          />
        </div>
      </section>

      <section className="tt-raw" style={{ background: "var(--tt-sunken)" }}>
        <div className="tt-raw__in">
          <p className="tt-eb">Keep reading</p>
          <h2 style={{ font: "800 clamp(24px,3vw,34px)/1.15 var(--tt-display)", margin: "6px 0 24px" }}>
            More articles from Text Tech Ai innovations
          </h2>
          <div className="tt-bgrid">
            {related.map((r) => (
              <article key={r.slug} className="tt-bcard">
                <div className="tt-bcard__body">
                  <div className="tt-bcard__meta">
                    <span>{r.published_label}</span>
                    <span>{r.read_time}</span>
                  </div>
                  <h3>
                    <Link href={`/blog/${r.slug}/`}>{r.h1}</Link>
                  </h3>
                  <p>{r.excerpt}</p>
                  <Link className="tt-link" href={`/blog/${r.slug}/`}>
                    Read article -&gt;
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
