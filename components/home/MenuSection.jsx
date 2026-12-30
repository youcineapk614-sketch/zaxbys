import Image from "@/components/ui/Img";
import Link from "next/link";
import Carousel from "@/components/ui/Carousel";
import MenuItemCard from "@/components/ui/MenuItemCard";
import { calorieRange, formatCalories, priceRange } from "@/data/menu";

// Price/calorie ranges computed from the data so they never go stale (items without a value are skipped).
function categoryStats(items) {
  const ranges = items.map((item) => calorieRange(item.calories)).filter(Boolean);
  const calories = ranges.length
    ? formatCalories([Math.min(...ranges.map((r) => r[0])), Math.max(...ranges.map((r) => r[1]))], "")
    : "Not listed";
  return [
    { label: "Items", value: items.length },
    { label: "Price", value: priceRange(items) },
    { label: "Calories", value: calories },
  ];
}

// First sentence becomes a bold lead so the intro can be skimmed.
function splitLead(text) {
  if (!text) return [null, null];
  const match = text.match(/^(.+?[.!?])\s+(.+)$/s);
  return match ? [match[1], match[2]] : [text, ""];
}

// `deferRender`: skip layout/paint until the section nears the viewport (long home page).
// `currentPath`: the page this section is shown on, so the guide-page link isn't shown on that page itself
export default function MenuSection({ category, index, deferRender = false, currentPath = null }) {
  const [lead, rest] = splitLead(category.intro);

  return (
    <section
      id={category.id}
      className={`scroll-mt-44 py-12 sm:py-14 ${index % 2 ? "bg-cream/60" : ""} ${deferRender ? "defer-render" : ""}`}
      aria-labelledby={`${category.id}-heading`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-7 grid gap-5 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-10">
          <div className="max-w-[65ch]">
            <div className="flex items-center gap-3 sm:gap-4">
              <Image
                src={category.image}
                alt={`${category.name} icon`}
                width={56}
                height={56}
                className="size-12 shrink-0 rounded-full ring-4 ring-brand-yellow/40 sm:size-14"
              />
              <div>
                <h2 id={`${category.id}-heading`} className="text-2xl font-extrabold leading-tight sm:text-3xl">
                  Zaxby&apos;s {category.name} Menu
                </h2>
              </div>
            </div>
            {lead && (
              <p className="mt-4 text-base leading-7 text-ink/75 sm:text-[17px] sm:leading-[1.8]">
                <span className="font-semibold text-brand-navy">{lead}</span> {rest}
              </p>
            )}
          </div>

          <div className="flex flex-col gap-3 lg:w-[25rem]">
            <dl className="grid grid-cols-3 divide-x divide-black/5 rounded-2xl bg-white shadow-sm ring-1 ring-black/5">
              {categoryStats(category.items).map((stat) => (
                <div key={stat.label} className="px-2 py-3 text-center sm:px-3">
                  <dt className="text-[11px] font-semibold uppercase tracking-wider text-ink/60">{stat.label}</dt>
                  {/* Ranges like $10.29–$13.59 wrap after the dash on phones instead of running into the next box */}
                  <dd className="mt-0.5 font-display text-sm font-extrabold text-brand-navy sm:whitespace-nowrap sm:text-base">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
            {category.pageLink && category.pageLink !== currentPath && (
              <Link
                href={category.pageLink}
                className="inline-flex items-center justify-center gap-1 rounded-full border-2 border-brand-red px-4 py-2 text-sm font-bold text-brand-red transition hover:bg-brand-red hover:text-white"
              >
                View full {category.shortName} menu →
              </Link>
            )}
          </div>
        </div>

        {/* Every category uses the same side-scroll carousel, whatever its item count */}
        <Carousel id={category.id} label={`${category.name} items`}>
          {category.items.map((item) => (
            <MenuItemCard key={item.id} item={item} />
          ))}
        </Carousel>
      </div>
    </section>
  );
}
