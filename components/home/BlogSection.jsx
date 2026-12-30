import Link from "next/link";
import SectionHeading from "@/components/ui/SectionHeading";
import PostCard from "@/components/blog/PostCard";
import { posts } from "@/data/blog";

// Home page: the newest blog posts (up to 3). Hidden while the blog is empty.
export default function BlogSection() {
  const latest = posts.slice(0, 3);
  if (!latest.length) return null;

  return (
    <section id="blog" className="scroll-mt-20 bg-cream py-16" aria-labelledby="blog-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-x-6">
          <SectionHeading
            id="blog-heading"
            title="Latest Zaxby's News"
            description="New restaurant openings, menu news and ordering guides, checked against official sources."
          />
          <Link href="/blog" className="mb-10 shrink-0 font-semibold text-brand-red hover:underline">
            All blog posts →
          </Link>
        </div>
        {latest.length === 1 ? (
          <PostCard post={latest[0]} featured headingLevel="h3" />
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {latest.map((post) => (
              <PostCard key={post.slug} post={post} headingLevel="h3" />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
