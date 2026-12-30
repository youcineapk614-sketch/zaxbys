import Link from "next/link";
import SectionHeading from "@/components/ui/SectionHeading";
import DataTable from "@/components/ui/DataTable";
import { allergens } from "@/data/brandInfo";
import { countListed, countWith } from "@/lib/menuFacts";

// Home page summary; the full per-item chart lives on /allergen-menu.
// "Where it's found" is our own wording; the counts come from Zaxby's nutrition guide (menu import).
const commonSources = [
  ["wheat", "Wheat / Gluten", "Breaded chicken (Fingerz, wings, sandwiches), Texas toast, buns, egg rolls"],
  ["milk", "Milk", "Cheese, milkshakes, ranch and creamy dressings, Texas toast"],
  ["egg", "Egg", "Zax Sauce®, mayonnaise-based sauces and dressings, Cobb Zalad egg"],
  ["soy", "Soy", "Some sauces, dressings and bread products"],
  ["sesame", "Sesame", "Listed for some items; check the full chart"],
];
const rareAllergens = [
  ["peanut", "Peanut"],
  ["tree_nut", "Tree nut"],
  ["fish", "Fish"],
  ["shellfish", "Shellfish"],
];

export default function AllergenSection() {
  const listed = countListed();
  const rows = commonSources.map(([key, label, where]) => [label, where, `${countWith(key)} of ${listed}`]);
  const rare = rareAllergens.filter(([key]) => countWith(key) === 0).map(([, label]) => label);
  if (rare.length) rows.push([rare.join(", "), "Not listed for any current item; cross-contact is still possible", `0 of ${listed}`]);

  return (
    <section id="allergens" className="scroll-mt-20 border-t border-black/5 py-16" aria-labelledby="allergens-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading id="allergens-heading" title={allergens.title} description={allergens.intro} />

        <aside className="mb-8 rounded-2xl border-l-4 border-brand-red bg-brand-red/5 p-5 text-sm leading-relaxed text-ink/80">
          <strong className="text-brand-navy">Always check the official allergen guide.</strong> {allergens.warning}
        </aside>

        <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <h3 className="mb-4 font-display text-xl font-bold">Common Allergens on the Zaxby&apos;s Menu</h3>
            <DataTable columns={["Allergen", "Where it's commonly found", "Items that list it"]} rows={rows} note={allergens.rowsNote} />
          </div>
          <div>
            <h3 className="mb-4 font-display text-xl font-bold">Lower-Risk Picks by Allergy</h3>
            <ul className="space-y-3">
              {allergens.saferPicks.map((pick) => (
                <li key={pick.title} className="rounded-2xl bg-cream p-4">
                  <p className="font-display font-bold text-brand-navy">{pick.title}</p>
                  <p className="mt-1 text-sm text-ink/75">{pick.text}</p>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-xs text-ink/65">Not guaranteed allergen-free; these avoid the most obvious sources.</p>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start gap-3 rounded-2xl bg-brand-navy p-6 text-white sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-2xl text-sm leading-relaxed text-white/80">
            <strong className="text-white">Need item-by-item detail?</strong> The full Zaxby&apos;s allergen menu checks every item
            against all 9 major allergens and lets you hide what you can&apos;t eat.
          </p>
          <Link
            href="/allergen-menu"
            className="shrink-0 rounded-full bg-brand-yellow px-6 py-3 font-bold text-brand-navy transition hover:bg-white"
          >
            Open the allergen menu →
          </Link>
        </div>
      </div>
    </section>
  );
}
