// Import the Menu Auto export (zaxbys/menu.json + pictures) into the site.
//
//   npm run menu:update
//
// Reads the export folder (never edits it) and regenerates, from scratch:
//   data/menu-data/index.json             categories in the brand's order + a small summary per item
//   data/menu-data/items/<page_slug>.json one file per item page (trimmed option tree, sizes, nutrition)
//   data/menu-data/facts.json             allergens + nutrition per item (allergen page, nutrition chart)
//   public/images/menu/**                 the pictures, copied to clean URL-safe names
// Items that left the menu lose their files, so their pages 404 on the next build.
//
// Fixed URLs: an item's URL (/<section>/<slug>) is set the first time it is imported and never
// changes after that. data/menu-slugs.json (committed, never wiped) maps each item `key` to its URL
// slug and section. If Zaxby's later renames the item, changes its page_slug or moves it to another
// category, the site keeps the old URL (the report says so). A removed item keeps its entry, so it
// gets the same URL back if it returns. Sections are set up in menu.config.mjs.
// Two exceptions, both redirected (next.config.mjs): a slug that only carried the item key to tell
// same-name items apart takes the clean page_slug once the export has one (`previous`), and an item
// the export merged into another (merged_keys) points to it (`mergedInto`).
// See zaxbys/MENU-HANDOFF-ZAXBYS.md for the data format.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { menuDataDir, menuSourceDir, promoSection, sectionOfCategory } from "../menu.config.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const sourceDir = path.join(root, menuSourceDir);
const dataDir = path.join(root, menuDataDir);
const imageOutDir = path.join(root, "public", "images", "menu");

const menuFile = path.join(sourceDir, "menu.json");
if (!fs.existsSync(menuFile)) {
  console.error(`menu.json not found in ${sourceDir}`);
  process.exit(1);
}
const menu = JSON.parse(fs.readFileSync(menuFile, "utf8"));

// Every category needs a section (the guide page its items live under) before anything is written.
const unmapped = menu.categories.filter((category) => !sectionOfCategory[category.slug]);
if (unmapped.length) {
  console.error("New categories in menu.json have no section in menu.config.mjs (menuSections):");
  for (const category of unmapped) console.error(`  - ${category.slug} (${category.name}${category.parent ? `, under ${category.parent}` : ""})`);
  console.error("Add each one to a section, then run the import again. Nothing was changed.");
  process.exit(1);
}

// ---------- pictures ----------

// The guide puts pictures in images/, but exports may also have them next to menu.json.
// Owners may convert formats (e.g. .avif -> .webp), and some tools save "–" as "#U2013",
// so files are matched on folder + name with the extension ignored and those escapes decoded.
const decodeName = (name) => name.replace(/#U([0-9A-Fa-f]{4})/g, (_, hex) => String.fromCharCode(parseInt(hex, 16)));
const matchKey = (relPath) => decodeName(relPath).replace(/\\/g, "/").replace(/\.[^./]+$/, "").normalize("NFC").toLowerCase();

const sourceFiles = new Map(); // matchKey -> absolute path
function indexImages(dir, rel = "") {
  if (!fs.existsSync(dir)) return;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const relPath = rel ? `${rel}/${entry.name}` : entry.name;
    const abs = path.join(dir, entry.name);
    if (entry.isDirectory()) indexImages(abs, relPath);
    else if (/\.(webp|avif|png|jpe?g|gif)$/i.test(entry.name)) {
      const key = matchKey(relPath);
      if (!sourceFiles.has(key)) sourceFiles.set(key, abs);
    }
  }
}
indexImages(path.join(sourceDir, "images")); // preferred location
indexImages(sourceDir); // fallback: pictures beside menu.json ("images/..." keys from above win)

const slugPart = (text) =>
  decodeName(text)
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[®™©’']/g, "")
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "") || "image";

const copied = new Map(); // source absolute path -> public relative path
const usedNames = new Set();
const missingImages = new Set();

