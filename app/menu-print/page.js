// Print-friendly full menu. Source for /public/pdf/zaxbys-menu-with-prices.pdf (see scripts/build-pdf.mjs).
// Designed for US Letter / A4: bigger type than the web tables, zebra rows, one card per category,
// and the everyday and catering menus as separate groups.
import { allItems, calorieRange, categories, formatCalories, formatPrice, priceRange } from "@/data/menu";
import { site } from "@/data/site";
import { formatDate } from "@/lib/format";

export const metadata = {
  title: "Printable Menu",
  robots: { index: false, follow: true },
};

// Top-level categories first, then each parent heading (e.g. "Feed a Crowd") as its own group.
const groups = [];
for (const category of categories) {
  const id = category.parent || "main";
  let group = groups.find((g) => g.id === id);
  if (!group) {
    groups.push(
      (group = {
        id,
        title: category.parent || "Everyday Menu",
        note: category.parent ? "Platters, boxed lunches & party-size sides for groups" : "Meals, sandwiches, Zalads, sides, kids, treats, sauces & drinks",
        categories: [],
      })
    );
  }
  group.categories.push(category);
}

// "530–640" without the "cal" suffix: the column header says it once. Missing calories: a dash.
const calories = (value) => (calorieRange(value) ? formatCalories(value, "") : "–");

// Split categories into two columns of similar height, keeping menu order (left column first).
// Weight = rows + ~3 rows for the card header, so the columns end near the same line.
function splitColumns(list) {
  const weight = (category) => category.items.length + 3;
  const total = list.reduce((sum, category) => sum + weight(category), 0);
  let best = { index: 0, diff: Infinity };
  let running = 0;
  list.forEach((category, i) => {
    running += weight(category);
    const diff = Math.abs(total - 2 * running);
    if (diff < best.diff) best = { index: i + 1, diff };
  });
  return [list.slice(0, best.index), list.slice(best.index)];
}

function CategoryCard({ category }) {
  return (
    // border, not ring: a ring (box-shadow) leaves a stray line on the page a card was pushed off
    <section className="mb-3.5 break-inside-avoid overflow-hidden rounded-xl border border-black/10 bg-white">
      <header className="flex items-center gap-2.5 bg-brand-navy px-3 py-2 text-white">
        {/* eslint-disable-next-line @next/next/no-img-element -- tiny SVG icon */}
        <img src={category.image} alt={`${category.name} icon`} width={26} height={26} className="size-[26px] shrink-0 rounded-full bg-white ring-2 ring-brand-yellow" />
        <h2 className="flex-1 text-[15px] font-extrabold leading-tight text-white">{category.name}</h2>
        <p className="whitespace-nowrap text-right text-[10px] leading-tight text-white/75">
          {category.items.length} items
          <br />
          <span className="font-bold text-brand-yellow">{priceRange(category.items)}</span>
        </p>
      </header>

      <table className="w-full text-[12px] leading-snug">
        <thead>
          <tr className="text-[9px] font-bold uppercase tracking-wider text-ink/55">
            <th className="px-3 pb-0.5 pt-1.5 text-left font-bold">Item</th>
            <th className="px-2 pb-0.5 pt-1.5 text-right font-bold">Calories</th>
            <th className="px-3 pb-0.5 pt-1.5 text-right font-bold">Price</th>
          </tr>
        </thead>
        <tbody>
          {category.items.map((item, i) => (
            <tr key={item.id} className={i % 2 ? "" : "bg-cream"}>
              <td className="px-3 py-1 font-medium text-ink">{item.name}</td>
              <td className="whitespace-nowrap px-2 py-1 text-right tabular-nums text-ink/70">{calories(item.calories)}</td>
              <td className="whitespace-nowrap px-3 py-1 text-right text-[13px] font-extrabold tabular-nums text-brand-red">
                {typeof item.price === "number" ? formatPrice(item.price) : "–"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

export default function MenuPrintPage() {
  const lowest = Math.min(...allItems.map((item) => item.price).filter((price) => typeof price === "number"));
  const domain = site.url.replace(/^https?:\/\//, "");
  const stats = [
    { label: "Categories", value: categories.length },
    { label: "Menu items", value: allItems.length },
    { label: "Starting at", value: formatPrice(lowest) },
  ];

  return (
    <div className="mx-auto max-w-4xl bg-white px-6 py-10 text-ink print:max-w-none print:p-0">
      <style>{`@page { size: letter; margin: 11mm 10mm; }`}</style>

      <header className="mb-3 flex items-center justify-between gap-4 rounded-2xl bg-brand-navy px-5 py-4 text-white">
        <div className="min-w-0">
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-yellow">
            {domain} · Unofficial guide
          </p>
          <h1 className="mt-1 text-[24px] font-extrabold leading-tight text-white">
            Zaxby&apos;s Menu With Prices &amp; Calories
          </h1>
          <p className="mt-1 text-[11.5px] text-white/80">
            Menu checked {formatDate(site.lastUpdated)} · Prices before tax from Zaxby&apos;s #{site.priceStore.id},{" "}
            {site.priceStore.address}
          </p>
        </div>
        <dl className="flex shrink-0 gap-1.5">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse rounded-xl bg-white/10 px-2.5 py-2 text-center">
              <dt className="mt-1 text-[9px] uppercase tracking-wider text-white/70">{stat.label}</dt>
              <dd className="font-display text-xl font-extrabold leading-none text-brand-yellow">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </header>

      <p className="mb-4 px-1 text-[10px] leading-relaxed text-ink/70">
        Calories are per item; a range covers sizes, sauces and sides. A dash means not listed. Menu items and prices
        can vary by location. Some Zaxby&apos;s restaurants may not carry one or two of the items listed here, and some
        may offer one or two extra items. Please check the menu for your store on zaxbys.com or in the Zaxby&apos;s app
        before ordering.
      </p>

      {groups.map((group, index) => (
        <div key={group.id} className={index > 0 ? "mt-2 break-before-page print:mt-0" : ""}>
          <div className="mb-3 flex items-baseline gap-3 border-b-[3px] border-brand-red pb-1">
            <h2 className="text-xl font-extrabold uppercase tracking-wide text-brand-navy">{group.title}</h2>
            <p className="text-[11px] text-ink/65">{group.note}</p>
          </div>
          <div className="grid items-start gap-x-4 sm:grid-cols-2 print:grid-cols-2">
            {splitColumns(group.categories).map((column, i) => (
              <div key={i}>
                {column.map((category) => (
                  <CategoryCard key={category.id} category={category} />
                ))}
              </div>
            ))}
          </div>
        </div>
      ))}

      <footer className="mt-2 break-inside-avoid rounded-xl bg-cream px-4 py-3 text-[9.5px] leading-relaxed text-ink/70">
        <p>
          <strong className="text-brand-navy">Always current at {domain}</strong>: prices, calories and photos for every item,
          plus calorie and price calculators.
        </p>
        <p className="mt-1">{site.disclaimer}</p>
      </footer>
    </div>
  );
}
