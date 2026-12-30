import Link from "next/link";
import SectionHeading from "@/components/ui/SectionHeading";
import { fingerzPerPiece, valuePicks } from "@/data/valuePicks";
import { site } from "@/data/site";
import { formatDate } from "@/lib/format";

// Best-value picks worked out from the store's own prices (data/valuePicks.js).
export default function ValueSection() {
  return (
    <section id="best-value" className="scroll-mt-20 py-16" aria-labelledby="best-value-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          id="best-value-heading"
          title="Best Value at Zaxby's: Deals Worth Ordering"
          description={`Zaxby's prices reward bigger orders. We compared each deal with the same food at its regular price, using the menu prices we checked on ${formatDate(site.lastUpdated)}.`}
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {valuePicks.map((pick) => (
            <article key={pick.title} className="flex flex-col rounded-2xl bg-white p-5 shadow-sm ring-1 ring-black/5 sm:p-6">
              <div className="flex flex-wrap items-center gap-2">
                {pick.saves && (
                  <span className="rounded-full bg-emerald-700 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-white">
                    Save {pick.saves}
                  </span>
                )}
                {pick.deal && <span className="font-display text-sm font-bold text-brand-red">{pick.deal}</span>}
              </div>
              <h3 className="mt-3 font-display text-xl font-bold">
                <Link href={pick.href} className="hover:text-brand-red">{pick.title}</Link>
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/75">{pick.text}</p>
            </article>
          ))}
        </div>

        <div className="mt-6 rounded-2xl bg-cream p-5 sm:p-6">
          <h3 className="font-display text-lg font-bold">Chicken Fingerz by the piece</h3>
          <p className="mt-1 text-sm text-ink/70">The price per Finger drops as the order grows.</p>
          <dl className="mt-4 grid grid-cols-3 gap-3">
            {fingerzPerPiece.map((row) => (
              <div key={row.count} className="rounded-xl bg-white px-3 py-3 text-center shadow-sm ring-1 ring-black/5">
                <dt className="text-[11px] font-semibold uppercase tracking-wide text-ink/60 sm:text-xs sm:tracking-wider">{row.count} Fingerz</dt>
                <dd className="mt-1 font-display text-lg font-extrabold text-brand-navy">{row.price}</dd>
                <dd className="text-xs text-ink/65">{row.each} each</dd>
              </div>
            ))}
          </dl>
        </div>

        <p className="mt-4 text-xs text-ink/65">Prices from one Zaxby&apos;s store, before tax; your local Zaxby&apos;s may charge more or less.</p>
      </div>
    </section>
  );
}
