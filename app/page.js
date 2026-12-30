import Hero from "@/components/home/Hero";
import CategoryNav from "@/components/home/CategoryNav";
import MenuSection from "@/components/home/MenuSection";
import PdfSection from "@/components/home/PdfSection";
import HealthySection from "@/components/home/HealthySection";
import AllergenSection from "@/components/home/AllergenSection";
import DealsSection from "@/components/home/DealsSection";
import ValueSection from "@/components/home/ValueSection";
import ToolsSection from "@/components/home/ToolsSection";
import BlogSection from "@/components/home/BlogSection";
import BrandInfo from "@/components/home/BrandInfo";
import DisclaimerNote from "@/components/ui/DisclaimerNote";
import AuthorByline from "@/components/ui/AuthorByline";
import AuthorBox from "@/components/ui/AuthorBox";
import FAQAccordion from "@/components/ui/FAQAccordion";
import SectionHeading from "@/components/ui/SectionHeading";
import JsonLd from "@/components/ui/JsonLd";
import { author } from "@/data/author";
import StorePriceNote from "@/components/ui/StorePriceNote";
import { allItems, categories } from "@/data/menu";
import { homeFaqs } from "@/data/faqs";
import { site } from "@/data/site";
import { formatMonthYear } from "@/lib/format";

export const metadata = {
  title: { absolute: `Zaxby's Menu With Prices, Calories & Pictures (${formatMonthYear(site.modified)})` },
  description: `The full Zaxby's menu with prices, calories and pictures for all ${allItems.length} items: Chicken Fingerz, wings, sandwiches, Zalads, catering and a free menu PDF.`,
  alternates: { canonical: "/" },
};

export default function HomePage() {
  const categoryNavItems = categories.map(({ id, name, parent, shortName, image }) => ({ id, name, parent, shortName, image }));
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: `Zaxby's Menu With Prices, Calories & Pictures (${formatMonthYear(site.modified)})`,
    description: metadata.description,
    url: `${site.url}/`,
    image: `${site.url}/og/home`,
    datePublished: site.published,
    dateModified: site.modified,
    author: { "@type": "Person", name: author.name, url: `${site.url}/about-us#author` },
    publisher: { "@id": `${site.url}/#organization` },
    isPartOf: { "@id": `${site.url}/#website` },
  };

  return (
    <>
      <Hero />
      <DisclaimerNote />

      <div className="mx-auto max-w-7xl px-4 pt-8 sm:px-6">
        <AuthorByline />
      </div>

      <div className="mx-auto max-w-7xl px-4 pt-6 sm:px-6">
        <StorePriceNote />
      </div>

      <CategoryNav categories={categoryNavItems} itemCount={allItems.length}>
        {categories.map((category, index) => (
          <MenuSection key={category.id} category={category} index={index} deferRender />
        ))}
      </CategoryNav>

      {/* Everything below the menu is far below the fold on phones: skip its layout until needed */}
      <div className="defer-render"><PdfSection /></div>
      <div className="defer-render"><HealthySection /></div>
      <div className="defer-render"><AllergenSection /></div>
      <div className="defer-render"><DealsSection /></div>
      <div className="defer-render"><ValueSection /></div>
      <div className="defer-render"><ToolsSection /></div>
      <div className="defer-render"><BlogSection /></div>
      <div className="defer-render"><BrandInfo /></div>

      <section id="faq" className="defer-render scroll-mt-20 py-16" aria-labelledby="faq-heading">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <SectionHeading
            align="center"
            id="faq-heading"
            title="Frequently Asked Questions"
          />
          <FAQAccordion faqs={homeFaqs} />
        </div>
      </section>

      <AuthorBox />
      <JsonLd data={articleSchema} />
    </>
  );
}
