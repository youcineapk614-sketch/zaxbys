import Link from "next/link";
import Image from "@/components/ui/Img";
import { formatCalories, formatPrice } from "@/data/menu";

// Compact carousel card linking to the item's own page: picture, name, price, calories.
export default function MenuItemCard({ item }) {
  return (
    <Link
      href={item.href}
      className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-black/5 transition hover:shadow-md focus-visible:ring-2 focus-visible:ring-brand-red"
    >
      <div className="relative aspect-[3/2] bg-gradient-to-b from-cream to-white">
        {/* Fixed size instead of fill + sizes: the photo area is ~175-250px wide, so a 1x/2x srcset
            (256w, 384w) covers every screen. With fill, each of the 100+ home page cards carried an
            8-width srcset, sent twice (HTML + RSC payload): ~350 KB of the page. */}
        <Image
          src={item.image}
          alt={item.hasImage ? item.name : ""}
          width={192}
          height={128}
          className="absolute inset-0 h-full w-full object-contain p-1.5 transition-transform group-hover:scale-105"
        />
        {item.badge && (
          <span className="absolute left-2 top-2 rounded-full bg-brand-red px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white">
            {item.badge}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-1 p-3">
        <h3 className="line-clamp-2 font-display text-sm font-bold leading-snug text-brand-navy group-hover:text-brand-red sm:text-base">
          {item.name}
        </h3>
        <p className="mt-auto pt-1 text-lg font-extrabold leading-none text-brand-red">{formatPrice(item.price)}</p>
        <p className="text-xs text-ink/65">{formatCalories(item.calories)}</p>
      </div>
    </Link>
  );
}
