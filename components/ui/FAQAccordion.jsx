import JsonLd from "./JsonLd";

// Native <details> keeps the accordion accessible and JS-free.
export default function FAQAccordion({ faqs }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  };

  return (
    <div className="space-y-3">
      {faqs.map((faq) => (
        <details
          key={faq.q}
          className="group rounded-2xl bg-white px-4 py-4 shadow-sm ring-1 ring-black/5 open:ring-brand-red/30 sm:px-5"
        >
          <summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-display text-lg font-bold text-brand-navy sm:gap-4 [&::-webkit-details-marker]:hidden">
            {/* In a span so a long question can shrink and wrap next to the + button */}
            <span className="min-w-0">{faq.q}</span>
            <span className="grid size-8 shrink-0 place-items-center rounded-full bg-cream text-brand-red transition-transform group-open:rotate-45">
              +
            </span>
          </summary>
          <p className="mt-3 leading-relaxed text-ink/75">{faq.a}</p>
        </details>
      ))}
      <JsonLd data={schema} />
    </div>
  );
}
