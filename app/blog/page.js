import PageHeader from "@/components/content/PageHeader";
import PostCard from "@/components/blog/PostCard";
import JsonLd from "@/components/ui/JsonLd";
import { posts } from "@/data/blog";
import { site } from "@/data/site";
import { ogImage } from "@/lib/ogImage";

const title = "Zaxby's Blog: News, New Locations & Guides";
const description =
  "News about Zaxby's from an independent fan guide: new restaurant openings, menu changes and ordering guides, checked against official sources.";

export const metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/blog" },
  openGraph: { type: "website", title, description, url: "/blog", images: [ogImage("blog", "Zaxby's Blog")] },
};

export default function BlogPage() {
  const [latest, ...rest] = posts;
  const schema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: `${site.name} Blog`,
    description,
    url: `${site.url}/blog`,
    publisher: { "@id": `${site.url}/#organization` },
    blogPost: posts.map((post) => ({
      "@type": "BlogPosting",
      headline: post.title,
      datePublished: post.published,
      dateModified: post.modified,
      url: `${site.url}/blog/${post.slug}`,
    })),
  };

  return (
    <>
      <PageHeader
        title="Zaxby's Blog"
        intro="New restaurant openings, menu news and ordering guides. Every fact is checked against official Zaxby's sources before we publish."
        path="/blog"
        updated={latest?.modified}
      />

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16">
        {latest ? (
          <>
            <PostCard post={latest} featured />
            {rest.length > 0 && (
              <>
                <h2 className="mb-6 mt-14 text-2xl font-extrabold sm:text-3xl">More posts</h2>
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {rest.map((post) => (
                    <PostCard key={post.slug} post={post} headingLevel="h3" />
                  ))}
                </div>
              </>
            )}
          </>
        ) : (
          <p className="text-ink/70">No posts yet.</p>
        )}
      </div>

      <JsonLd data={schema} />
    </>
  );
}
