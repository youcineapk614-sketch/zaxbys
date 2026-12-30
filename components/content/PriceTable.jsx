import Link from "next/link";
import { formatCalories, formatPrice, getCategory } from "@/data/menu";

// Full price + calorie table for one or more categories, grouped by category when there are several.
export default function PriceTable({ heading, intro, categoryIds, note }) {
  const groups = categoryIds.map((id) => getCategory(id));

  return (
    <div>
      {heading && <h2 className="mb-4 text-2xl font-extrabold sm:text-3xl">{heading}</h2>}
      {intro && <p className="mb-4 leading-relaxed text-ink/80">{intro}</p>}
      <div className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-black/5">
        <table className="w-full text-left text-sm">
          <thead className="bg-brand-navy text-white">
            <tr>
              <th scope="col" className="px-4 py-3 font-semibold sm:px-5">Item</th>
              <th scope="col" className="px-4 py-3 text-right font-semibold sm:px-5">Price</th>
              <th scope="col" className="hidden px-4 py-3 text-right font-semibold sm:table-cell sm:px-5">Calories</th>
            </tr>
          </thead>
          {groups.map((category) => (
            <tbody key={category.id} className="divide-y divide-black/5">
              {groups.length > 1 && (
                <tr className="bg-cream">
                  <th colSpan={3} scope="colgroup" className="px-4 py-2 font-display text-sm font-bold text-brand-red sm:px-5">
                    {category.name}
                  </th>
                </tr>
              )}
              {category.items.map((item) => (
                <tr key={item.id}>
                  <th scope="row" className="px-4 py-2.5 font-medium text-brand-navy sm:px-5">
                    <Link href={item.href} className="hover:text-brand-red hover:underline">{item.name}</Link>
                    <span className="block text-xs font-normal text-ink/65 sm:hidden">{formatCalories(item.calories)}</span>
                  </th>
                  <td className="whitespace-nowrap px-4 py-2.5 text-right font-bold text-brand-red sm:px-5">{formatPrice(item.price)}</td>
                  <td className="hidden whitespace-nowrap px-4 py-2.5 text-right text-ink/70 sm:table-cell sm:px-5">
                    {formatCalories(item.calories)}
                  </td>
                </tr>
              ))}
            </tbody>
          ))}
        </table>
      </div>
      <p className="mt-3 text-xs text-ink/65">{note || "Prices from one Zaxby's store; your local Zaxby's may charge more or less."}</p>
    </div>
  );
}
