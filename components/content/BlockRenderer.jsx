import Link from "next/link";
import MenuSection from "@/components/home/MenuSection";
import NutritionTable from "./NutritionTable";
import MenuHighlights from "./MenuHighlights";
import PriceTable from "./PriceTable";
import StateTileMap from "./StateTileMap";
import ContactForm from "./ContactForm";
import AuthorProfile from "./AuthorProfile";
import AllergenMenu from "./AllergenMenu";
import NutritionChart from "./NutritionChart";
import SauceTable from "./SauceTable";
import DataTable from "@/components/ui/DataTable";
import Rich from "@/components/blog/Rich";
import JobFinder from "@/components/careers/JobFinder";
import LocalOffers from "./LocalOffers";
import { getCategory } from "@/data/menu";

// Renders one content block from data/pages. Menu blocks go full width; the rest sit in a reading column.
// Text, list, callout and table-note strings may use **bold** and [label](href) (see components/blog/Rich).
// `level: 3` makes a block's heading an h3 (a sub-section of the block above it).

function Heading({ children, level = 2 }) {
  if (!children) return null;
  return level === 3 ? (
    <h3 className="mb-4 text-xl font-extrabold sm:text-2xl">{children}</h3>
  ) : (
    <h2 className="mb-4 text-2xl font-extrabold sm:text-3xl">{children}</h2>
  );
}

function TextBlock({ heading, level, paragraphs }) {
  return (
    <div>
      <Heading level={level}>{heading}</Heading>
      <div className="space-y-4 leading-relaxed text-ink/80">
        {paragraphs.map((p) => (
          <p key={p.slice(0, 40)}>
            <Rich text={p} />
          </p>
        ))}
      </div>
    </div>
  );
}

function ListBlock({ heading, level, intro, items, ordered }) {
  const Tag = ordered ? "ol" : "ul";
  return (
    <div>
      <Heading level={level}>{heading}</Heading>
      {intro && <p className="mb-4 leading-relaxed text-ink/80">{intro}</p>}
      <Tag className="space-y-3">
        {items.map((item, i) => (
          <li key={typeof item === "string" ? item : item.title} className="flex gap-3 leading-relaxed text-ink/80">
            <span className={`mt-0.5 grid size-6 shrink-0 place-items-center rounded-full text-xs font-bold ${ordered ? "bg-brand-red text-white" : "bg-brand-yellow/40 text-brand-navy"}`}>
              {ordered ? i + 1 : "✓"}
            </span>
            <span>
              {typeof item === "string" ? <Rich text={item} /> : (
                <>
                  <strong className="text-brand-navy">{item.title}:</strong> <Rich text={item.text} />
                </>
              )}
            </span>
          </li>
        ))}
      </Tag>
    </div>
  );
}

function StepsBlock({ heading, items }) {
  return (
    <div>
      <Heading>{heading}</Heading>
      <ol className="grid gap-4 sm:grid-cols-2">
        {items.map((step, i) => (
          <li key={step.title} className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-black/5">
            <span className="grid size-9 place-items-center rounded-full bg-brand-red font-display font-extrabold text-white">{i + 1}</span>
            <p className="mt-3 font-display text-lg font-bold text-brand-navy">{step.title}</p>
            <p className="mt-1 text-sm leading-relaxed text-ink/70">{step.text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

function CardsBlock({ heading, items }) {
  return (
    <div>
      <Heading>{heading}</Heading>
      <div className="grid gap-4 sm:grid-cols-2">
        {items.map((card) => {
          const body = (
            <>
              <p className="font-display text-lg font-bold text-brand-navy">{card.title}</p>
              <p className="mt-1 text-sm leading-relaxed text-ink/70">{card.text}</p>
              {card.href && <span className="mt-3 inline-block text-sm font-semibold text-brand-red">Learn more →</span>}
            </>
          );
          const className = "block rounded-2xl border-t-4 border-brand-yellow bg-white p-5 shadow-sm ring-1 ring-black/5";
          return card.href ? (
            <Link key={card.title} href={card.href} className={`${className} transition hover:-translate-y-0.5 hover:shadow-md`}>
              {body}
            </Link>
          ) : (
            <div key={card.title} className={className}>{body}</div>
          );
        })}
      </div>
    </div>
  );
}

function TableBlock({ heading, level, intro, columns, rows, note }) {
  return (
    <div>
      <Heading level={level}>{heading}</Heading>
      {intro && <p className="mb-4 leading-relaxed text-ink/80">{intro}</p>}
      <DataTable columns={columns} rows={rows} note={note && <Rich text={note} />} />
    </div>
  );
}

function CalloutBlock({ tone = "info", title, text }) {
  const styles = tone === "warning" ? "border-brand-red bg-brand-red/5" : "border-brand-yellow bg-brand-yellow/15";
  return (
    <aside className={`rounded-2xl border-l-4 p-5 ${styles}`}>
      {title && <p className="font-display font-bold text-brand-navy">{title}</p>}
      <p className="mt-1 text-sm leading-relaxed text-ink/80">
        <Rich text={text} />
      </p>
    </aside>
  );
}

function LinksBlock({ heading, items }) {
  return (
    <div>
      <Heading>{heading}</Heading>
      <ul className="flex flex-wrap gap-3">
        {items.map((link) => {
          const className = "inline-block rounded-full bg-brand-navy px-4 py-2 text-sm font-semibold text-white hover:bg-brand-red";
          return (
            <li key={link.href}>
              {link.href.startsWith("http") ? (
                <a href={link.href} target="_blank" rel="noopener noreferrer" className={className}>
                  {link.label} ↗
                </a>
              ) : (
                <Link href={link.href} className={className}>
                  {link.label} →
                </Link>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

const columnBlocks = {
  text: TextBlock,
  list: ListBlock,
  steps: StepsBlock,
  cards: CardsBlock,
  table: TableBlock,
  callout: CalloutBlock,
  links: LinksBlock,
  nutrition: NutritionTable,
  highlights: MenuHighlights,
  priceTable: PriceTable,
  stateMap: StateTileMap,
  contactForm: ContactForm,
  authorProfile: AuthorProfile,
  allergenMenu: AllergenMenu,
  nutritionChart: NutritionChart,
  sauceTable: SauceTable,
  jobFinder: JobFinder,
  localOffers: LocalOffers,
};

// `path`: the page being rendered (hides category links that point back to it)
export default function BlockRenderer({ blocks, path = null }) {
  let menuIndex = 0;

  return blocks.map((block, i) => {
    if (block.type === "menu") {
      return block.categoryIds.map((id) => (
        <MenuSection key={`${i}-${id}`} category={getCategory(id)} index={menuIndex++} currentPath={path} />
      ));
    }
    const Block = columnBlocks[block.type];
    return (
      // Optional block.id makes the block a link target (e.g. /rewards/#birthday-reward)
      <div key={i} id={block.id} className="mx-auto max-w-4xl scroll-mt-20 px-4 py-7 sm:px-6">
        <Block {...block} />
      </div>
    );
  });
}
