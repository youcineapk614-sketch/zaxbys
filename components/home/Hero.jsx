import LastUpdatedBadge from "@/components/ui/LastUpdatedBadge";
import { site } from "@/data/site";
import { allItems, categories, formatPrice } from "@/data/menu";
import { formatMonthYear } from "@/lib/format";

// Hero images are pre-sized static files (public/images/hero/<name>-<width>.avif|.webp), not
// next/image: the optimizer re-encodes on the first request after every deploy or cache clear,
// which added ~1s to LCP for the first visitors. Plain files are served straight from the CDN.
function HeroPicture({ name, widths, width, height, sizes, alt, className, fetchPriority }) {
  const srcSet = (ext) => widths.map((w) => `/images/hero/${name}-${w}.${ext} ${w}w`).join(", ");
  return (
    <picture>
      <source type="image/avif" srcSet={srcSet("avif")} sizes={sizes} />
      <img
        src={`/images/hero/${name}-${widths.at(-1)}.webp`}
        srcSet={srcSet("webp")}
        sizes={sizes}
        width={width}
        height={height}
        alt={alt}
        fetchPriority={fetchPriority}
        decoding="async"
        className={className}
      />
    </picture>
  );
}

export default function Hero() {
  const prices = allItems.map((item) => item.price).filter((price) => typeof price === "number");
  const lowestPrice = prices.length ? formatPrice(Math.min(...prices)) : null;

  return (
    <section className="relative isolate overflow-hidden bg-brand-navy pb-20 pt-12 sm:pt-16 lg:pb-28">
      <HeroPicture
        name="hero-bg-navy"
        widths={[640, 1080, 1920]}
        width={1920}
        height={900}
        sizes="100vw"
        alt="Illustrated chicken fingers, drumsticks, crinkle fries and sauce cups"
        fetchPriority="high"
        className="absolute inset-0 -z-20 size-full object-cover object-center"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-brand-navy via-brand-navy/90 to-brand-navy/40" />

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.1fr_1fr]">
        <div className="text-white">
          <LastUpdatedBadge date={site.modified} />
          <h1 className="mt-6 text-4xl font-extrabold leading-[1.05] text-white sm:text-5xl xl:text-[3.5rem]">
            Zaxby&apos;s Menu With Prices, Calories &amp; Pictures{" "}
            <span className="text-brand-yellow">({formatMonthYear(site.modified)})</span>
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/80">
            The full Zaxby&apos;s Chicken Fingers &amp; Buffalo Wings menu in one place: current prices,
            calories, nutrition and photos for every Fingerz™ plate, wing meal, Zalad®, and shake, so you
            know what your order will cost before you reach the counter.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#menu-categories"
              className="inline-flex items-center gap-2 rounded-full bg-brand-red px-7 py-3.5 font-bold text-white shadow-lg shadow-brand-red/30 transition hover:bg-brand-red-dark"
            >
              Explore Menu
              <svg className="size-5" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                <path fillRule="evenodd" d="M10 3a.75.75 0 01.75.75v10.69l3.22-3.22a.75.75 0 111.06 1.06l-4.5 4.5a.75.75 0 01-1.06 0l-4.5-4.5a.75.75 0 111.06-1.06l3.22 3.22V3.75A.75.75 0 0110 3z" clipRule="evenodd" />
              </svg>
            </a>
          </div>

          <dl className="mt-10 grid max-w-md grid-cols-3 gap-4 border-t border-white/15 pt-6">
            <div>
              <dt className="text-xs uppercase tracking-wider text-white/60">Categories</dt>
              <dd className="font-display text-2xl font-extrabold text-white">{categories.length}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wider text-white/60">Menu items</dt>
              <dd className="font-display text-2xl font-extrabold text-white">{allItems.length}</dd>
            </div>
            {lowestPrice && (
              <div>
                <dt className="text-xs uppercase tracking-wider text-white/60">Starting at</dt>
                <dd className="font-display text-2xl font-extrabold text-brand-yellow">{lowestPrice}</dd>
              </div>
            )}
          </dl>
        </div>

        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="absolute -inset-4 -z-10 rounded-[2.5rem] bg-brand-yellow/20 blur-2xl" />
          <HeroPicture
            name="menu-overview-navy"
            widths={[400, 640, 900, 1200]}
            width={1200}
            height={1350}
            sizes="(min-width: 1024px) 40vw, 90vw"
            alt="Zaxby's menu guide showing calories by category"
            className="h-auto w-full rounded-[2rem] shadow-2xl ring-4 ring-white/10"
          />
        </div>
      </div>
    </section>
  );
}
