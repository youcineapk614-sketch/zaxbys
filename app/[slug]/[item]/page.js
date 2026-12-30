import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import LastUpdatedBadge from "@/components/ui/LastUpdatedBadge";
import AuthorByline from "@/components/ui/AuthorByline";
import StorePriceNote from "@/components/ui/StorePriceNote";
import Carousel from "@/components/ui/Carousel";
import MenuItemCard from "@/components/ui/MenuItemCard";
import JsonLd from "@/components/ui/JsonLd";
import OptionTree from "@/components/menu/OptionTree";
import MenuVersions from "@/components/menu/MenuVersions";
import NutritionFacts from "@/components/menu/NutritionFacts";
import FAQAccordion from "@/components/ui/FAQAccordion";
import { allItems, categories, findItem, formatCalories, formatPrice, imageUrl } from "@/data/menu";
import { site } from "@/data/site";
import { readMenuItem } from "@/lib/menuItems";
import { aliasesOf, allergenSentence, brandedName, itemDescription, itemFacts, itemFaqs, itemIntro, itemTitle, plainName, shortName } from "@/lib/itemSeo";
import { itemPath, menuSections } from "@/menu.config.mjs";

// One page per menu item at /<section>/<slug> (both fixed in data/menu-slugs.json), under the guide
// page of its category, e.g. /drinks-menu/handcrafted-lemonade. Old /menu/<slug> links 301 here
// (next.config.mjs). Items that leave menu.json 404 after the next build.
export const dynamicParams = false;

export function generateStaticParams() {
  return allItems.map((item) => ({ slug: item.section, item: item.slug }));
}

// The item, only when it is requested under its own section
async function itemFromParams(params) {
  const { slug: section, item: slug } = await params;
  const item = readMenuItem(slug);
  return item && item.section === section ? item : null;
}

export async function generateMetadata({ params }) {
  const item = await itemFromParams(params);
  if (!item) return {};
  const title = itemTitle(item);
  const description = itemDescription(item);
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: itemPath(item) },
    openGraph: {
      type: "article",
      publishedTime: site.published,
      modifiedTime: site.modified,
      title,
      description,
      url: itemPath(item),
      images: item.image ? [{ url: imageUrl(item.image), alt: brandedName(item.name) }] : undefined,
    },
  };
}

// "The House Zalad®" -> "Zaxby's House Zalad®" (keeps the brand's marks, no doubled "Zaxby's")
const listWords = (words) => (words.length < 3 ? words.join(" and ") : `${words.slice(0, -1).join(", ")}, and ${words.at(-1)}`);

const headingName = (name) => (/^Zaxby/i.test(name) ? name : `Zaxby's ${name.replace(/^The /, "")}`);

// Nutrition rows: the item, each size and each variant. A row identical to another is shown once.
function nutritionRows(item) {
  const rows = [];
  const seen = new Set();
  const add = (label, nutrition) => {
    if (!nutrition) return;
    const key = JSON.stringify(nutrition);
    if (seen.has(key)) return;
    seen.add(key);
    rows.push({ label, nutrition });
  };
  for (const option of item.sizes?.options || []) add(option.name, option.nutrition);
  for (const variant of item.variants || []) add(`${variant.group}: ${variant.name}`, variant.nutrition);
  if (item.nutrition && !rows.length) add(item.name, item.nutrition);
  else if (item.nutrition) add(`${item.name} (as listed)`, item.nutrition);
  return rows;
}

function Fact({ label, children }) {
  return (
    <div className="rounded-2xl bg-white/10 px-4 py-3">
      <dt className="text-xs uppercase tracking-wider text-white/60">{label}</dt>
      <dd className="mt-0.5 font-display text-xl font-extrabold text-white">{children}</dd>
    </div>
  );
}

function SectionTitle({ id, children, note }) {
  return (
    <div className="mb-4">
      <h2 id={id} className="text-2xl font-extrabold sm:text-3xl">{children}</h2>
      {note && <p className="mt-1 text-sm text-ink/65">{note}</p>}
    </div>
  );
}

