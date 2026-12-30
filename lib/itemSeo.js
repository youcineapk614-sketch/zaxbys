// Search copy for item pages, built only from the item's own data (menu.json via the import):
// title, meta description, intro and FAQs. Nothing here states a fact the data doesn't hold.
import facts from "@/data/menu-data/facts.json";
import { itemAliases } from "@/data/itemKeywords";
import { allergenReview } from "@/data/allergenReview";
import { formatCalories, formatPrice } from "@/data/menu";
import { site } from "@/data/site";
import { formatDate, formatMonthYear } from "@/lib/format";

export const ALLERGEN_LABELS = {
  milk: "Milk",
  egg: "Egg",
  wheat: "Wheat",
  soy: "Soy",
  shellfish: "Shellfish",
  fish: "Fish",
  peanut: "Peanut",
  tree_nut: "Tree nut",
  sesame: "Sesame",
};

// "The House Zalad®" -> "The House Zalad"; "Zaxbys™ Signature Sandwich" -> "Zaxby's Signature Sandwich"
export const plainName = (name) =>
  name.replace(/[®™©]/g, "").replace(/^Zaxbys\b/, "Zaxby's").replace(/\s+,/g, ",").replace(/\s+/g, " ").trim();

// For headings like "Customize Your House Zalad" (no leading "The")
export const shortName = (name) => plainName(name).replace(/^The /, "");

// "Zaxby's House Zalad" (no doubled brand, no leading "The")
export const brandedName = (name) => {
  const plain = plainName(name);
  return /^Zaxby/i.test(plain) ? plain : `Zaxby's ${plain.replace(/^The /, "")}`;
};

// Allergens of items in data/allergenReview.js are withheld (shown as unknown).
export const itemFacts = (slug) => {
  const f = facts[slug] || { basis: null, allergens: null, nutrition: null };
  return allergenReview[slug] ? { ...f, allergens: null, nutrition: null, review: allergenReview[slug] } : f;
};
export const aliasesOf = (slug) => itemAliases[slug] || [];

const list = (words) => (words.length < 3 ? words.join(" and ") : `${words.slice(0, -1).join(", ")}, and ${words.at(-1)}`);

const sizePrices = (item) => (item.sizes?.options || []).map((o) => o.price).filter((p) => typeof p === "number");

function priceSentence(item) {
  const prices = sizePrices(item);
  const defaultSize = item.sizes?.options.find((o) => o.default);
  if (prices.length > 1) {
    const min = Math.min(...prices);
    const max = Math.max(...prices);
    if (min !== max) return `${formatPrice(min)} to ${formatPrice(max)} depending on size${defaultSize?.price != null ? ` (${formatPrice(defaultSize.price)} for ${defaultSize.name})` : ""}`;
  }
  return item.price != null ? formatPrice(item.price) : null;
}

// Allergens for one item, in words. Returns null when Zaxby's guide doesn't list the item.
export function allergenSentence(slug) {
  const { basis, allergens } = itemFacts(slug);
  if (!allergens) return null;
  const yes = Object.keys(ALLERGEN_LABELS).filter((k) => allergens[k] === "yes").map((k) => ALLERGEN_LABELS[k].toLowerCase());
  const some = Object.keys(ALLERGEN_LABELS).filter((k) => allergens[k] === "some").map((k) => ALLERGEN_LABELS[k].toLowerCase());
  const parts = [];
  if (yes.length) parts.push(`it contains ${list(yes)}`);
  if (some.length) parts.push(`${basis === "parts" ? "some of the parts you can choose contain" : "some versions contain"} ${list(some)}`);
  if (!parts.length) return "Zaxby's nutrition guide lists none of the 9 major allergens for it";
  return `According to Zaxby's nutrition guide, ${parts.join("; ")}`;
}

export function itemTitle(item) {
  return `${brandedName(item.name)} Price, Calories & Nutrition`;
}

