import Link from "next/link";
import Image from "@/components/ui/Img";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import AuthorByline from "@/components/ui/AuthorByline";
import AuthorBox from "@/components/ui/AuthorBox";
import FAQAccordion from "@/components/ui/FAQAccordion";
import JsonLd from "@/components/ui/JsonLd";
import ArticleBody from "@/components/blog/ArticleBody";
import TableOfContents from "@/components/blog/TableOfContents";
import ReadingProgress from "@/components/blog/ReadingProgress";
import PostCard from "@/components/blog/PostCard";
import { getPost, posts, readingMinutes } from "@/data/blog";
import { author } from "@/data/author";
import { site } from "@/data/site";
import { formatDate } from "@/lib/format";
import { ogImage } from "@/lib/ogImage";

// Every post in data/blog.js is pre-rendered; unknown slugs 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  const title = post.metaTitle || post.title;
  return {
    title: { absolute: title },
    description: post.description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      publishedTime: post.published,
      modifiedTime: post.modified,
      section: post.category,
      title,
      description: post.description,
      url: `/blog/${post.slug}`,
      images: [ogImage(`blog-${post.slug}`, post.title)],
    },
  };
}

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const path = `/blog/${post.slug}`;
  const headings = [
    ...post.blocks.filter((block) => block.type === "h2"),
    ...(post.faqs.length ? [{ id: "faq", text: "FAQ" }] : []),
  ];
  const more = posts.filter((p) => p.slug !== post.slug).slice(0, 2);

  const schema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.published,
    dateModified: post.modified,
    articleSection: post.category,
    url: `${site.url}${path}`,
    mainEntityOfPage: `${site.url}${path}`,
    image: [
      ...(post.image
        ? [{ "@type": "ImageObject", url: `${site.url}${post.image.src}`, width: post.image.width, height: post.image.height, caption: post.image.caption }]
        : []),
      `${site.url}/og/blog-${post.slug}`,
    ],
    author: { "@type": "Person", name: author.name, url: `${site.url}/about-us#author` },
    publisher: { "@id": `${site.url}/#organization` },
  };

  return (
    <>
      <ReadingProgress targetId="article" />

      <header className="bg-brand-navy pb-12 pt-10 text-white sm:pb-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Breadcrumbs items={[{ label: "Blog", href: "/blog" }, { label: post.title, href: path }]} />
          <div className="mt-8 max-w-3xl">
            <p className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-white/70">
              <span className="rounded-full bg-brand-yellow px-3 py-1 text-xs font-bold uppercase tracking-wider text-brand-navy">
                {post.category}
              </span>
              <time dateTime={post.published}>{formatDate(post.published)}</time>
              <span aria-hidden="true">•</span>
              <span>{readingMinutes(post)} min read</span>
            </p>
            <h1 className="mt-5 text-[2rem] font-extrabold leading-[1.15] text-white sm:text-5xl">{post.title}</h1>
            <p className="mt-5 text-lg leading-relaxed text-white/75 sm:text-xl">{post.excerpt}</p>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
        <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_15rem] lg:gap-14 xl:gap-20">
          <article id="article" className="mx-auto max-w-[44rem] lg:mx-0">
            <div className="border-b border-black/10 pb-6">
              <AuthorByline published={post.published} modified={post.modified} />
            </div>

            {post.image && (
              <figure className="mt-8">
                <Image
                  src={post.image.src}
                  alt={post.image.alt}
                  width={post.image.width}
                  height={post.image.height}
                  sizes="(min-width: 768px) 44rem, 100vw"
                  loading="eager"
                  fetchPriority="high"
                  className="w-full rounded-2xl bg-cream shadow-sm ring-1 ring-black/5"
                />
                <figcaption className="mt-3 text-sm leading-relaxed text-ink/60">
                  {post.image.caption} <span className="text-ink/45">{post.image.credit}</span>
                </figcaption>
              </figure>
            )}

            <div className="mt-6 lg:hidden">
              <TableOfContents headings={headings} collapsible />
            </div>

            <div className="mt-8">
              <ArticleBody blocks={post.blocks} />
            </div>

            {post.faqs.length > 0 && (
              <section aria-labelledby="faq" className="mt-14">
                <h2 id="faq" className="mb-6 scroll-mt-24 text-2xl font-extrabold sm:text-[1.875rem]">
                  Frequently Asked Questions
                </h2>
                <FAQAccordion faqs={post.faqs} />
              </section>
            )}

            <p className="mt-12 rounded-2xl bg-cream px-5 py-4 text-sm leading-relaxed text-ink/70">
              <strong className="text-brand-navy">Independent fan guide.</strong> Not affiliated with Zaxby&apos;s.{" "}
              {post.sourceNote}
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
              <Link href="/blog" className="font-semibold text-brand-red hover:underline">
                ← All blog posts
              </Link>
              <Link href="/" className="rounded-full bg-brand-navy px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-red">
                See the full Zaxby&apos;s menu
              </Link>
            </div>
          </article>

          <aside className="hidden lg:block">
            <div className="sticky top-24">
              <TableOfContents headings={headings} />
              <div className="mt-8 rounded-2xl bg-cream p-5 ring-1 ring-black/5">
                <p className="font-display font-bold text-brand-navy">Planning your order?</p>
                <p className="mt-1 text-sm leading-relaxed text-ink/70">Every Zaxby&apos;s item with prices and calories.</p>
                <Link href="/" className="mt-3 inline-block text-sm font-semibold text-brand-red hover:underline">
                  Open the menu →
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </div>

      {more.length > 0 && (
        <section className="border-t border-black/5 py-14" aria-labelledby="more-posts">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <h2 id="more-posts" className="mb-8 text-2xl font-extrabold sm:text-3xl">More from the blog</h2>
            <div className="grid gap-6 md:grid-cols-2">
              {more.map((p) => (
                <PostCard key={p.slug} post={p} headingLevel="h3" />
              ))}
            </div>
          </div>
        </section>
      )}

      <AuthorBox />
      <JsonLd data={schema} />
    </>
  );
}
