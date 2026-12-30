import Image from "@/components/ui/Img";
import { author } from "@/data/author";
import { site } from "@/data/site";
import { formatDate } from "@/lib/format";

// Author + page dates. Defaults to the site's published/modified dates (data/site.js).
export default function AuthorByline({ published = site.published, modified = site.modified }) {
  return (
    <div className="flex items-center gap-3 text-sm text-ink/70">
      <Image
        src={author.image}
        alt={author.name}
        width={40}
        height={40}
        className="size-10 rounded-full ring-2 ring-brand-yellow"
      />
      <p>
        Written &amp; reviewed by{" "}
        <span className="font-semibold text-brand-navy">{author.name}</span>
        <span className="mx-2 text-ink/30">•</span>
        Published <time dateTime={published}>{formatDate(published)}</time>
        <span className="mx-2 text-ink/30">•</span>
        Updated <time dateTime={modified}>{formatDate(modified)}</time>
      </p>
    </div>
  );
}