// Returns the picture's path relative to the public image base, or null (placeholder) when missing.
function resolveImage(imageFile) {
  if (!imageFile) return null;
  const abs = sourceFiles.get(matchKey(imageFile)) || sourceFiles.get(matchKey(`images/${imageFile}`));
  if (!abs) {
    missingImages.add(imageFile);
    return null;
  }
  if (copied.has(abs)) return copied.get(abs);

  const parts = imageFile.replace(/\\/g, "/").split("/").filter((p) => p && p !== "original" && p !== "images");
  const dirs = parts.slice(0, -1).map(slugPart);
  const base = slugPart(parts.at(-1).replace(/\.[^.]+$/, ""));
  const ext = path.extname(abs).toLowerCase();
  let rel = [...dirs, `${base}${ext}`].join("/");
  for (let n = 2; usedNames.has(rel); n++) rel = [...dirs, `${base}-${n}${ext}`].join("/");
  usedNames.add(rel);

  const dest = path.join(imageOutDir, rel);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.copyFileSync(abs, dest);
  copied.set(abs, rel);
  return rel;
}

// ---------- trimming ----------

const NUTRITION_KEYS = ["calories", "total_fat_g", "saturated_fat_g", "trans_fat_g", "cholesterol_mg", "sodium_mg", "carbs_g", "fiber_g", "sugars_g", "protein_g"];
const ALLERGEN_KEYS = ["allergen_milk", "allergen_egg", "allergen_wheat", "allergen_soy", "allergen_shellfish", "allergen_fish", "allergen_peanut", "allergen_tree_nut", "allergen_sesame", "sensitivity_msg", "sensitivity_gluten"];

function trimNutrition(n) {
  if (!n) return null;
  const out = {};
  for (const key of [...NUTRITION_KEYS, ...ALLERGEN_KEYS]) out[key] = n[key] ?? null;
  return out;
}

const trimCalories = (c) => (c && c.min != null && c.max != null ? { min: c.min, max: c.max } : null);

// Zaxby's puts health warnings in the option tree as a required step: a soda carries a "Nutrition
// Alert" group whose only choices are "HIGH SUGAR" pictures (the warning text cut into images).
// It is a label, not a choice, so the option gets `alert` ("HIGH SUGAR") and the step is dropped.
const isAlertGroup = (g) =>
  /alert/i.test(g.name || g.label || "") && (g.options || []).length > 0 && g.options.every((o) => o.price == null && !o.groups?.length);

// Only fields the item page shows; empty/false values are dropped to keep each page small.
function trimOption(o) {
  const out = { name: o.name };
  if (o.price != null) out.price = o.price;
  if (o.price_type) out.priceType = o.price_type;
  if (o.display_price != null) {
    out.displayPrice = o.display_price;
    if (o.display_price_type) out.displayPriceType = o.display_price_type;
  }
  if (o.heat) out.heat = o.heat;
  if (o.default) out.default = true;
  if (o.available === false) out.unavailable = true;
  const calories = trimCalories(o.calories);
  if (calories) out.calories = calories;
  const image = resolveImage(o.image_file);
  if (image) out.image = image;
  else if (o.image_file) out.image = null; // had a picture that is missing: show the placeholder
  const alert = (o.groups || []).find(isAlertGroup);
  if (alert) out.alert = alert.options[0].name;
  const groups = (o.groups || []).filter((g) => !isAlertGroup(g));
  if (groups.length) out.groups = groups.map(trimGroup);
  return out;
}

function trimGroup(g) {
  const out = { name: g.name || g.label || g.title };
  if (g.description) out.description = g.description;
  if (g.required != null) out.required = g.required;
  if (g.min != null) out.min = g.min;
  if (g.max != null) out.max = g.max;
  if (g.choice) out.choice = g.choice;
  if (g.go_big) out.goBig = g.go_big;
  out.options = (g.options || []).map(trimOption);
  return out;
}

// Variants: top-level options carrying their own nutrition (e.g. Fried / Grilled / Garden on a Zalad).
function variantsOf(item) {
  const rows = [];
  for (const group of item.customization || []) {
    for (const option of group.options || []) {
      if (option.nutrition && !rows.some((r) => r.group === group.name && r.name === option.name)) {
        rows.push({ group: group.name, name: option.name, nutrition: trimNutrition(option.nutrition) });
      }
    }
  }
  return rows;
}

// ---------- facts (allergen page, nutrition chart, item FAQs) ----------

