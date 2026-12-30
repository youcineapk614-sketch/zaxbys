// Menu import settings, shared by scripts/menu-update.mjs and the site.
// The export folder from Menu Auto is read-only input; everything the site uses is generated from it.

// Folder the owner drops the export into (menu.json + pictures + MENU-HANDOFF-ZAXBYS.md).
export const menuSourceDir = "research";

// Generated, committed data: data/menu-data/index.json + data/menu-data/items/<page_slug>.json
export const menuDataDir = "data/menu-data";

// Public URL base of the copied pictures (files live in public/images/menu).
export const menuImageBase = "/images/menu";

// Shown when an item or option has no picture, or its picture is missing.
export const menuImagePlaceholder = "/images/menu-placeholder.svg";

// Item pages live under the guide page of their category: /<section>/<slug>, e.g.
// /drinks-menu/handcrafted-lemonade. Each section is a content page in data/pages.
// An item's section comes from its first category (brand order) that isn't a promo category
// ("specials"); an item that is only in promo categories goes to /specials.
// Slug and section are both fixed in data/menu-slugs.json on first import and never change after,
// so URLs stay the same even if Zaxby's moves the item to another category.
// A new category in the export must be added here, or the import stops and names it.
// The order here is the order of the Menu links in the navbar and footer.
export const menuSections = {
  specials: { label: "Specials", categories: ["featured-items", "exclusive-offers-limited-time-items"] },
  "chicken-fingers": { label: "Chicken Fingers", categories: ["fingerz-wings-meals"] },
  sandwiches: { label: "Sandwiches", categories: ["sandwich-meals"] },
  "salads-menu": { label: "Salads", categories: ["zalads"] },
  sides: { label: "Sides", categories: ["sides-fingerz-wings-extras"] },
  desserts: { label: "Desserts", categories: ["treats"] },
  "kids-meals": { label: "Kids Meals", categories: ["kids-meals"] },
  sauces: { label: "Sauces", categories: ["sauces-dressings"] },
  "drinks-menu": { label: "Drinks", categories: ["drinks"] },
  "family-meals": { label: "Family Meals", categories: ["zax-packz"] },
  "catering-menu": {
    label: "Catering",
    categories: ["platters", "catering-bundles", "zalad-platters", "boxed-lunches", "sides-desserts-sauces-drinks"],
  },
};
export const promoSection = "specials";

// category slug -> section slug
export const sectionOfCategory = Object.fromEntries(
  Object.entries(menuSections).flatMap(([section, { categories }]) => categories.map((category) => [category, section]))
);

// Takes an item with { section, slug } (the summaries in data/menu-data/index.json)
export const itemPath = (item) => `/${item.section}/${item.slug}`;
