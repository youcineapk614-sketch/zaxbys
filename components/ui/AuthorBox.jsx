import Image from "@/components/ui/Img";
import { author } from "@/data/author";

export default function AuthorBox() {
  return (
    <section className="bg-cream py-16" aria-labelledby="author-heading">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="grid items-center gap-8 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-black/5 sm:p-10 md:grid-cols-[220px_1fr]">
          <Image
            src={author.image}
            alt={author.name}
            width={220}
            height={220}
            className="mx-auto aspect-square w-40 rounded-3xl object-cover ring-4 ring-brand-yellow md:w-full"
          />
          <div>
            <h2 id="author-heading" className="text-2xl font-extrabold sm:text-3xl">
              {author.name}
            </h2>
            <p className="mt-1 font-medium text-ink/60">{author.role}</p>
            <p className="mt-4 leading-relaxed text-ink/75">{author.shortBio}</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {author.expertise.map((skill) => (
                <li key={skill} className="rounded-full bg-cream px-3 py-1 text-xs font-semibold text-brand-navy">
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