const ALLERGENS = ["milk", "egg", "wheat", "soy", "shellfish", "fish", "peanut", "tree_nut", "sesame"];

// Every nutrition record an item has: the item, each size, each variant (e.g. Fried / Grilled).
function nutritionRecords(page) {
  return [page.nutrition, ...(page.sizes?.options || []).map((o) => o.nutrition), ...page.variants.map((v) => v.nutrition)].filter(Boolean);
}

// Per allergen: "yes" (every version lists it), "some" (only some versions), "no", or null (no data).
function allergenSummary(records) {
  const out = {};
  for (const name of ALLERGENS) {
    const values = records.map((r) => r[`allergen_${name}`]).filter((v) => typeof v === "boolean");
    out[name] = !values.length ? null : values.every(Boolean) ? "yes" : values.some(Boolean) ? "some" : "no";
  }
  return out;
}

// Nutrition records deeper in the option tree: the parts you pick (a Fingerz count, a sauce, a side).
function partRecords(groups, out = []) {
  for (const group of groups || []) {
    for (const option of group.options || []) {
      if (option.nutrition) out.push(option.nutrition);
      partRecords(option.groups, out);
    }
  }
  return out;
}

// basis "item": the guide lists the item (or its sizes/variants) itself.
// basis "parts": only the parts you choose are listed, so an allergen found in a part is shown as
// "some" (depends on your choices), never "yes"; nutrition totals are not given.
function factsOf(page, rawItem) {
  const records = nutritionRecords(page);
  if (records.length) {
    const listed = page.nutrition || records[0];
    return {
      basis: "item",
      allergens: allergenSummary(records),
      nutrition: Object.fromEntries(NUTRITION_KEYS.map((key) => [key, listed[key] ?? null])),
    };
  }
  const parts = partRecords(rawItem.customization);
  if (!parts.length) return { basis: null, allergens: null, nutrition: null };
  const allergens = allergenSummary(parts);
  for (const key of Object.keys(allergens)) if (allergens[key] === "yes") allergens[key] = "some";
  return { basis: "parts", allergens, nutrition: null };
}

// ---------- catering copies ----------

// Zaxby's lists some items twice: on the regular menu and as a separate product on the catering
// ("Feed a Crowd") menu. The export merges copies that are fully identical (merged_keys + merged_items);
// copies that differ stay separate items. We show every copy on the main item's page instead of a page
// of its own: a copy is an item only in catering categories with the same name and price as exactly
// one item outside them. Its catering listings point to the main item, its URL redirects there, and
// when anything about it differs (options, calories, description), the main page shows the catering
// version under a "Catering menu" tab.
const cateringCategories = new Set(menu.categories.filter((category) => category.parent).map((category) => category.slug));
const plainKey = (name) => name.replace(/[®™©]/g, "").replace(/\s+/g, " ").trim().toLowerCase();
const onlyCatering = (item) => item.category_slugs?.length > 0 && item.category_slugs.every((slug) => cateringCategories.has(slug));
const copyOf = new Map(); // copy key -> main item
for (const copy of menu.items.filter(onlyCatering)) {
  const mains = menu.items.filter((other) => other !== copy && !onlyCatering(other) && plainKey(other.name) === plainKey(copy.name) && other.price === copy.price);
  if (mains.length === 1) copyOf.set(copy.key, mains[0]);
}
const pageItems = menu.items.filter((item) => !copyOf.has(item.key));
// Every key that stands for another item: our catering copies and the export's merged_keys
const aliasOf = new Map(copyOf);
for (const item of menu.items) for (const key of item.merged_keys || []) aliasOf.set(String(key), item);
// The catering copies of an item, from both sources, as { category_slugs, customization }
const copiesOf = (item) => [...[...copyOf].filter(([, main]) => main === item).map(([key]) => menu.items.find((i) => i.key === key)), ...(item.merged_items || [])];

