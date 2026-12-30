import Link from "next/link";
import { factRows } from "@/lib/menuFacts";
import SwipeHint from "@/components/ui/SwipeHint";

// Content block: full nutrition chart for every item Zaxby's nutrition guide lists (one row per item,
// the values the guide gives for the item as listed). Grouped by menu category.

const columns = [
  ["calories", "Cal", ""],
  ["total_fat_g", "Fat", "g"],
  ["saturated_fat_g", "Sat fat", "g"],
  ["sodium_mg", "Sodium", "mg"],
  ["carbs_g", "Carbs", "g"],
  ["sugars_g", "Sugar", "g"],
  ["protein_g", "Protein", "g"],
];

const cell = (n, unit) => (typeof n === "number" ? `${n.toLocaleString("en-US")}${unit}` : "–");

export default function NutritionChart({ heading, intro }) {
  const listed = factRows.filter((row) => row.nutrition);
  const groups = [...new Set(listed.map((row) => row.category))].map((category) => ({
    category,
    rows: listed.filter((row) => row.category === category),
  }));

  return (
    <div>
      {heading && <h2 className="mb-4 text-2xl font-extrabold sm:text-3xl">{heading}</h2>}
      {intro && <p className="mb-4 leading-relaxed text-ink/80">{intro}</p>}
      <SwipeHint />
      <div className="overflow-x-auto rounded-2xl bg-white shadow-sm ring-1 ring-black/5">
        <table className="w-full min-w-[40rem] text-left text-sm">
          <thead className="bg-brand-navy text-white">
            <tr>
              <th scope="col" className="sticky left-0 bg-brand-navy px-3 py-3 font-semibold">Item</th>
              {columns.map(([key, label]) => (
                <th key={key} scope="col" className="whitespace-nowrap px-2 py-3 text-right font-semibold">{label}</th>
              ))}
            </tr>
          </thead>
          {groups.map((group) => (
            <tbody key={group.category} className="divide-y divide-black/5">
              <tr className="bg-cream">
                <th scope="colgroup" colSpan={columns.length + 1} className="px-3 py-2 font-display font-bold text-brand-navy">
                  {group.category}
                </th>
              </tr>
              {group.rows.map((row) => (
                <tr key={row.slug}>
                  <th scope="row" className="sticky left-0 bg-white px-3 py-2 font-medium">
                    <Link href={row.href} className="text-brand-navy hover:text-brand-red">{row.name}</Link>
                  </th>
                  {columns.map(([key, , unit]) => (
                    <td key={key} className={`whitespace-nowrap px-2 py-2 text-right tabular-nums ${key === "calories" ? "font-bold text-brand-red" : "text-ink/75"}`}>
                      {cell(row.nutrition[key], unit)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          ))}
        </table>
      </div>
      <p className="mt-2 text-xs text-ink/65">
        {listed.length} of {factRows.length} items have their own entry in Zaxby&apos;s nutrition guide. Items the guide lists only
        part by part, or doesn&apos;t list, are left out; open an item for what is known about it.
      </p>
    </div>
  );
}
