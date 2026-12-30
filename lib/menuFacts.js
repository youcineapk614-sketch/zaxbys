// Allergen and nutrition rows for every menu item (from data/menu-data/facts.json, built by the import).
import { allItems, categories } from "@/data/menu";
import { ALLERGEN_LABELS, itemFacts, plainName } from "@/lib/itemSeo";

export const ALLERGEN_KEYS = Object.keys(ALLERGEN_LABELS);

// The item's regular category (not Featured / Limited Time), for grouping and labels.
const mainCategoryOf = (item) =>
  categories.find((c) => !c.promo && c.items.includes(item)) || categories.find((c) => c.items.includes(item));

export const factRows = allItems.map((item) => {
  const f = itemFacts(item.slug);
  const category = mainCategoryOf(item);
  return {
    slug: item.slug,
    name: plainName(item.name),
    href: item.href,
    category: category ? plainName(category.name) : "",
    categoryId: category?.id || "",
    basis: f.basis || null,
    review: f.review || null,
    allergens: f.allergens || null,
    nutrition: f.nutrition || null,
    calories: item.calories,
  };
});

// Items whose own guide entry lists no `allergen` in any version (basis "item" only: a meal whose
// parts are listed separately can't be called free of anything).
export const itemsWithout = (allergen) =>
  factRows.filter((row) => row.basis === "item" && row.allergens?.[allergen] === "no");

export const countWith = (allergen) =>
  factRows.filter((row) => row.allergens && ["yes", "some"].includes(row.allergens[allergen])).length;

export const countListed = () => factRows.filter((row) => row.allergens).length;