// A copy gets a "Catering menu" tab when anything a customer sees differs from the main item:
// its choices (names, prices, defaults), its calories or its description.
const cleanText = (text) => String(text ?? "").replace(/[®™©]/g, "").replace(/\s+/g, " ").trim().toLowerCase();
function optionShape(groups) {
  return JSON.stringify(
    (groups || []).map((group) => [cleanText(group.name), (group.options || []).map((o) => [cleanText(o.name), o.price ?? null, Boolean(o.default), JSON.parse(optionShape(o.groups))])])
  );
}
const differsFrom = (item, copy) =>
  (copy.customization?.length > 0 && optionShape(copy.customization) !== optionShape(item.customization)) ||
  (copy.calories != null && JSON.stringify(trimCalories(copy.calories)) !== JSON.stringify(trimCalories(item.calories))) ||
  (copy.description != null && cleanText(copy.description) !== cleanText(item.description));

// ---------- fixed URL slugs ----------

// { "<key>": { slug: our fixed URL slug, section: our fixed URL section, source: Zaxby's latest page_slug, name } }
const slugFile = path.join(root, "data", "menu-slugs.json");
const slugMap = fs.existsSync(slugFile) ? JSON.parse(fs.readFileSync(slugFile, "utf8")) : {};
const takenSlugs = new Set(Object.values(slugMap).map((entry) => entry.slug));
const keptSlugs = []; // Zaxby's changed the page_slug or category; we kept the URL

// The section an item would get today: its first non-promo category in brand order, else promo.
function sectionNow(item) {
  const sections = menu.categories.filter((category) => category.item_keys.includes(item.key)).map((category) => sectionOfCategory[category.slug]);
  return sections.find((section) => section !== promoSection) || sections[0] || promoSection;
}

const newPaths = [];
const cleanedSlugs = []; // a number-only suffix dropped: old URL redirects to the clean one
const keySuffix = (key) => `-${String(key).toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
for (const item of pageItems) {
  if (!item.page_slug) continue;
  let entry = slugMap[item.key];
  const section = sectionNow(item);
  let previous = entry?.previous || [];
  if (!entry) {
    // New item: take Zaxby's page_slug, unless another item (even a removed one) already owns it
    let slug = item.page_slug;
    if (takenSlugs.has(slug)) slug = `${item.page_slug}${keySuffix(item.key)}`;
    entry = { slug, section };
    takenSlugs.add(slug);
    newPaths.push(`/${section}/${slug}`);
  } else if (
    // The only exception to fixed URLs: the slug carried the item key just to tell two same-name items
    // apart (e.g. gallon-of-tea-576116). Once the export gives a clean, free page_slug, take it and
    // redirect the old URL (see `previous`, used by next.config.mjs).
    entry.slug.endsWith(keySuffix(item.key)) &&
    !item.page_slug.endsWith(keySuffix(item.key)) &&
    !takenSlugs.has(item.page_slug)
  ) {
    const oldPath = `/${entry.section || section}/${entry.slug}`;
    previous = [...new Set([...previous, entry.slug])];
    takenSlugs.add(item.page_slug);
    entry = { ...entry, slug: item.page_slug };
    cleanedSlugs.push(`${oldPath} -> /${entry.section || section}/${entry.slug}`);
  } else {
    const url = `/${entry.section || section}/${entry.slug}`;
    if (entry.source && entry.source !== item.page_slug) keptSlugs.push(`${item.name}: Zaxby's now uses "${item.page_slug}", URL stays ${url}`);
    if (entry.section && entry.section !== section) keptSlugs.push(`${item.name}: its category now points to /${section}, URL stays ${url}`);
  }
  slugMap[item.key] = {
    slug: entry.slug,
    section: entry.section || section,
    source: item.page_slug,
    name: item.name,
    ...(previous.length && { previous }),
  };
}

// Catering copies (ours and the export's merged_keys) have no page: their old URLs redirect to the
// main item. A copy never imported before gets an entry too, so its URL is reserved.
const mergedCopies = [];
for (const [key, main] of aliasOf) {
  const copy = menu.items.find((item) => item.key === key);
  let old = slugMap[key];
  if (!old && copy) {
    const slug = takenSlugs.has(copy.page_slug) ? `${copy.page_slug}${keySuffix(key)}` : copy.page_slug;
    takenSlugs.add(slug);
    old = { slug, section: sectionNow(copy) };
  }
  if (!old) continue;
  // Only a copy that had its own page until now needs its URL redirected
  const hadPage = Boolean(old.section && !old.mergedInto);
  if (old.mergedInto !== String(main.key)) mergedCopies.push(`${old.section ? `/${old.section}/` : ""}${old.slug} -> ${main.name}${hadPage ? " (redirects)" : ""}`);
  slugMap[key] = {
    ...old,
    ...(copy && { source: copy.page_slug, name: copy.name }),
    mergedInto: String(main.key),
    ...((hadPage || old.redirect) && { redirect: true }),
  };
}
// Our URL slug and section for an item (every other file uses these, never page_slug directly)
const urlSlug = (item) => slugMap[item.key]?.slug;
const urlSection = (item) => slugMap[item.key]?.section;

