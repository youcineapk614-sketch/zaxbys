import DataTable from "@/components/ui/DataTable";
import Image from "@/components/ui/Img";
import Rich from "./Rich";

// The reading column of a blog post. Body text is 17–18px with a 1.8 line height and a ~68
// character line, the comfortable range for long reading on phones and desktops.

const body = "text-[1.0625rem] leading-[1.8] text-ink/85 sm:text-lg";

function Facts({ heading, rows }) {
  return (
    <aside className="rounded-2xl bg-cream p-5 ring-1 ring-brand-yellow/40 sm:p-6" aria-label={heading}>
      <h2 className="mb-4 flex items-center gap-2 text-lg font-extrabold sm:text-xl">
        <span className="grid size-7 place-items-center rounded-full bg-brand-yellow text-sm" aria-hidden="true">
          ★
        </span>
        {heading}
      </h2>
      <dl className="divide-y divide-brand-navy/10">
        {rows.map(([label, value]) => (
          <div key={label} className="grid gap-0.5 py-2.5 sm:grid-cols-[9rem_1fr] sm:gap-4">
            <dt className="text-xs font-bold uppercase tracking-wider text-ink/55 sm:pt-0.5">{label}</dt>
            <dd className="text-[0.975rem] leading-relaxed text-ink/90">
              <Rich text={value} />
            </dd>
          </div>
        ))}
      </dl>
    </aside>
  );
}

function Picks({ items }) {
  return (
    <ol className="space-y-3">
      {items.map((item, i) => (
        <li key={item.name} className="flex gap-4 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-black/5">
          <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-full bg-brand-red font-display text-sm font-bold text-white" aria-hidden="true">
            {i + 1}
          </span>
          <p className="leading-relaxed text-ink/85">
            <span className="font-display text-lg font-bold text-brand-navy">
              <Rich text={item.name} />
            </span>
            <br />
            <Rich text={item.text} />
          </p>
        </li>
      ))}
    </ol>
  );
}

export default function ArticleBody({ blocks }) {
  return (
    <div className="space-y-6">
      {blocks.map((block, i) => {
        switch (block.type) {
          case "h2":
            return (
              <h2 key={i} id={block.id} className="scroll-mt-24 pt-6 text-2xl font-extrabold leading-tight sm:text-[1.875rem]">
                {block.text}
              </h2>
            );
          case "h3":
            return (
              <h3 key={i} className="pt-2 text-xl font-bold leading-snug sm:text-[1.375rem]">
                {block.text}
              </h3>
            );
          case "p":
            return (
              <p key={i} className={block.lead ? "text-lg leading-[1.75] text-ink sm:text-xl" : body}>
                <Rich text={block.text} />
              </p>
            );
          case "list":
            return (
              <ul key={i} className={`list-disc space-y-2 pl-6 marker:text-brand-red ${body}`}>
                {block.items.map((item) => (
                  <li key={item} className="pl-1">
                    <Rich text={item} />
                  </li>
                ))}
              </ul>
            );
          case "facts":
            return <Facts key={i} {...block} />;
          case "table":
            return <DataTable key={i} columns={block.columns} rows={block.rows} />;
          case "picks":
            return <Picks key={i} items={block.items} />;
          case "quote":
            return (
              <figure key={i} className="my-8 border-l-4 border-brand-red py-1 pl-5 sm:pl-7">
                <blockquote className="font-display text-xl font-bold leading-snug text-brand-navy sm:text-2xl">
                  &ldquo;{block.text}&rdquo;
                </blockquote>
                {block.cite && <figcaption className="mt-3 text-sm text-ink/60">— {block.cite}</figcaption>}
              </figure>
            );
          case "note":
            return (
              <aside key={i} className="rounded-2xl border-l-4 border-brand-yellow bg-brand-yellow/10 px-5 py-4 leading-relaxed text-ink/85">
                {block.title && <strong className="text-brand-navy">{block.title}: </strong>}
                <Rich text={block.text} />
              </aside>
            );
          case "image":
            return (
              <figure key={i} className="my-8">
                <Image
                  src={block.src}
                  alt={block.alt}
                  width={block.width}
                  height={block.height}
                  sizes="(min-width: 768px) 44rem, 100vw"
                  className="w-full rounded-2xl bg-cream shadow-sm ring-1 ring-black/5"
                />
                {(block.caption || block.credit) && (
                  <figcaption className="mt-3 text-sm leading-relaxed text-ink/60">
                    {block.caption} {block.credit && <span className="text-ink/45">{block.credit}</span>}
                  </figcaption>
                )}
              </figure>
            );
          default:
            throw new Error(`Unknown blog block type: ${block.type}`);
        }
      })}
    </div>
  );
}
