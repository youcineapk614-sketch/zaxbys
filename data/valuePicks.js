// Server-only: "Best value" comparisons for the home page, worked out from the menu import so every
// number moves with the next `npm run menu:update`. Reads full item files (sizes and option prices)
// through lib/menuItems.js, which never reaches the browser.
//
// A missing item or option throws, so a renamed or removed item fails the build instead of printing
// a wrong saving. Added 2026-12-03.
import { readMenuItem } from "@/lib/menuItems";
import { findItem, formatPrice, getCategory, getItem } from "./menu";

const round = (n) => Math.round(n * 100) / 100;
const money = (n) => formatPrice(round(n));

const itemFile = (slug) => {
  const item = readMenuItem(slug);
  if (!item) throw new Error(`valuePicks: no item file for ${slug}`);
  return item;
};

// Price of one size, e.g. sizePrice("traditional-wings", /^20 /)
const sizePrice = (slug, pattern) => {
  const option = itemFile(slug).sizes?.options.find((o) => pattern.test(o.name));
  if (typeof option?.price !== "number") throw new Error(`valuePicks: no size ${pattern} on ${slug}`);
  return option.price;
};

// First priced option anywhere in an item's option tree whose name matches (and, optionally, that
// sits under a top-level choice matching `under`, e.g. "Sandwich Only").
const optionPrice = (slug, pattern, under) => {
  const walk = (groups, inside) => {
    for (const group of groups || []) {
      for (const option of group.options || []) {
        const nowInside = inside || !under || under.test(option.name);
        if (nowInside && pattern.test(option.name) && typeof option.price === "number") return option.price;
        const found = walk(option.groups, nowInside);
        if (found != null) return found;
      }
    }
    return null;
  };
  const price = walk(itemFile(slug).customization, false);
  if (price == null) throw new Error(`valuePicks: no option ${pattern} on ${slug}`);
  return price;
};

const price = (slug) => {
  const value = getItem(slug).price;
  if (typeof value !== "number") throw new Error(`valuePicks: ${slug} has no price`);
  return value;
};

// ---------- the comparisons ----------

const wings20 = price("20-wings-for-20");
const wings30 = price("30-wings-for-30");
const trad = { 10: sizePrice("traditional-wings", /^10 /), 20: sizePrice("traditional-wings", /^20 /) };
const bone = { 10: sizePrice("boneless-wings", /^10 /), 20: sizePrice("boneless-wings", /^20 /) };

const fingerz = { 5: sizePrice("chicken-fingerz", /^5 /), 10: sizePrice("chicken-fingerz", /^10 /), 20: sizePrice("chicken-fingerz", /^20 /) };
const largeFries = sizePrice("crinkle-fries", /^Large/);
const regularFries = sizePrice("crinkle-fries", /^Regular/);
const smallDrink = sizePrice("drink", /^Small/);

const zaxPack = price("chicken-fingerz-zax-packz");
const zaxPackTea = price("chicken-fingerz-zax-pack-w-gallon-of-tea");
const gallonTea = price("gallon-of-sweet-tea");

const bundle = price("sauce-the-hallz-bundle");
const bundleParts = {
  "a 40-Fingerz platter": sizePrice("chicken-fingerz-platter", /^Regular/),
  "a House Zalad Platter (it comes with the Texas Toast Platter)": price("house-zalad-platter"),
  "a gallon of Sweet Tea": gallonTea,
  "a 12-cookie platter": sizePrice("cookie-platter", /^Regular/),
};
const partNames = Object.keys(bundleParts);
const bundleSeparate = Object.values(bundleParts).reduce((sum, n) => sum + n, 0);

// Sandwich meals: what the meal adds over the sandwich alone, vs. fries + a small drink bought separately
const sandwichMeals = getCategory("sandwich-meals").items
  .map((item) => {
    try {
      return { name: item.name, meal: item.price, alone: optionPrice(item.id, /./, /^Sandwich Only$/) };
    } catch {
      return null; // a sandwich meal without a "Sandwich Only" choice just isn't compared
    }
  })
  .filter((s) => s && typeof s.meal === "number");
const mealExtras = sandwichMeals.map((s) => round(s.meal - s.alone));
const sidesSeparate = round(regularFries + smallDrink);

const perPiece = (total, count) => money(total / count);

