import { getPageHtml, type PageSlug } from "@/lib/page-html";
import { PageClient } from "./PageClient";

/** Server component: the page HTML is fully prepared on the server for a fast first paint. */
export function VerifiedPageView({ slug }: { slug: PageSlug }) {
  return (
    <main id="content">
      <div id="tt-page" dangerouslySetInnerHTML={{ __html: getPageHtml(slug) }} />
      <PageClient slug={slug} />
    </main>
  );
}
