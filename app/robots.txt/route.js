// /robots.txt, written by hand because Next's robots metadata can't add a Content-Signal line.
// Content-Signal (contentsignals.org): search engines may index the site and AI tools may use it to
// answer questions (with a link), but not to train models. Decided 2026-12-01.
// Crawling stays allowed even if site.noindex is turned on: Google must fetch a page to see its
// noindex tag, and a "Disallow: /" would hide the tag and could still leave bare URLs in the index.
import { site } from "@/data/site";

export const dynamic = "force-static";

export function GET() {
  const body = [
    "User-Agent: *",
    "Content-Signal: search=yes, ai-input=yes, ai-train=no",
    "Allow: /",
    "Disallow: /menu-print",
    "",
    `Sitemap: ${site.url}/sitemap.xml`,
    "",
  ].join("\n");
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
