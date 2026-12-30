"use client";

import { useSyncExternalStore } from "react";
import { LOCAL_OFFER_MAX_DAYS } from "@/data/localOffers";
import { formatDate } from "@/lib/format";
import Rich from "@/components/blog/Rich";

// "Local Store Offers" on /coupons-promo-codes. `stores` comes from currentLocalOffers() at build
// time; after load, the browser drops any offer that has since passed LOCAL_OFFER_MAX_DAYS, so a
// long gap between deploys can't show an old offer as new. Every card says it's one store only.

const latest = (store) => store.offers.map((offer) => offer.checked).sort().at(-1);
// "Posted Dec 12 and Dec 20, 2026" (year once when all dates share it); null when the date is unknown
const postedText = (dates = []) => {
  if (!dates.length) return null;
  const sorted = [...dates].sort();
  const oneYear = sorted.every((d) => d.slice(0, 4) === sorted[0].slice(0, 4));
  const parts = sorted.map((d, i) =>
    formatDate(d, oneYear && i < sorted.length - 1 ? { month: "short", day: "numeric" } : { month: "short", day: "numeric", year: "numeric" })
  );
  return `Posted ${parts.length > 1 ? `${parts.slice(0, -1).join(", ")} and ${parts.at(-1)}` : parts[0]}`;
};
const isFresh =(offer, now) => now - Date.parse(`${offer.checked}T12:00:00Z`) <= LOCAL_OFFER_MAX_DAYS * 86400000;

// The visitor's clock, read once per page load. The server snapshot is null, so hydration matches
// the static HTML first and React then re-renders with the browser's date.
const pageLoadedAt = typeof window === "undefined" ? null : Date.now();
const subscribe = () => () => {};

export default function LocalOffers({ heading, intro, stores, tip }) {
  const now = useSyncExternalStore(subscribe, () => pageLoadedAt, () => null);

  const visible = stores
    .map((store) => ({ ...store, offers: now ? store.offers.filter((offer) => isFresh(offer, now)) : store.offers }))
    .filter((store) => store.offers.length > 0);

  return (
    <div>
      {heading && <h2 className="mb-4 text-2xl font-extrabold sm:text-3xl">{heading}</h2>}
      {intro && <p className="mb-4 leading-relaxed text-ink/80">{intro}</p>}
      {visible.length > 0 ? (
        <div className="space-y-4">
          {visible.map((store) => (
            <article key={store.key} className="flex flex-col rounded-2xl border-t-4 border-brand-red bg-white p-5 shadow-sm ring-1 ring-black/5">
              <p className="text-xs font-semibold uppercase tracking-wide text-brand-red">This store only</p>
              <h3 className="mt-1 font-display text-lg font-bold text-brand-navy">{store.store}</h3>
              <p className="text-sm text-ink/70">
                {store.address}, {store.city}, {store.state}
              </p>
              <ul className="mt-3 grid gap-3 sm:grid-cols-2">
                {store.offers.map((offer) => (
                  <li key={offer.title} className="rounded-xl bg-cream px-3 py-2.5">
                    <p className="font-semibold text-brand-navy">{offer.title}</p>
                    <p className="text-xs font-semibold text-brand-red">{offer.when}</p>
                    <p className="mt-1 text-sm leading-relaxed text-ink/75">
                      <Rich text={offer.detail} />
                    </p>
                    {postedText(offer.posted) && <p className="mt-1 text-xs text-ink/55">{postedText(offer.posted)}</p>}
                  </li>
                ))}
              </ul>
              <p className="pt-4 text-xs leading-relaxed text-ink/60">
                From the store&apos;s{" "}
                <a href={store.source} target="_blank" rel="nofollow noopener noreferrer" className="font-semibold text-brand-red hover:underline">
                  Facebook page
                </a>
                , checked <time dateTime={latest(store)}>{formatDate(latest(store))}</time>. Confirm with the store before you go.
              </p>
            </article>
          ))}
        </div>
      ) : (
        <p className="rounded-xl bg-cream px-4 py-3 text-sm text-ink/75">We don&apos;t have any recent local store offers right now. Check your own restaurant&apos;s Facebook page or ask at the counter.</p>
      )}
      {tip && <p className="mt-4 text-sm leading-relaxed text-ink/75">{tip}</p>}
    </div>
  );
}
