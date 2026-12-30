// Server-only: reads one item's page data from data/menu-data/items/<page_slug>.json.
// Each item page gets only its own file, so the full menu never ships to the browser.
import fs from "node:fs";
import path from "node:path";
import { menuDataDir } from "@/menu.config.mjs";

const itemsDir = path.join(process.cwd(), menuDataDir, "items");

export function readMenuItem(slug) {
  // page_slugs are [a-z0-9-]; anything else can't be a file we wrote
  if (!/^[a-z0-9-]+$/.test(slug)) return null;
  const file = path.join(itemsDir, `${slug}.json`);
  if (!fs.existsSync(file)) return null;
  return JSON.parse(fs.readFileSync(file, "utf8"));
}

// The Chicken Finger Plate's side choices on its "Regular" size, as { first, second }: lists of
// { name, price } with plain names ("coleslaw", "large fries"). Empty lists if the import changes shape.
const sideNames = { Fries: "fries", "Large Fries": "large fries", Slaw: "coleslaw", Toast: "Texas toast" };
export function plateSides() {
  const size = readMenuItem("chicken-finger-plate")?.customization?.find((group) => /size/i.test(group.name))?.options?.find((option) => option.name === "Regular");
  const side = (pattern) =>
    (size?.groups?.find((group) => pattern.test(group.name))?.options || []).map((option) => ({ name: sideNames[option.name] || option.name, price: option.price }));
  return { first: side(/first side/i), second: side(/second side/i) };
}
