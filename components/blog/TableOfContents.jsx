// "On this page" links to a post's h2 headings. Phones get a collapsible box above the article;
// desktops get a sticky sidebar (see app/blog/[slug]/page.js for which one is shown where).
export default function TableOfContents({ headings, collapsible = false }) {
  if (!headings.length) return null;

  const list = (
    <ol className="space-y-1 border-l-2 border-brand-navy/10">
      {headings.map((h) => (
        <li key={h.id}>
          <a
            href={`#${h.id}`}
            className="-ml-0.5 block border-l-2 border-transparent py-1.5 pl-4 text-[0.95rem] leading-snug text-ink/70 transition-colors hover:border-brand-red hover:text-brand-navy"
          >
            {h.text}
          </a>
        </li>
      ))}
    </ol>
  );

  if (collapsible) {
    return (
      <details className="group rounded-2xl bg-cream px-5 py-4 ring-1 ring-black/5">
        <summary className="flex cursor-pointer list-none items-center justify-between font-display font-bold text-brand-navy [&::-webkit-details-marker]:hidden">
          On this page
          <span className="grid size-7 place-items-center rounded-full bg-white text-brand-red transition-transform group-open:rotate-45" aria-hidden="true">
            +
          </span>
        </summary>
        <nav aria-label="On this page" className="mt-4">
          {list}
        </nav>
      </details>
    );
  }

  return (
    <nav aria-label="On this page">
      <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-brand-red">On this page</p>
      {list}
    </nav>
  );
}
