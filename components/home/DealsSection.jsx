import Link from "next/link";
import SectionHeading from "@/components/ui/SectionHeading";
import { birthdayReward, giftCard, offers, rewards } from "@/data/deals";
import { formatDate } from "@/lib/format";

export default function DealsSection() {
  return (
    <section id="deals" className="scroll-mt-20 bg-cream py-16" aria-labelledby="deals-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          id="deals-heading"
          title="Zaxby's Deals, Rewards & Offers"
          description="What's new and limited-time on the Zaxby's menu right now, plus how to earn free food through Zax Rewardz and your birthday reward."
        />

        {/* Seasonal / monthly offers */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {offers.map((offer) => (
            <article key={offer.title} className="relative overflow-hidden rounded-2xl bg-white p-6 shadow-sm ring-1 ring-black/5">
              <span className="inline-block rounded-full bg-brand-yellow px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-brand-navy">
                {offer.tag}
              </span>
              <h3 className="mt-4 font-display text-xl font-bold">{offer.title}</h3>
              <p className="mt-2 text-sm text-ink/70">{offer.detail}</p>
              <p className="mt-4 text-xs font-semibold text-brand-red">
                Since <time dateTime={offer.since}>{formatDate(offer.since)}</time>
                {offer.until && (
                  <>
                    {" · Ends "}
                    <time dateTime={offer.until}>{formatDate(offer.until)}</time>
                  </>
                )}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-6 grid gap-4 lg:grid-cols-[1.4fr_1fr]">
          {/* Rewards */}
          <article className="rounded-2xl bg-brand-navy p-6 text-white sm:p-8">
            <h3 className="font-display text-2xl font-bold text-white">{rewards.title}</h3>
            <p className="mt-2 text-white/75">{rewards.summary}</p>
            <ol className="mt-6 space-y-3">
              {rewards.steps.map((step, i) => (
                <li key={step} className="flex gap-3">
                  <span className="grid size-7 shrink-0 place-items-center rounded-full bg-brand-yellow text-sm font-bold text-brand-navy">
                    {i + 1}
                  </span>
                  <span className="text-white/85">{step}</span>
                </li>
              ))}
            </ol>

            {/* Birthday reward is a rewards-program perk, so it lives inside the rewards card */}
            <div className="mt-6 flex gap-4 rounded-2xl bg-brand-red p-5">
              <span className="text-3xl" aria-hidden="true">🎂</span>
              <div>
                <h4 className="font-display text-lg font-bold text-white">{birthdayReward.title}</h4>
                <p className="mt-1 text-sm text-white/90">{birthdayReward.summary}</p>
              </div>
            </div>

            <Link href={rewards.href} className="mt-6 inline-block font-semibold text-brand-yellow hover:underline">
              How Zax Rewardz works →
            </Link>
          </article>

          {/* Gift card */}
          <article className="flex flex-col justify-center rounded-2xl bg-white p-6 shadow-sm ring-1 ring-black/5 sm:p-8">
            <p className="text-3xl" aria-hidden="true">🎁</p>
            <h3 className="mt-2 font-display text-xl font-bold">{giftCard.title}</h3>
            <p className="mt-2 text-sm text-ink/70">{giftCard.summary}</p>
            <ul className="mt-5 space-y-3">
              {giftCard.points.map((point) => (
                <li key={point.title} className="rounded-xl bg-cream px-4 py-3 text-sm">
                  <strong className="text-brand-navy">{point.title}:</strong> <span className="text-ink/75">{point.text}</span>
                </li>
              ))}
            </ul>
            <Link href={giftCard.href} className="mt-5 inline-block font-semibold text-brand-red hover:underline">
              Gift card details →
            </Link>
          </article>
        </div>
      </div>
    </section>
  );
}
