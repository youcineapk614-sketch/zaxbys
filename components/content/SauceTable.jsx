import DataTable from "@/components/ui/DataTable";
import { readMenuItem } from "@/lib/menuItems";
import { ALLERGEN_LABELS, plainName } from "@/lib/itemSeo";

// Content block: every sauce, dressing or dry rub Zaxby's offers as an extra, read from that item's
// option list in the menu import. Heat is Zaxby's own label; allergens come from its nutrition guide.
// `flavors` adds our own one-line taste notes by sauce name (names not in the list get none).

const heatLabel = { MILD: "Mild", MEDIUM: "Medium", HOT: "Hot" };

function allergenList(nutrition) {
  if (!nutrition) return "Not listed";
  const found = Object.entries(ALLERGEN_LABELS).filter(([key]) => nutrition[`allergen_${key}`]).map(([, label]) => label);
  return found.length ? found.join(", ") : "None listed";
}

export default function SauceTable({ heading, intro, itemSlug, flavors = {}, showHeat = true, note }) {
  const item = readMenuItem(itemSlug);
  const group = item?.customization?.[0];
  if (!group) return null;

  const rows = group.options.map((option) => {
    const name = plainName(option.name);
    const variant = item.variants.find((v) => v.name === option.name);
    const row = [name];
    if (Object.keys(flavors).length) row.push(flavors[name] || "–");
    if (showHeat) row.push(heatLabel[option.heat] || "Not labeled");
    row.push(allergenList(variant?.nutrition));
    return row;
  });
  const columns = [
    "Name",
    ...(Object.keys(flavors).length ? ["Flavor"] : []),
    ...(showHeat ? ["Zaxby's heat label"] : []),
    "Allergens listed",
  ];

  return (
    <div>
      {heading && <h2 className="mb-4 text-2xl font-extrabold sm:text-3xl">{heading}</h2>}
      {intro && <p className="mb-4 leading-relaxed text-ink/80">{intro}</p>}
      <DataTable columns={columns} rows={rows} note={note} />
    </div>
  );
}
