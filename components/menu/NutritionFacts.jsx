// Nutrition facts and allergens for one item: the item itself, its sizes, and its variants
// (top-level options with their own facts, e.g. Fried / Grilled / Garden on a Zalad).
// Values come from Zaxby's nutrition guide; anything missing reads "Not listed".
import SwipeHint from "@/components/ui/SwipeHint";

const columns = [
  ["calories", "Calories", ""],
  ["total_fat_g", "Fat", "g"],
  ["saturated_fat_g", "Sat. fat", "g"],
  ["trans_fat_g", "Trans fat", "g"],
  ["cholesterol_mg", "Cholesterol", "mg"],
  ["sodium_mg", "Sodium", "mg"],
  ["carbs_g", "Carbs", "g"],
  ["fiber_g", "Fiber", "g"],
  ["sugars_g", "Sugars", "g"],
  ["protein_g", "Protein", "g"],
];

const allergens = [
  ["allergen_milk", "Milk"],
  ["allergen_egg", "Egg"],
  ["allergen_wheat", "Wheat"],
  ["allergen_soy", "Soy"],
  ["allergen_shellfish", "Shellfish"],
  ["allergen_fish", "Fish"],
  ["allergen_peanut", "Peanut"],
  ["allergen_tree_nut", "Tree nut"],
  ["allergen_sesame", "Sesame"],
];

const value = (n, unit) => (typeof n === "number" ? `${n.toLocaleString("en-US")}${unit}` : "Not listed");

function allergenText(nutrition) {
  const known = allergens.filter(([key]) => typeof nutrition[key] === "boolean");
  if (!known.length) return "Not listed";
  const contains = known.filter(([key]) => nutrition[key]).map(([, label]) => label);
  return contains.length ? contains.join(", ") : "None of the 9 major allergens listed";
}

// rows: [{ label, nutrition }]
// allergenWarning: set for items in data/allergenReview.js; their listed allergens are not shown.
// partsAllergens: for items the guide lists only by their parts (a meal's Fingerz, sides, sauces),
// the allergen sentence built from those parts (lib/itemSeo allergenSentence).
export default function NutritionFacts({ rows, allergenWarning, partsAllergens }) {
  if (allergenWarning) {
    return (
      <p className="rounded-2xl border-l-4 border-brand-red bg-brand-red/5 p-5 text-sm leading-relaxed text-ink/80">
        <strong className="text-brand-navy">Nutrition facts and allergens not confirmed.</strong> {allergenWarning} Ask your
        restaurant before ordering if you have a food allergy.
      </p>
    );
  }
  if (!rows.length && partsAllergens) {
    return (
      <div className="space-y-3 rounded-2xl bg-white p-5 text-sm leading-relaxed text-ink/80 shadow-sm ring-1 ring-black/5">
        <p>
          <strong className="text-brand-navy">Allergens:</strong> {partsAllergens}. Which ones apply depends on the Fingerz, sides,
          sauces and drink you pick.
        </p>
        <p className="text-ink/65">
          <strong className="text-brand-navy">Nutrition facts:</strong> Zaxby&apos;s official site and nutrition guide give no
          nutrition totals for this item as a whole, only for some of its parts. We don&apos;t estimate one, so no table is shown.
        </p>
      </div>
    );
  }
  if (!rows.length) {
    return (
      <p className="rounded-2xl border-l-4 border-brand-yellow bg-white p-5 text-sm leading-relaxed text-ink/75 shadow-sm ring-1 ring-black/5">
        <strong className="text-brand-navy">Not available from Zaxby&apos;s.</strong> Zaxby&apos;s official site and nutrition
        guide don&apos;t list nutrition facts or allergens for this item, so we don&apos;t show any. If you have a food allergy,
        ask your restaurant before ordering.
      </p>
    );
  }

  return (
    <div>
      <SwipeHint />
      <div className="overflow-x-auto rounded-2xl bg-white shadow-sm ring-1 ring-black/5">
        <table className="w-full min-w-[46rem] text-left text-sm">
          <thead className="bg-brand-navy text-white">
            <tr>
              <th scope="col" className="sticky left-0 bg-brand-navy px-4 py-3 font-semibold">Option</th>
              {columns.map(([key, label]) => (
                <th key={key} scope="col" className="whitespace-nowrap px-3 py-3 text-right font-semibold">{label}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-black/5">
            {rows.map((row, i) => (
              <tr key={`${row.label}-${i}`} className={i % 2 ? "" : "bg-cream/60"}>
                <th scope="row" className={`sticky left-0 px-4 py-2.5 font-medium text-brand-navy ${i % 2 ? "bg-white" : "bg-cream"}`}>
                  {row.label}
                </th>
                {columns.map(([key, , unit]) => (
                  <td key={key} className={`whitespace-nowrap px-3 py-2.5 text-right tabular-nums ${key === "calories" ? "font-bold text-brand-red" : "text-ink/75"}`}>
                    {value(row.nutrition[key], unit)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h3 className="mb-2 mt-6 font-display text-lg font-bold text-brand-navy">Allergens</h3>
      <ul className="divide-y divide-black/5 rounded-2xl bg-white shadow-sm ring-1 ring-black/5">
        {rows.map((row, i) => (
          <li key={`${row.label}-${i}`} className="flex flex-col gap-0.5 px-4 py-2.5 text-sm sm:flex-row sm:gap-3">
            <span className="font-medium text-brand-navy sm:w-56 sm:shrink-0">{row.label}</span>
            <span className="text-ink/75">Contains: {allergenText(row.nutrition)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
