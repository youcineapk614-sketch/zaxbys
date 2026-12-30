import Link from "next/link";
import Image from "@/components/ui/Img";
import { formatDate } from "@/lib/format";
import { readingMinutes } from "@/data/blog";

// One post in the blog list. The whole card is the link; the title is the accessible name.
export default function PostCard({ post, featured = false, headingLevel = "h2" }) {
  const Heading = headingLevel;
  return (
    <article
      className={`group relative flex flex-col overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-black/5 transition hover:-translate-y-0.5 hover:shadow-lg ${
        featured ? "md:grid md:grid-cols-[2fr_3fr]" : ""
      }`}
    >
      {/* The post's cover photo, or brand-color shapes when it has none */}
      <div
        className={`relative flex items-end overflow-hidden bg-brand-navy p-6 ${featured ? "min-h-52 md:min-h-full" : "min-h-44"}`}
      >
        {post.cover ? (
          <>
            <Image
              src={post.cover.src}
              alt={post.cover.alt}
              width={post.cover.width}
              height={post.cover.height}
              sizes={featured ? "(min-width: 768px) 40vw, 100vw" : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"}
              className="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/70 via-transparent to-transparent" aria-hidden="true" />
          </>
        ) : (
          <div aria-hidden="true">
            <div className="absolute -right-10 -top-10 size-40 rounded-full bg-brand-red/80" />
            <div className="absolute -bottom-12 right-16 size-28 rounded-full bg-brand-yellow/90" />
          </div>
        )}
        <span className="relative rounded-full bg-brand-yellow px-3 py-1 text-xs font-bold uppercase tracking-wider text-brand-navy">
          {post.category}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <p className="text-sm text-ink/60">
          <time dateTime={post.published}>{formatDate(post.published)}</time>
          <span className="mx-2 text-ink/30">•</span>
          {readingMinutes(post)} min read
        </p>
        <Heading className={`mt-2 font-display font-extrabold text-brand-navy leading-snug ${featured ? "text-2xl sm:text-3xl" : "text-xl"}`}>
          <Link href={`/blog/${post.slug}`} className="after:absolute after:inset-0 group-hover:text-brand-red">
            {post.title}
          </Link>
        </Heading>
        <p className="mt-3 leading-relaxed text-ink/75">{post.excerpt}</p>
        <span className="mt-auto pt-5 text-sm font-semibold text-brand-red">Read the post →</span>
      </div>
    </article>
  );
}