export function itemDescription(item) {
  const name = brandedName(item.name);
  const price = item.price != null ? formatPrice(item.price) : null;
  const cal = item.calories ? formatCalories(item.calories) : null;
  const facts = [price && `costs ${price}`, cal && `has ${cal}`].filter(Boolean).join(" and ");
  const aliases = aliasesOf(item.slug);
  const text = `${name}${facts ? ` ${facts}` : ""}${aliases.length ? ` (also called ${aliases[0]})` : ""}. See sizes, options, nutrition facts and allergens, updated ${formatMonthYear(site.modified)}.`;
  return text.length > 160 ? `${text.slice(0, 157).replace(/\s+\S*$/, "")}…` : text;
}

// Short paragraph under the photo: the answers to "how much / how many calories / where on the menu".
export function itemIntro(item, categoryNames) {
  const name = brandedName(item.name);
  const price = priceSentence(item);
  const { nutrition } = itemFacts(item.slug);
  const sentences = [];
  if (price) sentences.push(`The ${name} costs ${price} at the Zaxby's store we checked on ${formatDate(site.lastUpdated)}.`);
  if (item.calories) {
    const extra = typeof nutrition?.protein_g === "number" ? `, and Zaxby's nutrition guide lists ${nutrition.protein_g} g of protein` : "";
    sentences.push(`It has ${formatCalories(item.calories, " calories")}${extra}.`);
  }
  if (categoryNames.length) sentences.push(`You'll find it on the Zaxby's ${list(categoryNames)} menu.`);
  return sentences.join(" ");
}

// FAQs for one item. Every answer is read from the item's data.
export function itemFaqs(item, categoryNames) {
  const name = shortName(item.name);
  const faqs = [];
  const price = priceSentence(item);
  if (price) {
    faqs.push({
      q: `How much is the ${name} at Zaxby's?`,
      a: `The ${name} costs ${price} at the Zaxby's store we checked (${site.priceStore?.address || "one store"}) on ${formatDate(site.lastUpdated)}. Prices vary by location, so your store may charge a little more or less.`,
    });
  }
  if (item.calories) {
    const { nutrition } = itemFacts(item.slug);
    const macros = nutrition
      ? [["total_fat_g", "fat"], ["carbs_g", "carbs"], ["protein_g", "protein"]]
          .filter(([key]) => typeof nutrition[key] === "number")
          .map(([key, label]) => `${nutrition[key]} g ${label}`)
      : [];
    const macro = macros.length ? ` Zaxby's nutrition guide lists ${list(macros)} for it.` : "";
    faqs.push({
      q: `How many calories are in the ${name}?`,
      a: `The ${name} has ${formatCalories(item.calories, " calories")}${item.calories.min !== item.calories.max ? ", depending on the options you choose" : ""}.${macro}`,
    });
  }
  if (item.description) faqs.push({ q: `What comes with the ${name}?`, a: item.description });
  if (item.sizes?.options.length > 1) {
    faqs.push({
      q: `What sizes does the ${name} come in?`,
      a: `${list(item.sizes.options.map((o) => (o.price != null ? `${o.name} (${formatPrice(o.price)})` : o.name)))}.`,
    });
  }
  const allergens = allergenSentence(item.slug);
  faqs.push({
    q: `What allergens are in the ${name}?`,
    a: allergens
      ? `${allergens}. Kitchens share fryers and prep areas, so check with your restaurant if you have a food allergy.`
      : itemFacts(item.slug).review
        ? `We can't confirm its allergens: ${itemFacts(item.slug).review} Ask your restaurant before ordering if you have a food allergy.`
        : `Zaxby's nutrition guide does not list the ${name}, so we can't show its allergens. Ask your restaurant before ordering if you have a food allergy.`,
  });
  const groups = (item.customization || []).map((g) => g.name).filter(Boolean);
  if (groups.length) {
    faqs.push({
      q: `Can I customize the ${name}?`,
      a: `Yes. Zaxby's lets you choose: ${list([...new Set(groups)])}. The options section on this page shows every choice and its price.`,
    });
  }
  if (categoryNames.length) {
    faqs.push({ q: `Where is the ${name} on the Zaxby's menu?`, a: `It's listed under ${list(categoryNames)}.` });
  }
  return faqs;
}
