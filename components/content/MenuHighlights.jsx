import Link from "next/link";
import { calorieRange, formatCalories, formatPrice, getCategory } from "@/data/menu";

// Quick picks computed from the data: cheapest, lightest and most filling item.
// Items without a price or calories are left out of the pick they can't be ranked in.
export default function MenuHighlights({ heading, categoryIds }) {
  const items = [...new Set(categoryIds.flatMap((id) => getCategory(id).items))];
  const priced = items.filter((i) => typeof i.price === "number");
  const counted = items.filter((i) => calorieRange(i.calories));
  const first = (list, fn) => [...list].sort(fn)[0];
  const picks = [
    { label: "Lowest price", item: first(priced, (a, b) => a.price - b.price), value: (i) => formatPrice(i.price) },
    { label: "Lightest pick", item: first(counted, (a, b) => a.calories.min - b.calories.min), value: (i) => formatCalories(i.calories) },
    { label: "Most filling", item: first(counted, (a, b) => b.calories.max - a.calories.max), value: (i) => formatCalories(i.calories) },
  ].filter((pick) => pick.item);

  return (
    <div>
      {heading && <h2 className="mb-4 text-2xl font-extrabold sm:text-3xl">{heading}</h2>}
      <dl className="grid gap-3 sm:grid-cols-3">
        {picks.map(({ label, item, value }) => (
          <div key={label} className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-black/5">
            <dt className="text-xs font-bold uppercase tracking-[0.15em] text-brand-red">{label}</dt>
            <dd className="mt-1">
              <Link href={item.href} className="block font-display text-lg font-bold text-brand-navy hover:text-brand-red">
                {item.name}
              </Link>
              <span className="text-sm text-ink/70">{value(item)}</span>
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
