import verifiedPages from "@/data/verified-pages.json";
import { renderHeroArtSvg, TT_ICONS } from "@/lib/icons";

export type PageSlug = keyof typeof verifiedPages;

const HERO_ART_MAP: Partial<Record<PageSlug, string>> = {
  services: "services",
  products: "products",
  industries: "industries",
  about: "about",
  contact: "contact",
  "start-a-project": "start",
};

/** Index of the closing tag that matches the <div ...> starting at `openIdx`. */
function findDivEnd(html: string, openIdx: number): number {
  const re = /<(\/?)div\b[^>]*>/g;
  re.lastIndex = openIdx;
  let depth = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(html))) {
    depth += m[1] ? -1 : 1;
    if (depth === 0) return m.index;
  }
  return -1;
}

/** Index of the closing tag that matches the <tag ...> (div or section) starting at `openIdx`. */
function findTagEnd(html: string, openIdx: number, tag: string): number {
  if (tag === "div") return findDivEnd(html, openIdx);
  const re = new RegExp(`<(\\/?)${tag}\\b[^>]*>`, "g");
  re.lastIndex = openIdx;
  let depth = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(html))) {
    depth += m[1] ? -1 : 1;
    if (depth === 0) return m.index;
  }
  return -1;
}

function addClassToTagAt(html: string, tagIdx: number, cls: string): string {
  const end = html.indexOf(">", tagIdx);
  const tag = html.slice(tagIdx, end + 1);
  const next = /class="/.test(tag) ? tag.replace(/class="/, `class="${cls} `) : tag.replace(/^<(div|section)/, `<$1 class="${cls}"`);
  return html.slice(0, tagIdx) + next + html.slice(end + 1);
}

const cache = new Map<string, string>();

/**
 * Does on the server (once per page, cached) what used to run in the browser after
 * hydration: inline SVG icons, secondary-page hero art and the home marquee band.
 * Result: the page paints complete on the first frame, with no layout jump.
 */
export function getPageHtml(slug: PageSlug): string {
  const hit = cache.get(slug);
  if (hit) return hit;
  let html: string = verifiedPages[slug] || "";

  html = html.replace(/<i data-i="([^"]+)"[^>]*><\/i>/g, (full, name: string) =>
    TT_ICONS[name]
      ? `<svg class="tt-svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${TT_ICONS[name]}</svg>`
      : full
  );

  const artKey = HERO_ART_MAP[slug];
  if (artKey) {
    const svg = renderHeroArtSvg(artKey);
    // Page heroes are either an Elementor <div> or a raw <section> (e.g. Start a Project).
    const heroMatch = /<(div|section)[^>]*class="[^"]*\btt-page-hero\b[^"]*"[^>]*>/.exec(html);
    if (svg && heroMatch) {
      const heroEnd = findTagEnd(html, heroMatch.index, heroMatch[1]);
      const innerRe = /<div[^>]*class="[^"]*\b(?:e-con-inner|tt-raw__in)\b[^"]*"[^>]*>/g;
      innerRe.lastIndex = heroMatch.index + heroMatch[0].length;
      const inner = innerRe.exec(html);
      const useInner = !!inner && inner.index < heroEnd;
      const hostIdx = useInner && inner ? inner.index : heroMatch.index;
      const hostEnd = useInner ? findDivEnd(html, hostIdx) : findTagEnd(html, hostIdx, heroMatch[1]);
      if (hostEnd > 0) {
        const art = `<div class="tt-ha tt-ha--${artKey}" aria-hidden="true">${svg}</div>`;
        html = html.slice(0, hostEnd) + art + html.slice(hostEnd);
        html = addClassToTagAt(html, hostIdx, "tt-ha-host");
      }
    }
  }

  if (slug === "home") {
    const stat = /<div[^>]*class="[^"]*\btt-statband\b[^"]*"[^>]*>/.exec(html);
    if (stat) {
      const end = findDivEnd(html, stat.index);
      const words = ["Websites", "AI Automation", "Language AI", "Custom Software", "WhatsApp Bots", "E-commerce"];
      const row = (alt: boolean) => {
        let h = "";
        for (let n = 0; n < 2; n++) {
          h += "<span>" + words.map((w, i) => `${i % 2 ? `<b>${w}</b>` : w}<i>&#10022;</i>`).join("") + "</span>";
        }
        return `<div class="tt-mq-row${alt ? " alt" : ""}">${h}</div>`;
      };
      const mq = `<div class="tt-mq tt-lite" aria-hidden="true">${row(false)}${row(true)}</div>`;
      html = html.slice(0, end + "</div>".length) + mq + html.slice(end + "</div>".length);
    }
  }

  cache.set(slug, html);
  return html;
}
