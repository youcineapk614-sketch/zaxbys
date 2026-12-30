// Deals & Rewards content (PRD section 6.8).
// Offers are real 2026 menu news from Zaxby's newsroom (Jan 14, Feb 23 and Oct 26, 2026 releases).
// `since` is when it started; `until` is only set when an end date was announced. Refresh when the menu changes.

export const offers = [
  {
    title: "New Honey Chipotle Sauce",
    detail: "A new sauce for tossing wings or dipping, plus Honey Chipotle versions of Wings & Things, the Great 8 Boneless Wings Meal and the Chicken Finger Plate.",
    since: "2026-11-02",
    tag: "New on the menu",
  },
  {
    title: "Peppermint Cookies & Cream Milkshake",
    detail: "A hand-spun peppermint shake with cookies & cream pieces, whipped cream and a cherry, in a small size only.",
    since: "2026-11-02",
    tag: "New on the menu",
  },
  {
    title: "Dry Rubs Are Now Permanent",
    detail: "Lemon Pepper, Garlic Parmesan, and Nashville Hot dry rubs on the Chicken Finger Plate, Wings & Things, and Traditional Wings meals.",
    since: "2026-02-23",
    tag: "New on the menu",
  },
  {
    title: "Giant Quesadillas Returned",
    detail: "Chicken Bacon Ranch or Chicken Fajita, each with three Chicken Fingerz in a flour tortilla, served with Ranch and a small drink.",
    since: "2026-01-19",
    tag: "Limited time",
  },
];

export const rewards = {
  title: "Zax Rewardz Program",
  summary:
    "Zaxby's free loyalty program gives you 10 points for every $1 you spend in store or online, which you can trade for free menu items and dollars-off rewards. New members get 5 free Fingerz with their next $5 purchase.",
  // Earn rate, Sauce Boss VIP rate, birthday treat and sign-up offer: zaxbys.com/rewards, checked 2026-12-04.
  // Reward tiers (points per item) aren't published there.
  steps: [
    "Download the Zaxby's app or sign up on Zaxbys.com.",
    "Earn 10 points per $1 by ordering in the app or online, or scanning your code in store.",
    "Redeem points for free menu items, dollars-off rewards, and member-only offers.",
  ],
  href: "/rewards",
};

export const birthdayReward = {
  title: "Birthday Reward",
  summary:
    "Zax Rewardz members get a free treat on their birthday every year. Add your birthday to your profile ahead of time so the reward shows up.",
};

export const giftCard = {
  title: "Gift Cards",
  summary: "Zaxby's gift cards work at participating locations — an easy gift for any chicken fan.",
  // TODO: verify purchase channels and balance-check method
  points: [
    { title: "Buy", text: "At the restaurant counter or on Zaxby's official gift card page." },
    { title: "Check balance", text: "In the Zaxby's app, online, or by asking the cashier." },
    { title: "Use", text: "In store, at the drive-thru, or in the app — not on delivery apps." },
  ],
  href: "/gift-card",
};
