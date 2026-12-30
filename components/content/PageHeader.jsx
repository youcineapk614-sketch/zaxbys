import Breadcrumbs from "@/components/ui/Breadcrumbs";
import LastUpdatedBadge from "@/components/ui/LastUpdatedBadge";
import { site } from "@/data/site";

// Navy page header shared by tool and content pages.
// `updated` overrides the badge date (default: site.modified), e.g. the blog list shows its newest post.
// `facts`: optional [{ value, label, href }] boxes under the intro (href = a section on the page).
export default function PageHeader({ title, intro, path, overlap = false, updated = site.modified, facts }) {
  return (
    <section className={`bg-brand-navy pt-10 text-white ${overlap ? "pb-24" : "pb-14"}`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Breadcrumbs items={[{ label: title, href: path }]} />
        <div className="mt-6">
          <LastUpdatedBadge date={updated} />
        </div>
        <h1 className="mt-5 max-w-4xl text-4xl font-extrabold text-white sm:text-5xl">{title}</h1>
        {intro && <p className="mt-4 max-w-2xl text-lg text-white/75">{intro}</p>}
        {facts?.length > 0 && (
          <ul className="mt-8 grid max-w-4xl grid-cols-2 gap-3 lg:grid-cols-4">
            {facts.map((fact) => (
              <li key={fact.label}>
                <a
                  href={fact.href}
                  className="block h-full rounded-2xl bg-white/10 p-4 ring-1 ring-white/15 transition hover:bg-white/15 hover:ring-brand-yellow/60"
                >
                  <span className="block font-display text-2xl font-extrabold text-brand-yellow sm:text-3xl">{fact.value}</span>
                  <span className="mt-1 block text-sm leading-snug text-white/80">{fact.label}</span>
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
