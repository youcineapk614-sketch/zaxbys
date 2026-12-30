import { notFound } from "next/navigation";
import PageHeader from "@/components/content/PageHeader";
import BlockRenderer from "@/components/content/BlockRenderer";
import AuthorByline from "@/components/ui/AuthorByline";
import FAQAccordion from "@/components/ui/FAQAccordion";
import SectionHeading from "@/components/ui/SectionHeading";
import JsonLd from "@/components/ui/JsonLd";
import { getPage, pages } from "@/data/pages";
import { author } from "@/data/author";
import { site } from "@/data/site";
import { ogImage } from "@/lib/ogImage";

// Every content page in data/pages is pre-rendered; unknown slugs 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return pages.map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const page = getPage(slug);
  if (!page) return {};
  return {
    title: page.metaTitle || page.title,
    description: page.description,
    alternates: { canonical: `/${page.slug}` },
    openGraph: {
      type: "article",
      publishedTime: site.published,
      modifiedTime: page.updated || site.modified,
      title: page.metaTitle || page.title,
      description: page.description,
      url: `/${page.slug}`,
      images: [ogImage(page.slug, page.title)],
    },
  };
}

export default async function ContentPage({ params }) {
  const { slug } = await params;
  const page = getPage(slug);
  if (!page) notFound();

  const path = `/${page.slug}`;
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: page.title,
    description: page.description,
    datePublished: site.published,
    // `updated`: a page with its own data (e.g. /careers and its job list) can be newer than the site
    dateModified: page.updated || site.modified,
    url: `${site.url}${path}`,
    author: { "@type": "Person", name: author.name, url: `${site.url}/about-us#author` },
    publisher: { "@type": "Organization", name: site.name, url: site.url },
  };

  return (
    <>
      <PageHeader title={page.title} intro={page.intro} path={path} updated={page.updated} facts={page.headerFacts} />

      {page.showAuthor !== false && (
        <div className="mx-auto max-w-4xl px-4 pt-8 sm:px-6">
          <AuthorByline modified={page.updated} />
        </div>
      )}

      <div className="py-6">
        <BlockRenderer blocks={page.blocks} path={path} />
      </div>

      {page.faqs?.length > 0 && (
        <section className="bg-cream py-16" aria-labelledby="page-faq-heading">
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            <SectionHeading id="page-faq-heading" align="center" title="Frequently Asked Questions" />
            <FAQAccordion faqs={page.faqs} />
          </div>
        </section>
      )}

      {page.schema !== false && <JsonLd data={articleSchema} />}
    </>
  );
}