export const valuePicks = [
  {
    title: "20 Wings for $20",
    href: getItem("20-wings-for-20").href,
    deal: money(wings20),
    saves: money(trad[20] - wings20),
    text: `20 Traditional Wings cost ${money(trad[20])} at the regular price, so the deal saves ${money(trad[20] - wings20)}. With boneless wings (${money(bone[20])} for 20) it saves ${money(bone[20] - wings20)}.`,
  },
  {
    title: "30 Wings for $30",
    href: getItem("30-wings-for-30").href,
    deal: money(wings30),
    saves: money(trad[20] + trad[10] - wings30),
    text: `Buying 20 + 10 Traditional Wings costs ${money(trad[20] + trad[10])}, so the deal saves ${money(trad[20] + trad[10] - wings30)}; on boneless (${money(bone[20] + bone[10])}) it saves ${money(bone[20] + bone[10] - wings30)}.`,
  },
  {
    title: "Sauce The Hallz Bundle",
    href: getItem("sauce-the-hallz-bundle").href,
    deal: money(bundle),
    saves: money(bundleSeparate - bundle),
    text: `Ordered one by one, ${partNames.slice(0, -1).join(", ")} and ${partNames.at(-1)} cost ${money(bundleSeparate)}, so the catering bundle saves ${money(bundleSeparate - bundle)}.`,
  },
  {
    title: "Zax Pack with a Gallon of Tea",
    href: getItem("chicken-fingerz-zax-pack-w-gallon-of-tea").href,
    deal: money(zaxPackTea),
    saves: money(zaxPack + gallonTea - zaxPackTea),
    text: `A Chicken Fingerz Zax Packz (${money(zaxPack)}) plus a gallon of Sweet Tea (${money(gallonTea)}) is ${money(zaxPack + gallonTea)}; the combo is ${money(zaxPack + gallonTea - zaxPackTea)} less.`,
  },
  {
    title: "Chicken Fingerz Zax Packz",
    href: getItem("chicken-fingerz-zax-packz").href,
    deal: money(zaxPack),
    saves: null,
    text:
      zaxPack > fingerz[20] + 2 * largeFries
        ? `It costs only ${money(zaxPack - fingerz[20] - 2 * largeFries)} more than 20 Fingerz and 2 large fries bought separately (${money(fingerz[20] + 2 * largeFries)}), and adds 4 slices of Texas Toast and 4 sauces.`
        : `It costs ${money(fingerz[20] + 2 * largeFries - zaxPack)} less than 20 Fingerz and 2 large fries bought separately (${money(fingerz[20] + 2 * largeFries)}), and adds 4 slices of Texas Toast and 4 sauces.`,
  },
  ...(sandwichMeals.length
    ? [{
        title: "Make it a sandwich meal",
        href: getCategory("sandwich-meals").pageLink,
        deal: null,
        saves: null,
        text: `Regular fries and a small drink cost ${money(sidesSeparate)} on their own, but turning a sandwich into a meal adds only ${money(Math.min(...mealExtras))}–${money(Math.max(...mealExtras))}.`,
      }]
    : []),
];

// Chicken Fingerz by the piece: the price per Finger drops as the order grows
export const fingerzPerPiece = [5, 10, 20].map((count) => ({ count, price: money(fingerz[count]), each: perPiece(fingerz[count], count) }));

// Short summary for the FAQ
export const bestValueSummary = `The biggest savings are on the wing deals: 20 Wings for $20 saves ${valuePicks[0].saves} and 30 Wings for $30 saves ${valuePicks[1].saves} on traditional wings compared with regular prices. For groups, the Sauce The Hallz catering bundle saves ${valuePicks[2].saves}, and Chicken Fingerz get cheaper per piece as the order grows (${fingerzPerPiece[0].each} each for 5, ${fingerzPerPiece[2].each} each for 20).`;

// Add-on prices people share as "secret menu" hacks (from the item option lists)
const addon = (slug, pattern) => (findItem(slug) ? optionPrice(slug, pattern) : null);
export const addonPrices = {
  bacon: addon("3-nibblerz", /^Add Bacon$/),
  cheese: addon("3-nibblerz", /^Add American Cheese$/),
  lettuce: addon("3-nibblerz", /^Add Lettuce$/),
  tomato: addon("3-nibblerz", /^Add Tomato(es)?$/),
  frySeasoning: addon("crinkle-fries", /Seasoning$/),
};
