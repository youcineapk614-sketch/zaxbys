import { getImageProps } from "next/image";
import CategoryBar from "./CategoryBar";

// Category intro + sticky category bar wrapping the menu sections.
// The sections are passed as children so the bar stays stuck while they scroll past
// (a sticky element only sticks inside its parent). Server component: only CategoryBar hydrates.
export default function CategoryNav({ categories, itemCount, children }) {
  // Top-level categories vs. those under a parent heading (e.g. "Feed a Crowd"), in menu order.
  const groups = [];
  for (const category of categories) {
    const title = category.parent || "Everyday menu";
    let group = groups.find((g) => g.title === title);
    if (!group) groups.push((group = { title, names: [] }));
    group.names.push(category.name);
  }

  const barItems = categories.map(({ id, name, shortName, image }) => ({
    id,
    shortName,
    imgProps: getImageProps({ src: image, alt: `${name} icon`, fill: true, sizes: "64px", className: "scale-125 object-cover" }).props,
  }));

  return (
    <>
      <section id="menu-categories" className="scroll-mt-16 pt-16" aria-labelledby="categories-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <h2 id="categories-heading" className="text-3xl font-extrabold sm:text-4xl">
            Browse Zaxby&apos;s Menu Categories
          </h2>
          <p className="mt-3 max-w-[65ch] text-base leading-7 text-ink/75 sm:text-[17px]">
            <span className="font-semibold text-brand-navy">
              The Zaxby&apos;s menu has {categories.length} sections and {itemCount} items.
            </span>{" "}
            Tap any category below to jump to its prices and calories, or tap an item for its full details.
          </p>
          <dl className="mt-5 grid max-w-4xl gap-3 sm:grid-cols-2">
            {groups.map((group) => (
              <div key={group.title} className="rounded-2xl bg-cream px-5 py-4">
                <dt className="text-xs font-bold uppercase tracking-[0.15em] text-brand-red">{group.title}</dt>
                <dd className="mt-1 text-sm leading-6 text-ink/80">{group.names.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <div>
        <CategoryBar categories={barItems} />
        {children}
      </div>
    </>
  );
}
