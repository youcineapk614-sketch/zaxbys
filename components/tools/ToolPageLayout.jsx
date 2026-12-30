import Link from "next/link";
import PageHeader from "@/components/content/PageHeader";
import AuthorByline from "@/components/ui/AuthorByline";
import FAQAccordion from "@/components/ui/FAQAccordion";
import SectionHeading from "@/components/ui/SectionHeading";
import JsonLd from "@/components/ui/JsonLd";
import { site } from "@/data/site";

// Shared shell for tool pages: header, tool, how-to steps, related tool, FAQ, author.
export default function ToolPageLayout({ title, path, intro, steps, faqs, related, children }) {
  const appSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: title,
    description: intro,
    url: `${site.url}${path}`,
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Any",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    datePublished: site.published,
    dateModified: site.modified,
    publisher: { "@id": `${site.url}/#organization` },
  };

  return (
    <>
      <JsonLd data={appSchema} />
      <PageHeader title={title} intro={intro} path={path} overlap />

      <div className="mx-auto -mt-16 max-w-7xl px-4 pb-16 sm:px-6">
        {children}
        <div className="mt-8">
          <AuthorByline />
        </div>
      </div>

      <section className="bg-cream py-16" aria-labelledby="how-to-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading id="how-to-heading" title={`How to Use the ${title}`} />
          <ol className="grid gap-4 md:grid-cols-3">
            {steps.map((step, i) => (
              <li key={step.title} className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-black/5">
                <span className="grid size-10 place-items-center rounded-full bg-brand-red font-display text-lg font-extrabold text-white">
                  {i + 1}
                </span>
                <p className="mt-3 font-display text-lg font-bold text-brand-navy">{step.title}</p>
                <p className="mt-1 text-sm text-ink/70">{step.text}</p>
              </li>
            ))}
          </ol>
          <Link
            href={related.href}
            className="mt-8 flex flex-col gap-1 rounded-2xl bg-brand-navy p-6 text-white transition hover:bg-brand-navy-light sm:flex-row sm:items-center sm:justify-between"
          >
            <span>
              <span className="block text-xs font-bold uppercase tracking-wider text-brand-yellow">Try our other tool</span>
              <span className="font-display text-xl font-bold">{related.title}</span>
            </span>
            <span className="font-semibold text-brand-yellow">Open tool →</span>
          </Link>
        </div>
      </section>

      <section className="py-16" aria-labelledby="tool-faq-heading">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <SectionHeading id="tool-faq-heading" align="center" title="Frequently Asked Questions" />
          <FAQAccordion faqs={faqs} />
        </div>
      </section>

    </>
  );
}
