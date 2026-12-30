import AllergenFilter from "./AllergenFilter";
import { ALLERGEN_KEYS, factRows } from "@/lib/menuFacts";
import { ALLERGEN_LABELS } from "@/lib/itemSeo";

const code = { yes: "y", some: "s", no: "n" };

// Content block: the full allergen table (data from Zaxby's nutrition guide via the menu import).
export default function AllergenMenu({ heading, intro }) {
  const rows = factRows.map((row) => ({
    slug: row.slug,
    name: row.name,
    href: row.href,
    category: row.category,
    basis: row.basis,
    review: Boolean(row.review),
    a: ALLERGEN_KEYS.map((key) => code[row.allergens?.[key]] || "-").join(""),
  }));

  return (
    <div>
      {heading && <h2 className="mb-4 text-2xl font-extrabold sm:text-3xl">{heading}</h2>}
      {intro && <p className="mb-4 leading-relaxed text-ink/80">{intro}</p>}
      <ul className="mb-4 flex flex-wrap gap-x-5 gap-y-1 text-xs text-ink/70">
        <li><strong className="text-brand-red">Yes</strong>: every version contains it</li>
        <li><strong className="text-amber-800">Some</strong>: only some versions or choices do</li>
        <li><strong className="text-emerald-800">No</strong>: not listed for any version</li>
        <li><strong>?</strong>: not in Zaxby&apos;s nutrition guide</li>
      </ul>
      <AllergenFilter rows={rows} allergens={ALLERGEN_KEYS.map((key) => ALLERGEN_LABELS[key])} />
    </div>
  );
}
