import { pages } from "@/data/pages";
import { allItems, getCategory } from "@/data/menu";
import { site } from "@/data/site";
import { posts } from "@/data/blog";

const legal = ["disclaimer", "privacy-policy", "terms-and-conditions", "contact-us"];

// Image sitemap: each URL lists the menu photos shown on it, as the original picture URL
// (/images/menu/...), not the resized /_next/image ones. Items without a picture (placeholder) are left out.
const photoUrls = (items) => [...new Set(items.filter((item) => item.hasImage).map((item) => `${site.url}${item.image}`))];

// The items a content page shows in its menu sections (its "menu" blocks)
const pageItems = (page) =>
  (page.blocks || []).filter((block) => block.type === "menu").flatMap((block) => block.categoryIds.flatMap((id) => getCategory(id).items));

export default function sitemap() {
  const lastModified = new Date(site.modified);
  const entry = (path, priority, changeFrequency = "weekly", images = []) => ({
    url: `${site.url}${path}`,
    lastModified,
    changeFrequency,
    priority,
    ...(images.length && { images }),
  });

  return [
    // The home page shows the full menu
    entry("/", 1, "daily", photoUrls(allItems)),
    entry("/calorie-calculator", 0.8),
    entry("/price-calculator", 0.8),
    ...pages.map((page) =>
      legal.includes(page.slug)
        ? entry(`/${page.slug}`, 0.3, "yearly")
        : // A page with its own data (e.g. /careers and its job list) can carry a later `updated` date
          { ...entry(`/${page.slug}`, 0.7, "weekly", photoUrls(pageItems(page))), ...(page.updated && { lastModified: new Date(page.updated) }) }
    ),
    ...allItems.map((item) => entry(item.href, 0.6, "weekly", photoUrls([item]))),
    // Blog: each post carries its own date; the list changes when the newest post does
    ...(posts.length ? [{ ...entry("/blog", 0.6), lastModified: new Date(posts[0].modified) }] : []),
    ...posts.map((post) => ({
      ...entry(`/blog/${post.slug}`, 0.6, "monthly", [post.image, ...post.blocks.filter((b) => b.type === "image")].filter(Boolean).map((img) => `${site.url}${img.src}`)),
      lastModified: new Date(post.modified),
    })),
  ];
}
