import Image from "@/components/ui/Img";
import { author } from "@/data/author";

// Full author profile, shown on the About page (there is no separate author page).
export default function AuthorProfile({ heading }) {
  const socials = author.socials.filter((s) => s.href !== "#");

  return (
    <div>
      {heading && <h2 className="mb-4 text-2xl font-extrabold sm:text-3xl">{heading}</h2>}
      <div className="grid gap-6 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-black/5 sm:grid-cols-[160px_1fr] sm:p-8">
        <Image
          src={author.image}
          alt={author.name}
          width={160}
          height={160}
          className="size-32 rounded-3xl ring-4 ring-brand-yellow sm:size-40"
        />
        <div>
          <p className="font-display text-2xl font-bold text-brand-navy">{author.name}</p>
          <p className="mt-1 font-medium text-ink/70">{author.role}</p>
          <div className="mt-4 space-y-3 leading-relaxed text-ink/80">
            {author.bio.map((p) => <p key={p.slice(0, 30)}>{p}</p>)}
            <p>{author.coverage}</p>
          </div>
          <ul className="mt-5 flex flex-wrap gap-2">
            {author.expertise.map((skill) => (
              <li key={skill} className="rounded-full bg-cream px-3 py-1 text-xs font-semibold text-brand-navy">{skill}</li>
            ))}
          </ul>
          {socials.length > 0 && (
            <ul className="mt-4 flex flex-wrap gap-3 text-sm font-semibold">
              {socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} rel="noopener noreferrer me" target="_blank" className="text-brand-red hover:underline">{s.label} ↗</a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