// ---------- build ----------

fs.rmSync(dataDir, { recursive: true, force: true });
fs.rmSync(imageOutDir, { recursive: true, force: true });
fs.mkdirSync(path.join(dataDir, "items"), { recursive: true });
fs.mkdirSync(imageOutDir, { recursive: true });

const problems = [];
const byKey = new Map();
const slugs = new Set();
for (const item of pageItems) {
  if (!item.page_slug) problems.push(`item ${item.key} (${item.name}) has no page_slug`);
  else if (slugs.has(urlSlug(item))) problems.push(`duplicate URL slug ${urlSlug(item)}`);
  slugs.add(urlSlug(item));
  byKey.set(item.key, item);
}

// A category lists a catering copy as its main item (once per category)
const categories = menu.categories.map((category) => ({
  name: category.name,
  slug: category.slug,
  parent: category.parent ?? null,
  items: [
    ...new Set(
      category.item_keys
        .map((key) => {
          const item = byKey.get(key) || aliasOf.get(key);
          if (!item) problems.push(`category ${category.slug} points to unknown item key ${key}`);
          return item && urlSlug(item);
        })
        .filter(Boolean)
    ),
  ],
}));
const categoryOrder = new Map(menu.categories.map((category, i) => [category.slug, i]));

const categorySlugByName = new Map(menu.categories.map((c) => [c.name, c.slug]));
const summaries = {};
const facts = {};
let biggest = { slug: "", kb: 0 };

const copiesWithTab = [];
for (const item of pageItems) {
  if (!urlSlug(item)) continue; // no page_slug: already reported as a problem
  const slug = urlSlug(item);
  const image = resolveImage(item.image_file);
  const copies = copiesOf(item);
  const ownCategories = item.category_slugs?.length ? item.category_slugs : (item.categories || []).map((n) => categorySlugByName.get(n));
  // Its own categories plus its catering copies', in brand order
  const itemCategories = [...new Set([...ownCategories, ...copies.flatMap((copy) => copy.category_slugs || [])])]
    .filter(Boolean)
    .sort((a, b) => (categoryOrder.get(a) ?? 99) - (categoryOrder.get(b) ?? 99));
  const tabCopy = copies.find((copy) => differsFrom(item, copy));
  if (tabCopy) copiesWithTab.push(item.name);

  // Small summary: imported by the home page, tables and calculators (ships to the browser in the calculators).
  summaries[slug] = {
    slug,
    section: urlSection(item),
    name: item.name,
    price: item.price ?? null,
    calories: trimCalories(item.calories),
    image,
    badge: item.badge || null,
    categories: itemCategories,
  };

  const page = {
    slug,
    section: urlSection(item),
    name: item.name,
    description: item.description || null,
    price: item.price ?? null,
    calories: trimCalories(item.calories),
    image,
    badge: item.badge || null,
    categories: itemCategories,
    url: item.url || null,
    purchaseLimit: item.purchase_limit ?? null,
    goBig: item.go_big || null,
    sizes: item.sizes
      ? {
          group: item.sizes.group,
          caloriesPerSize: item.sizes.calories_per_size !== false,
          options: item.sizes.options.map((o) => ({
            name: o.name,
            price: o.price ?? null,
            calories: trimCalories(o.calories),
            default: Boolean(o.default),
            nutrition: trimNutrition(o.nutrition),
          })),
        }
      : null,
    nutrition: trimNutrition(item.nutrition),
    variants: variantsOf(item),
    customization: (item.customization || []).map(trimGroup),
    // The catering menu's version of this item, when anything differs (see differsFrom). Calories and
    // description only when they differ from the main item's; the options always (the tab shows them).
    cateringVersion: tabCopy
      ? {
          categories: (tabCopy.category_slugs || []).map((s) => menu.categories.find((c) => c.slug === s)?.name).filter(Boolean),
          url: tabCopy.url || null,
          calories:
            JSON.stringify(trimCalories(tabCopy.calories)) !== JSON.stringify(trimCalories(item.calories)) ? trimCalories(tabCopy.calories) : null,
          description: tabCopy.description && cleanText(tabCopy.description) !== cleanText(item.description) ? tabCopy.description : null,
          customization: (tabCopy.customization?.length ? tabCopy.customization : item.customization || []).map(trimGroup),
        }
      : null,
  };

  facts[slug] = factsOf(page, item);
  const json = JSON.stringify(page);
  if (json.length / 1024 > biggest.kb) biggest = { slug, kb: Math.round(json.length / 1024) };
  fs.writeFileSync(path.join(dataDir, "items", `${slug}.json`), json);
}

