import Link from "next/link";
import { allItems, calorieRange, categories, formatCalories, formatPrice } from "@/data/menu";

function Ranking({ title, items, tone }) {
  return (
    <div className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-black/5">
      <p className={`px-5 py-3 font-display font-bold text-white ${tone}`}>{title}</p>
      <ul className="divide-y divide-black/5">
        {items.map((item) => (
          <li key={item.id} className="flex justify-between gap-3 px-5 py-3 text-sm">
            <Link href={item.href} className="font-medium text-brand-navy hover:text-brand-red">{item.name}</Link>
            <span className="whitespace-nowrap text-ink/65">{formatCalories(item.calories)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

// Calorie overview built from menu data: lightest/heaviest picks plus a full table per category.
export default function NutritionTable({ heading }) {
  const cateringIds = categories.filter((c) => c.group === "catering").map((c) => c.id);
  const midpoint = (item) => item.calories.min + item.calories.max;
  // Individual items: not only sold in catering categories, with known calories
  const individual = allItems
    .filter((item) => calorieRange(item.calories) && item.calories.min > 0 && item.categories.some((id) => !cateringIds.includes(id)))
    .sort((a, b) => midpoint(a) - midpoint(b));
  const lightest = individual.filter((item) => item.calories.min >= 300).slice(0, 5);
  const heaviest = individual.slice(-5).reverse();

  return (
    <div>
      {heading && <h2 className="mb-4 text-2xl font-extrabold sm:text-3xl">{heading}</h2>}
      <div className="grid gap-4 sm:grid-cols-2">
        <Ranking title="Lightest meals & items" items={lightest} tone="bg-emerald-700" />
        <Ranking title="Highest-calorie items" items={heaviest} tone="bg-brand-red" />
      </div>

      <div className="mt-8 space-y-4">
        {categories.map((category) => (
          <details key={category.id} className="group overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-black/5">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-4 sm:px-5 font-display text-lg font-bold text-brand-navy [&::-webkit-details-marker]:hidden">
              {category.name}
              <span className="shrink-0 whitespace-nowrap text-sm font-medium text-ink/65">
                {category.items.length} items <span className="ml-2 inline-block transition-transform group-open:rotate-180">▾</span>
              </span>
            </summary>
            <table className="w-full text-left text-sm">
              <thead className="bg-cream text-brand-navy">
                <tr>
                  <th scope="col" className="px-4 py-2 font-semibold sm:px-5">Item</th>
                  <th scope="col" className="px-4 py-2 text-right font-semibold sm:px-5">Calories</th>
                  <th scope="col" className="hidden px-5 py-2 text-right font-semibold sm:table-cell">Price</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/5">
                {category.items.map((item) => (
                  <tr key={item.id}>
                    <th scope="row" className="px-4 py-2.5 font-medium text-brand-navy sm:px-5">
                      <Link href={item.href} className="hover:text-brand-red hover:underline">{item.name}</Link>
                    </th>
                    <td className="whitespace-nowrap px-4 py-2.5 text-right text-ink/75 sm:px-5">{formatCalories(item.calories)}</td>
                    <td className="hidden px-5 py-2.5 text-right text-ink/60 sm:table-cell">{formatPrice(item.price)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </details>
        ))}
      </div>
    </div>
  );
}
