// /llms.txt: a short Markdown summary of the site for AI tools (llmstxt.org), with links to the key
// pages and every menu item's price and calories. Built from the menu import, so it stays current.
import { pages, getPage } from "@/data/pages";
import { allItems, formatCalories, formatPrice } from "@/data/menu";
import { site } from "@/data/site";
import { formatDate } from "@/lib/format";
import { menuSections } from "@/menu.config.mjs";
import { customerService, history } from "@/data/brandInfo";
import { birthdayReward, offers, rewards } from "@/data/deals";
import { bestValueSummary } from "@/data/valuePicks";
import { posts } from "@/data/blog";

export const dynamic = "force-static";

const link = (path, label, note) => `- [${label}](${site.url}${path})${note ? `: ${note}` : ""}`;
const pageLink = (page) => link(`/${page.slug}`, page.title, page.description);
const clean = (text) => String(text).replace(/\s+/g, " ").trim();

export function GET() {
  const sectionSlugs = Object.keys(menuSections);
  const guides = sectionSlugs.map(getPage).filter(Boolean);
  const other = pages.filter((page) => !sectionSlugs.includes(page.slug));
  const store = site.priceStore;

  const lines = [
    `# ${site.name}`,
    "",
    `> ${site.description} An independent guide to the Zaxby's menu (not affiliated with Zaxby's): prices, calories, nutrition, allergens, and options for every item.`,
    "",
    `- Last updated: ${formatDate(site.modified)}.`,
    `- Prices are from one Zaxby's store's online menu${store?.address ? ` (${store.address})` : ""}, checked ${formatDate(site.lastUpdated)}. They vary by location and are before tax.`,
    "- Calories, nutrition and allergens come from Zaxby's published nutrition information.",
    `- ${site.disclaimer}`,
    `- Contact: ${site.email}`,
    "",
    // Same data the pages use (data/brandInfo.js, data/deals.js, data/valuePicks.js), so it stays in step.
    "## Key facts about Zaxby's",
    "",
    ...history.facts.map((fact) => `- ${fact.label}: ${fact.value}`),
    ...customerService.contacts
      .filter((contact) => contact.value !== "TBD" && contact.label !== "Headquarters")
      .map((contact) => `- ${contact.label}: ${contact.value}${contact.note ? ` (${clean(contact.note)})` : ""}`),
    `- Headquarters address: ${customerService.contacts.find((c) => c.label === "Headquarters")?.value}`,
    "",
    "## Rewards, deals and value",
    "",
    `- ${rewards.title}: ${clean(rewards.summary)}`,
    `- ${birthdayReward.title}: ${clean(birthdayReward.summary)}`,
    ...offers.map((offer) => `- ${offer.title} (${offer.tag.toLowerCase()}, since ${formatDate(offer.since)}${offer.until ? `, until ${formatDate(offer.until)}` : ""}): ${clean(offer.detail)}`),
    `- Best value: ${clean(bestValueSummary)}`,
    "",
    "## Menu guides",
    "",
    link("/", "Full Zaxby's menu", "every category and item with prices, calories and pictures"),
    ...guides.map(pageLink),
    "",
    "## Tools",
    "",
    link("/price-calculator", "Price / Deal Calculator", "add items, tax and split the bill; finds cheaper meal combos"),
    link("/calorie-calculator", "Calorie Calculator", "total calories for a custom order"),
    "",
    ...(posts.length
      ? ["## Blog", "", ...posts.map((post) => link(`/blog/${post.slug}`, post.title, `${formatDate(post.published)}. ${post.description}`)), ""]
      : []),
    "## Menu items",
    "",
    "Each item page lists sizes, options and their prices, nutrition facts, allergens and FAQs.",
    "",
    ...sectionSlugs.flatMap((section) => {
      const items = allItems.filter((item) => item.section === section);
      if (!items.length) return [];
      return [
        `### ${menuSections[section].label}`,
        "",
        ...items.map((item) => link(item.href, clean(item.name), `${formatPrice(item.price)}, ${formatCalories(item.calories)}`)),
        "",
      ];
    }),
    "## Optional",
    "",
    ...other.map(pageLink),
    link("/sitemap.xml", "Sitemap"),
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/markdown; charset=utf-8", "Cache-Control": "public, max-age=3600" },
  });
}
