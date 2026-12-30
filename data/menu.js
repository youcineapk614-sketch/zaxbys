// Menu data for the whole site, built from the Menu Auto import (npm run menu:update).
// Source: zaxbys/menu.json -> data/menu-data/index.json (categories + item summaries).
// Item pages read their own file from data/menu-data/items (see lib/menuItems.js); the full
// menu.json never reaches the browser.
//
// Item ids are the fixed URL slugs from data/menu-slugs.json (set on first import, never changed),
// category ids the export's category `slug`. Item URLs are /<section>/<slug> (menu.config.mjs).
import index from "./menu-data/index.json";
import { categoryContent, defaultCategoryIcon } from "./categoryContent";
import { itemPath, menuImageBase, menuImagePlaceholder, sectionOfCategory } from "@/menu.config.mjs";

export const menuMeta = {
  scrapedAt: index.scrapedAt,
  store: index.store,
};

export const imageUrl = (image) => (image ? `${menuImageBase}/${image}` : menuImagePlaceholder);

const toItem = (summary) => ({
  ...summary,
  id: summary.slug,
  href: itemPath(summary),
  hasImage: Boolean(summary.image),
  image: imageUrl(summary.image),
});

const itemsBySlug = Object.fromEntries(Object.values(index.items).map((summary) => [summary.slug, toItem(summary)]));

// Categories in the brand's order, each with its items in the brand's order.
// An item listed in several categories is the same object (one item, one page).
export const categories = index.categories.map((category) => {
  const content = categoryContent[category.slug] || {};
  return {
    id: category.slug,
    slug: category.slug,
    name: category.name.replace(/\s+,/g, ","), // the export has "Fingerz™ , Wings"

    parent: category.parent,
    group: category.parent ? "catering" : "main",
    shortName: content.shortName || category.name,
    image: content.icon || defaultCategoryIcon,
    intro: content.intro || null,
    // The guide page its items live under (menu.config.mjs)
    pageLink: sectionOfCategory[category.slug] ? `/${sectionOfCategory[category.slug]}` : null,
    meal: Boolean(content.meal),
    promo: Boolean(content.promo),
    items: category.items.map((slug) => itemsBySlug[slug]).filter(Boolean),
  };
});

// Every item once, in menu order of first appearance.
export const allItems = [...new Set(categories.flatMap((category) => category.items))];

// True when any current item's name matches. Used by "Does Zaxby's have …?" FAQs, which only
// say "not on the current menu" while that stays true after each import.
export const onMenu = (pattern) => allItems.some((item) => pattern.test(item.name));

export const getCategory = (id) => {
  const found = categories.find((category) => category.id === id);
  if (!found) throw new Error(`Unknown menu category: ${id}`);
  return found;
};

// Look up one item by page_slug for use inside written copy, so prices in text never go stale.
// Throws on an unknown slug so a renamed or removed item fails the build instead of printing "undefined".
export const getItem = (slug) => {
  const found = itemsBySlug[slug];
  if (!found) throw new Error(`Unknown menu item: ${slug} (was it removed from menu.json?)`);
  return found;
};

export const findItem = (slug) => itemsBySlug[slug] || null;

// Items in the "meal" categories (full meals with sides and a drink), each once.
export const mealItems = [...new Set(categories.filter((c) => c.meal).flatMap((c) => c.items))];

// ---------- formatting ----------
// Never prints $0.00, null or undefined: a missing value reads "Not listed".

export const NOT_LISTED = "Not listed";

export const formatPrice = (price) => (typeof price === "number" ? `$${price.toFixed(2)}` : NOT_LISTED);

const fmt = (n) => n.toLocaleString("en-US");

// Accepts { min, max } (menu data) or [min, max] (calculator totals).
export const calorieRange = (calories) => {
  if (!calories) return null;
  const [min, max] = Array.isArray(calories) ? calories : [calories.min, calories.max];
  return typeof min === "number" && typeof max === "number" ? [min, max] : null;
};

export const formatCalories = (calories, suffix = " cal") => {
  const range = calorieRange(calories);
  if (!range) return `Calories ${NOT_LISTED.toLowerCase()}`;
  const [min, max] = range;
  return min === max ? `${fmt(min)}${suffix}` : `${fmt(min)}–${fmt(max)}${suffix}`;
};

export const priceRange = (items) => {
  const prices = items.map((item) => item.price).filter((p) => typeof p === "number");
  if (!prices.length) return NOT_LISTED;
  const [min, max] = [Math.min(...prices), Math.max(...prices)];
  return min === max ? formatPrice(min) : `${formatPrice(min)}–${formatPrice(max)}`;
};

export const priceOf = (slug) => formatPrice(getItem(slug).price);
export const caloriesOf = (slug) => formatCalories(getItem(slug).calories);