export default async function MenuItemPage({ params }) {
  const item = await itemFromParams(params);
  const summary = item && findItem(item.slug);
  if (!item || !summary) notFound();

  const itemCategories = categories.filter((category) => category.items.includes(summary));
  // Breadcrumb + "More from": the item's regular category if it has one, else its first (promo) one
  const mainCategory = itemCategories.find((c) => !c.promo) || itemCategories[0];
  const related = mainCategory ? mainCategory.items.filter((other) => other !== summary).slice(0, 12) : [];
  const defaultSize = item.sizes?.options.find((option) => option.default);
  const rows = nutritionRows(item);
  const path = itemPath(item);
  const section = menuSections[item.section];
  const name = shortName(item.name);
  const facts = itemFacts(item.slug);
  const allergenReview = facts.review;
  // What Zaxby's official menu doesn't give for this item; shown as a note instead of a guess.
  // Missing nutrition facts and allergens are explained in their own section (NutritionFacts).
  const notListed = [item.price == null && "price", !item.description && "description", !item.calories && "calories"].filter(Boolean);
  const regularCategories = itemCategories.filter((c) => !c.promo);
  const categoryNames = (regularCategories.length ? regularCategories : itemCategories).map((c) => plainName(c.name));
  const intro = itemIntro(item, categoryNames);
  const faqs = itemFaqs(item, categoryNames);
  const aliases = aliasesOf(item.slug);

  // The page (with its publish/update dates) about one menu item
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${site.url}${path}#webpage`,
    url: `${site.url}${path}`,
    name: itemTitle(item),
    datePublished: site.published,
    dateModified: site.modified,
    isPartOf: { "@id": `${site.url}/#website` },
    mainEntity: {
      "@type": "MenuItem",
      name: item.name,
      url: `${site.url}${path}`,
      ...(item.description && { description: item.description }),
      ...(item.image && { image: `${site.url}${imageUrl(item.image)}` }),
      ...(item.price != null && {
        offers: { "@type": "Offer", price: item.price.toFixed(2), priceCurrency: "USD" },
      }),
      ...(item.calories && {
        nutrition: { "@type": "NutritionInformation", calories: formatCalories(item.calories, " calories") },
      }),
    },
  };

  return (
    <>
      <section className="bg-brand-navy pb-14 pt-10 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Breadcrumbs
            items={[
              ...(section ? [{ label: section.label, href: `/${item.section}` }] : []),
              { label: item.name, href: path },
            ]}
          />

          <div className="mt-8 grid items-center gap-10 lg:grid-cols-[1fr_1.1fr]">
            <div className="relative order-last rounded-[2rem] bg-white p-4 shadow-2xl lg:order-first">
              <Image
                src={imageUrl(item.image)}
                alt={item.image ? `${brandedName(item.name)}${item.calories ? ` (${formatCalories(item.calories)})` : ""}` : ""}
                width={1200}
                height={800}
                preload
                fetchPriority="high"
                sizes="(min-width: 1024px) 45vw, 92vw"
                className="h-auto w-full object-contain"
              />
              {item.badge && (
                <span className="absolute left-5 top-5 rounded-full bg-brand-red px-3 py-1 text-xs font-bold uppercase tracking-wide text-white">
                  {item.badge}
                </span>
              )}
            </div>

            <div>
              <LastUpdatedBadge date={site.modified} />
              <h1 className="mt-5 text-4xl font-extrabold leading-tight text-white sm:text-5xl">{headingName(item.name)}</h1>
              {item.description && <p className="mt-4 max-w-xl text-lg leading-relaxed text-white/80">{item.description}</p>}
              {aliases.length > 0 && (
                <p className="mt-3 text-sm text-white/60">Also searched as: {aliases.join(", ")}</p>
              )}

              <dl className="mt-7 grid max-w-lg grid-cols-2 gap-3">
                <Fact label={defaultSize ? `Price (${defaultSize.name})` : "Price"}>
                  <span className="text-brand-yellow">{formatPrice(item.price)}</span>
                </Fact>
                <Fact label="Calories">{formatCalories(item.calories)}</Fact>
              </dl>

              {(item.goBig?.cost > 0 || item.purchaseLimit) && (
                <ul className="mt-4 flex flex-wrap gap-2 text-sm">
                  {item.goBig?.cost > 0 && (
                    <li className="rounded-full bg-brand-red px-3 py-1 font-semibold text-white">Go Big: +{formatPrice(item.goBig.cost)}</li>
                  )}
                  {item.purchaseLimit && (
                    <li className="rounded-full bg-white/10 px-3 py-1 text-white/85">Limit {item.purchaseLimit} per order</li>
                  )}
                </ul>
              )}

              {itemCategories.length > 0 && (
                <p className="mt-6 flex flex-wrap items-center gap-2 text-sm text-white/70">
                  <span>On the menu under:</span>
                  {itemCategories.map((category) => (
                    <Link key={category.id} href={`/#${category.id}`} className="rounded-full border border-white/25 px-3 py-1 font-semibold text-white hover:border-brand-yellow hover:text-brand-yellow">
                      {category.name}
                    </Link>
                  ))}
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-5xl space-y-14 px-4 py-12 sm:px-6">
        {intro && (
          <section aria-labelledby="summary-heading">
            <h2 id="summary-heading" className="text-2xl font-extrabold sm:text-3xl">
              {headingName(name)} Price &amp; Calories
            </h2>
            <p className="mt-3 max-w-3xl text-base leading-7 text-ink/80 sm:text-[17px] sm:leading-8">{intro}</p>
          </section>
        )}

        <AuthorByline />

        <StorePriceNote />

        {notListed.length > 0 && (
          <p className="rounded-2xl border-l-4 border-brand-yellow bg-brand-yellow/10 p-4 text-sm leading-relaxed text-ink/80">
            <strong className="text-brand-navy">Data note:</strong> Zaxby&apos;s official site doesn&apos;t list the{" "}
            {listWords(notListed)} for this item, so that part of the page is left out rather than estimated.
          </p>
        )}

        {item.sizes && (
          <section aria-labelledby="sizes-heading">
            <SectionTitle
              id="sizes-heading"
              note={item.sizes.caloriesPerSize ? null : `Zaxby's does not list calories per size; the whole item is ${formatCalories(item.calories)}.`}
            >
              {name} Sizes &amp; Prices
            </SectionTitle>
            <div className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-black/5">
              <table className="w-full text-left text-sm">
                <thead className="bg-brand-navy text-white">
                  <tr>
                    <th scope="col" className="px-4 py-3 font-semibold sm:px-5">Size</th>
                    <th scope="col" className="px-4 py-3 text-right font-semibold sm:px-5">Price</th>
                    {/* Phones show calories under the size name, so three columns never get cut off */}
                    {item.sizes.caloriesPerSize && <th scope="col" className="hidden px-4 py-3 text-right font-semibold sm:table-cell sm:px-5">Calories</th>}
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/5">
                  {item.sizes.options.map((option) => (
                    <tr key={option.name} className={option.default ? "bg-brand-yellow/10" : ""}>
                      <th scope="row" className="px-4 py-2.5 font-medium text-brand-navy sm:px-5">
                        {option.name}
                        {option.default && <span className="ml-2 whitespace-nowrap rounded-full bg-brand-yellow px-2 py-px text-[10px] font-bold uppercase text-brand-navy">Default</span>}
                        {item.sizes.caloriesPerSize && (
                          <span className="block text-xs font-normal text-ink/65 sm:hidden">{formatCalories(option.calories)}</span>
                        )}
                      </th>
                      <td className="whitespace-nowrap px-4 py-2.5 text-right font-bold text-brand-red sm:px-5">{formatPrice(option.price)}</td>
                      {item.sizes.caloriesPerSize && (
                        <td className="hidden whitespace-nowrap px-4 py-2.5 text-right text-ink/70 sm:table-cell sm:px-5">{formatCalories(option.calories)}</td>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {item.customization.length > 0 && (
          <section aria-labelledby="options-heading">
            <SectionTitle id="options-heading" note="Starts with Zaxby's default choices already selected. Tap any option to change it; extra steps for that choice appear right below.">
              Customize Your {name}
            </SectionTitle>
            {item.cateringVersion ? (
              <MenuVersions
                basePrice={item.price}
                itemSlug={item.slug}
                itemName={plainName(item.name)}
                versions={[
                  {
                    // e.g. "Zax Packz menu": its first regular category that isn't a catering one
                    label: `${plainName(regularCategories.find((c) => c.group !== "catering")?.name || "Regular")} menu`,
                    groups: item.customization,
                  },
                  {
                    label: "Catering menu",
                    note: [
                      `Zaxby's also sells this item on its catering menu (${listWords(item.cateringVersion.categories.map(plainName))}). These are the options and prices listed there.`,
                      item.cateringVersion.calories ? `It's listed there at ${formatCalories(item.cateringVersion.calories, " calories")}.` : "",
                      item.cateringVersion.description ? `Catering menu description: "${item.cateringVersion.description}"` : "",
                    ].filter(Boolean).join(" "),
                    groups: item.cateringVersion.customization,
                  },
                ]}
              />
            ) : (
              <OptionTree groups={item.customization} basePrice={item.price} itemSlug={item.slug} itemName={plainName(item.name)} />
            )}
          </section>
        )}

        <section aria-labelledby="nutrition-heading">
          <SectionTitle id="nutrition-heading" note={rows.length ? "From Zaxby's nutrition guide; may differ from the current menu." : null}>
            {name} Nutrition Facts &amp; Allergens
          </SectionTitle>
          <NutritionFacts
            rows={rows}
            allergenWarning={allergenReview}
            partsAllergens={facts.basis === "parts" ? allergenSentence(item.slug) : null}
          />
          <p className="mt-4 text-sm text-ink/70">
            Compare every item on the{" "}
            <Link href="/allergen-menu" className="font-semibold text-brand-red hover:underline">Zaxby&apos;s allergen menu</Link>{" "}
            and the{" "}
            <Link href="/nutrition-facts" className="font-semibold text-brand-red hover:underline">full nutrition chart</Link>.
          </p>
        </section>

        <section aria-labelledby="item-faq-heading">
          <SectionTitle id="item-faq-heading">{name}: Questions &amp; Answers</SectionTitle>
          <FAQAccordion faqs={faqs} />
        </section>

        {item.url && (
          <p className="text-sm text-ink/70">
            Ready to order? See this item for your own store on{" "}
            <a href={item.url} target="_blank" rel="nofollow noopener noreferrer" className="font-semibold text-brand-red hover:underline">
              zaxbys.com ↗
            </a>
          </p>
        )}
      </div>

      {related.length > 0 && (
        <section className="bg-cream/60 py-12" aria-labelledby="related-heading">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <h2 id="related-heading" className="mb-6 text-2xl font-extrabold sm:text-3xl">
              More from {mainCategory.name}
            </h2>
            <Carousel id="related" label={`More from ${mainCategory.name}`}>
              {related.map((other) => (
                <MenuItemCard key={other.id} item={other} />
              ))}
            </Carousel>
          </div>
        </section>
      )}

      <JsonLd data={schema} />
    </>
  );
}