const index = {
  brand: menu.brand,
  brandName: menu.brand_name || null,
  scrapedAt: menu.scraped_at,
  exportedAt: menu.exported_at || null,
  store: menu.store,
  nutritionGuide: menu.nutrition_guide || null,
  categories,
  items: summaries,
};
fs.writeFileSync(path.join(dataDir, "index.json"), `${JSON.stringify(index, null, 1)}\n`);
// Tiny file for the last-updated date and store, so pages that only need those don't import the index.
const meta = { scrapedAt: index.scrapedAt, store: index.store, itemCount: pageItems.length, categoryCount: categories.length };
fs.writeFileSync(path.join(dataDir, "meta.json"), `${JSON.stringify(meta, null, 1)}\n`);
fs.writeFileSync(path.join(dataDir, "facts.json"), `${JSON.stringify(facts)}\n`);
fs.writeFileSync(slugFile, `${JSON.stringify(slugMap, null, 1)}\n`);

// ---------- report ----------

const itemCount = pageItems.length;
const listings = categories.reduce((sum, c) => sum + c.items.length, 0);
console.log(`Menu scraped at ${menu.scraped_at} (store #${menu.store?.id})`);
console.log(`Items: ${itemCount} pages | Categories: ${categories.length} | Listings: ${listings}`);
console.log(`Pictures copied: ${copied.size} -> public/images/menu`);
console.log(`Largest item file: ${biggest.slug} (${biggest.kb} KB)`);
if (newPaths.length && newPaths.length < itemCount) {
  console.log(`New items (new URLs): ${newPaths.length}`);
  for (const url of newPaths) console.log(`  + ${url}`);
}
if (keptSlugs.length) {
  console.log(`Renamed by Zaxby's, URL kept the same: ${keptSlugs.length}`);
  for (const line of keptSlugs) console.log(`  - ${line}`);
}
if (cleanedSlugs.length) {
  console.log(`Number dropped from the URL (old URL redirects): ${cleanedSlugs.length}`);
  for (const line of cleanedSlugs) console.log(`  - ${line}`);
}
if (mergedCopies.length) {
  console.log(`Catering copies now shown on their main item's page: ${mergedCopies.length}`);
  for (const line of mergedCopies) console.log(`  - ${line}`);
}
console.log(`Catering copies: ${aliasOf.size} (on the main item's page); with a "Catering menu" tab: ${copiesWithTab.length ? copiesWithTab.join(", ") : "none"}`);
const gone = Object.entries(slugMap).filter(([key, entry]) => !byKey.has(key) && !entry.mergedInto);
if (gone.length) console.log(`Items not in this export (their pages 404; URL kept if they return): ${gone.map(([, e]) => (e.section ? `/${e.section}/${e.slug}` : e.slug)).join(", ")}`);
if (missingImages.size) {
  console.log(`Missing pictures (placeholder shown): ${missingImages.size}`);
  for (const file of missingImages) console.log(`  - ${file}`);
}
if (problems.length) {
  console.error(`\nProblems:\n${problems.map((p) => `  - ${p}`).join("\n")}`);
  process.exit(1);
}
console.log("Done. Next: npm run build (or npm run dev) to check, then commit and push.");
