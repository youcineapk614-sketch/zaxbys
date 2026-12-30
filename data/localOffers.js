// Local store offers: deals single Zaxby's restaurants post on their own Facebook pages.
// These are NOT chain-wide offers. Each one is shown on /coupons-promo-codes with its store, its
// source and the day it was checked, and is hidden once it is older than LOCAL_OFFER_MAX_DAYS
// (at build time, and again in the visitor's browser, so a long gap between deploys can't show
// an old offer as new).
//
// To add one: copy an entry and fill in every field. `checked` = the day the post was last seen
// (the 60 days count from it); `posted` = the dates the store posted it, [] when unknown (never guess).
// `detail` may use [label](/path) links. List a store's offers in weekday order.
// Don't guess what a deal includes: if the post doesn't say, write "ask the store what's included".
// Same store, more offers: give them the same store/address so they share one card.

export const LOCAL_OFFER_MAX_DAYS = 60;

export const localOffers = [
  {
    store: "Zaxby's Fernandina Beach",
    city: "Fernandina Beach",
    state: "FL",
    address: "1905 S 14th St",
    source: "https://www.facebook.com/ZaxbysAmeliaIsl",
    checked: "2026-12-28",
    title: "10% off for military, seniors and first responders",
    when: "Every day",
    detail: "10% off for military members, senior citizens and first responders.",
    posted: ["2026-12-11"],
  },
  {
    store: "Zaxby's Fernandina Beach",
    city: "Fernandina Beach",
    state: "FL",
    address: "1905 S 14th St",
    source: "https://www.facebook.com/ZaxbysAmeliaIsl",
    checked: "2026-12-28",
    title: "Free 20 oz drink with a Zalad",
    when: "Mondays",
    detail: "Buy a Zalad and get a 20 oz drink free.",
    posted: ["2026-12-14"],
  },
  {
    store: "Zaxby's Fernandina Beach",
    city: "Fernandina Beach",
    state: "FL",
    address: "1905 S 14th St",
    source: "https://www.facebook.com/ZaxbysAmeliaIsl",
    checked: "2026-12-28",
    title: "Wing Wednesday: 10 wings for $10",
    when: "Wednesdays",
    detail: "10 wings for $10, traditional or boneless.",
    posted: ["2026-12-16"],
  },
  {
    store: "Zaxby's Fernandina Beach",
    city: "Fernandina Beach",
    state: "FL",
    address: "1905 S 14th St",
    source: "https://www.facebook.com/ZaxbysAmeliaIsl",
    checked: "2026-12-28",
    title: "Half-off milkshakes",
    when: "Thursdays",
    detail: "Milkshakes are half off every Thursday.",
    posted: ["2026-12-10", "2026-12-17"],
  },
  {
    store: "Zaxby's Fernandina Beach",
    city: "Fernandina Beach",
    state: "FL",
    address: "1905 S 14th St",
    source: "https://www.facebook.com/ZaxbysAmeliaIsl",
    checked: "2026-12-28",
    title: "$35 weekend Family Pack",
    when: "Saturdays and Sundays",
    detail: "Feeds 4 to 6; mention the promotion when you order. A standard [Zax Packz](/family-meals) is 20 Chicken Fingerz or 30 boneless wings with 2 large fries, 4 slices of Texas Toast and 4 sauces, but confirm what this store includes.",
    posted: ["2026-12-12", "2026-12-20"],
  },
  {
    store: "Zaxby's Fernandina Beach",
    city: "Fernandina Beach",
    state: "FL",
    address: "1905 S 14th St",
    source: "https://www.facebook.com/ZaxbysAmeliaIsl",
    checked: "2026-12-28",
    title: "10% off with a church bulletin",
    when: "Sundays, all day",
    detail: "Bring your church bulletin for 10% off your order.",
    posted: ["2026-12-20"],
  },
  {
    store: "Zaxby's Callahan",
    city: "Callahan",
    state: "FL",
    address: "450027 SR 200",
    title: "10% off with a church bulletin",
    when: "Sundays",
    detail: "Bring your church bulletin for 10% off your meal.",
    // Original post date not known: leave posted empty, never guess it
    posted: [],
    source: "https://www.facebook.com/ZaxbysCallahanFL",
    checked: "2026-12-28",
  },
];

// Offers still fresh on `now` (a Date or ms), grouped into one card per store
export function currentLocalOffers(now = Date.now()) {
  const limit = LOCAL_OFFER_MAX_DAYS * 86400000;
  const fresh = localOffers.filter((offer) => now - Date.parse(`${offer.checked}T12:00:00Z`) <= limit);
  const stores = new Map();
  for (const offer of fresh) {
    const key = `${offer.address}|${offer.city}|${offer.state}`;
    if (!stores.has(key)) stores.set(key, { key, store: offer.store, city: offer.city, state: offer.state, address: offer.address, source: offer.source, offers: [] });
    stores.get(key).offers.push(offer);
  }
  return [...stores.values()];
}
