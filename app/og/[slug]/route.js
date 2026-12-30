// Static OG images at /og/<slug> (one route handler instead of per-page opengraph-image files).
import { renderOgImage } from "@/lib/ogImage";
import { pages } from "@/data/pages";
import { posts } from "@/data/blog";

export const dynamic = "force-static";
export const dynamicParams = false;

const titles = {
  home: "Zaxby's Menu With Prices & Pictures",
  "calorie-calculator": "Zaxby's Calorie Calculator",
  "price-calculator": "Zaxby's Price & Deal Calculator",
  ...Object.fromEntries(pages.map((page) => [page.slug, page.title])),
  blog: "Zaxby's Blog: News, New Locations & Guides",
  ...Object.fromEntries(posts.map((post) => [`blog-${post.slug}`, post.title])),
};

export function generateStaticParams() {
  return Object.keys(titles).map((slug) => ({ slug }));
}

export async function GET(_request, { params }) {
  const { slug } = await params;
  // Blog cards say they're from the blog (and the post's category) instead of the menu tagline
  const post = posts.find((p) => `blog-${p.slug}` === slug);
  const eyebrow = post ? `Zaxby's Blog · ${post.category}` : slug === "blog" ? "Zaxby's Blog" : undefined;
  return renderOgImage({ title: titles[slug], ...(eyebrow && { eyebrow }) });
}
