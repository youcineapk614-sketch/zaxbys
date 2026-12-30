// Deals pages. Program details are general; verify TODO items before going live.
import { giftCard, offers, rewards } from "@/data/deals";
import { formatPrice, getCategory, getItem } from "@/data/menu";
import { customerService } from "@/data/brandInfo";
import { currentLocalOffers } from "@/data/localOffers";
import { site } from "@/data/site";

// The coupons page is as new as its newest local store offer
const localStores = currentLocalOffers();
const couponsUpdated = [site.modified, ...localStores.flatMap((store) => store.offers.map((offer) => offer.checked))].sort().at(-1);

const supportPhone = customerService.contacts.find((c) => c.type === "phone").value;

const platesPer25 = Math.floor(25 / getItem("chicken-finger-plate").price);

// "What a gift card buys" examples, priced from the menu data
const price = (id, qty = 1) => getItem(id).price * qty;
const giftExamples = [
  ["$10", "Big Zax Snak Meal", formatPrice(price("big-zax-snak-meal"))],
  ["$25", "Two Chicken Finger Plates", formatPrice(price("chicken-finger-plate", 2))],
  ["$50", "Chicken Fingerz Zax Pack w/ Gallon of Tea", formatPrice(price("chicken-fingerz-zax-pack-w-gallon-of-tea"))],
];

// Cheapest full meals (Fingerz & wings and sandwich meals), for the "best value" table on the coupons page
const valueMeals = [...new Set(["fingerz-wings-meals", "sandwich-meals"].flatMap((id) => getCategory(id).items))]
  .filter((item) => typeof item.price === "number")
  .sort((a, b) => a.price - b.price)
  .slice(0, 4);

export const dealPages = [
  {
    slug: "coupons-promo-codes",
    updated: couponsUpdated,
    title: "Zaxby's Coupons, Meal Deals, Specials & Promo Codes",
    description: "Current Zaxby's meal deals and specials, plus the best ways to save: app offers, rewards, value meals, family packs, and how to spot fake coupons.",
    intro: "Today's Zaxby's deals and every legit way to save on your order.",
    blocks: [
      {
        type: "text",
        paragraphs: [
          "Zaxby's doesn't publish many public promo codes. Most of the real savings come through the Zaxby's app: rewards points, app-only offers, and limited-time deals that show up in your account. The rest come from simply ordering smart.",
        ],
      },
      {
        type: "cards",
        heading: "Current Offers",
        items: offers.map((offer) => ({ title: `${offer.title} (${offer.tag})`, text: offer.detail })),
      },
      {
        type: "localOffers",
        id: "local-offers",
        heading: "Local Store Offers",
        intro:
          "Some Zaxby's restaurants run their own deals and post them on their Facebook pages. These aren't chain-wide offers: each one is from a single store, may have ended since we checked, and won't work anywhere else, so confirm with that store before you go. We list offers for 60 days after we see them.",
        stores: localStores,
        tip: "Tip for any town: a few Zaxby's stores give a Sunday discount when you bring your church bulletin. It's up to each owner, so ask at your own restaurant.",
      },
      {
        type: "table",
        heading: "Best-Value Meals on the Menu",
        intro: "No coupon needed: these full meals are the cheapest way to eat at Zaxby's.",
        columns: ["Meal", "Price"],
        rows: valueMeals.map((item) => [item.name, formatPrice(item.price)]),
        note: "Prices from one Zaxby's store; yours may differ.",
      },
      {
        type: "list",
        heading: "Best Ways to Save at Zaxby's",
        items: [
          { title: "Zaxby's rewards", text: "Earn points on every app order and trade them for free food." },
          { title: "App-only offers", text: "Check the Offers tab in the app before you order; deals rotate." },
          { title: "Email & text sign-ups", text: "Join in the app or on the website to get offers sent to you." },
          { title: "Meals over à la carte", text: "A combo meal almost always beats buying items separately." },
          { title: "Family meals", text: "Zax Packz cost less per person than individual plates." },
          { title: "Skip delivery apps", text: "Menu prices and fees there are higher; pick up instead when you can." },
        ],
      },
      {
        type: "text",
        heading: "When Zaxby's Runs Its Best Deals",
        paragraphs: [
          "Zaxby's deals tend to cluster around new menu launches, when the app pushes limited-time items with bonus points or a lower intro price. Holidays, big game days, and back-to-school season also bring family-meal and catering offers.",
          "The rest of the year, the best \"deal\" is usually ordering the right size: a combo meal instead of separate items, a Zax Packz instead of three plates, and pickup instead of a delivery app.",
        ],
      },
      {
        type: "text",
        heading: "Cheapest Items on the Menu",
        paragraphs: [
          `There's no dollar menu, but a few items stay cheap: a single Nibbler slider costs about ${formatPrice(getItem("the-nibbler").price)}, an extra Chicken Finger about ${formatPrice(getItem("extra-chicken-finger").price)}, and crinkle fries about ${formatPrice(getItem("crinkle-fries").price)}. Add a water and you have a snack for under $5.`,
        ],
      },
      {
        type: "callout",
        tone: "warning",
        title: "Beware of fake coupons",
        text: "Real Zaxby's coupons come from the official app, email, or your local restaurant. Skip sites asking for personal info in exchange for \"free\" codes.",
      },
      { type: "links", heading: "Related", items: [{ label: "Rewards", href: "/rewards" }, { label: "Price Calculator", href: "/price-calculator" }] },
    ],
    faqs: [
      { q: "Does Zaxby's have promo codes for online orders?", a: "Zaxby's mostly offers deals through the app and its rewards program rather than public promo codes." },
      { q: "Does Zaxby's have a dollar menu?", a: `No. The cheapest items are single add-ons like The Nibbler (about ${formatPrice(getItem("the-nibbler").price)}) and an extra Chicken Finger.` },
      { q: "What is the cheapest meal at Zaxby's?", a: `The cheapest full meal is the ${valueMeals[0].name} at about ${formatPrice(valueMeals[0].price)}. Kids meals cost less if you're ordering for a child.` },
      { q: "Does Zaxby's have a student or military discount?", a: "There's no national program, but some franchise locations offer discounts. Ask your local restaurant." },
      { q: "Does Zaxby's have a church discount?", a: "Not across the chain, but some Zaxby's stores give a discount on Sundays, such as 10% off when you bring your church bulletin. Each owner decides, so ask your local restaurant." },
      { q: "Does Zaxby's have kids eat free nights?", a: "Some locations run local kids meal deals on certain nights. Check with your nearest restaurant." },
      {
        q: "Why don't I see the BOGO wings deal in my Zaxby's app?",
        a: "Many Zaxby's app offers, including buy-one-get-one wing deals, are sent only to certain accounts or run only at certain restaurants, and they expire. If a deal someone else has doesn't show for you, it may not have been sent to your account or may not run at your store. Check the Offers tab while signed in, with your own restaurant selected.",
      },
      {
        q: "Why are Zaxby's prices different at my restaurant?",
        a: "Prices are set by location, so the same meal can cost more in one town than another. Restaurants in travel plazas and other express locations may charge more, and delivery apps usually add higher menu prices plus fees. Our prices come from one Zaxby's store's online menu; the Zaxby's app shows the exact prices for your store.",
      },
    ],
  },
  {
    slug: "rewards",
    title: "Zaxby's Rewards: How Zax Rewardz Works",
    description: "How the Zaxby's rewards program works: signing up, earning points, redeeming free food, birthday rewards, and tips to earn faster.",
    intro: rewards.summary,
    blocks: [
      { type: "steps", heading: "How to Join & Earn", items: rewards.steps.map((step, i) => ({ title: ["Sign up", "Earn points", "Redeem"][i], text: step })) },
      // Points rates checked on zaxbys.com/rewards 2026-12-04; reward tiers aren't published there.
      {
        type: "text",
        heading: "How Points Work",
        paragraphs: [
          "You earn 10 points for every $1 you spend on qualifying orders placed in the app, on the website, or in store when you scan your app code. Points build up in your account, and you can trade them for menu items: smaller rewards like a side or a drink take fewer points, and full meals take more.",
          "Sauce Boss VIP members earn 12 points per $1 on digital orders (app and website) instead of 10.",
          "Orders placed through third-party delivery apps usually don't earn points, so ordering directly from Zaxby's is the way to collect them.",
        ],
      },
      {
        type: "list",
        heading: "Member Perks",
        items: [
          { title: "Points on every order", text: "Earn on qualifying purchases in store, at the drive-thru, and online." },
          { title: "Free food", text: "Redeem points for sides, desserts, drinks, and meals." },
          { title: "Sign-up offer", text: "5 free Fingerz with your next $5 purchase after you join." },
          { title: "Birthday reward", text: "A free treat on your birthday every year." },
          { title: "Exclusive offers", text: "App-only deals and early access to new menu items." },
        ],
      },
      {
        type: "list",
        heading: "Tips to Earn Faster",
        items: [
          "Scan your app code every time you order in person — points aren't added later.",
          "Order group meals and catering through your account to rack up points.",
          "Watch for bonus-point offers in the app around new menu launches.",
          "Use your points before they expire if your account goes quiet for a while.",
        ],
      },
      {
        type: "list",
        heading: "App Deals or Points Not Showing?",
        items: [
          { title: "Select your restaurant", text: "Offers and prices are tied to the restaurant chosen in the app. If deals look empty or a store shows as unavailable, select your restaurant again." },
          { title: "Restart the app", text: "Fully close the app (force stop it on Android), open it again, and install any update." },
          { title: "Check your account", text: "Make sure you're signed in to the account that holds your points and offers." },
          { title: "Scan before you pay", text: "In-store points are only added when you scan your app code at checkout." },
          { title: "Still missing?", text: `Contact Zaxby's guest support at ${supportPhone} or through the app, with your order number.` },
        ],
      },
      // Birthday reward (merged from the former /birthday-reward/ page). "Free treat every year" checked 2026-12-04;
      // the exact item, timing and window aren't published.
      {
        type: "steps",
        id: "birthday-reward",
        heading: "Zaxby's Birthday Reward: How to Claim It",
        items: [
          { title: "Join the rewards program", text: "Download the Zaxby's app and create a free account." },
          { title: "Add your birthday", text: "Enter your birth date in your profile. Do it early — accounts often need to be active a few weeks before your birthday." },
          { title: "Watch the app", text: "Your reward appears in the app around your birthday." },
          { title: "Redeem it", text: "Scan the reward at checkout or apply it to a mobile order before it expires." },
        ],
      },
      {
        type: "text",
        heading: "What You Get for Your Birthday",
        paragraphs: [
          "Zaxby's promises members a free treat on their birthday every year. It doesn't publish which item it will be, and it can change, so check what shows up in your app when your birthday comes around.",
        ],
      },
      {
        type: "list",
        heading: "Birthday Reward Not Showing Up?",
        items: [
          { title: "Added too late", text: "If you entered your birthday right before the date, the reward may not trigger until next year." },
          { title: "Wrong account", text: "Make sure you're signed in to the account where you saved your birthday." },
          { title: "Expired", text: "Rewards usually have a short window; check the expiration in the app." },
          { title: "Still missing?", text: "Contact Zaxby's guest support through the app with your account email." },
        ],
      },
      { type: "links", heading: "Related", items: [{ label: "Coupons & Deals", href: "/coupons-promo-codes" }, { label: "Gift Cards", href: "/gift-card" }, { label: "Treats Menu", href: "/#treats" }] },
    ],
    faqs: [
      { q: "Is the Zaxby's rewards program free?", a: "Yes, joining the Zaxby's rewards program is free." },
      { q: "Do Zaxby's reward points expire?", a: "Points can expire after a period of inactivity. Check the program terms in the app for current rules." },
      { q: "Can I earn points on DoorDash or Uber Eats orders?", a: "Usually not. Points are earned on orders placed directly with Zaxby's in the app, on the website, or in store." },
      { q: "How do I earn points when ordering in person?", a: "Open the Zaxby's app and scan your rewards code at the counter or drive-thru before you pay." },
      { q: "Does Zaxby's give a free birthday treat?", a: "Yes. Zax Rewardz members get a free treat on their birthday every year, in the app." },
      { q: "When does the Zaxby's birthday reward show up?", a: "It usually appears in your app around your birthday and stays valid for a limited time." },
      { q: "Can I change my birthday in the Zaxby's app?", a: "Birthdays are usually locked after you set them, so enter the right date the first time." },
    ],
  },
  {
    slug: "gift-card",
    title: "Zaxby's Gift Cards: Buy, Check Balance & Use",
    description: "Where to buy Zaxby's gift cards, how to check your balance, how to use them in store and in the app, and what to do if one is lost.",
    intro: giftCard.summary,
    blocks: [
      // TODO: verify purchase channels and balance-check method
      {
        type: "cards",
        heading: "Where to Buy",
        items: [
          { title: "In restaurant", text: "Ask the cashier at participating Zaxby's locations." },
          { title: "Online", text: "Buy physical or e-gift cards through Zaxby's official gift card page." },
        ],
      },
      {
        type: "steps",
        heading: "How to Check Your Balance",
        items: [
          { title: "Online", text: "Enter your card number and PIN on the official gift card balance page." },
          { title: "In the app", text: "Add the card to the Zaxby's app to see the balance." },
          { title: "In store", text: "Ask the cashier to check the balance at any participating location." },
        ],
      },
      {
        type: "text",
        heading: "Using a Zaxby's Gift Card",
        paragraphs: [
          "You can pay with a gift card at the counter, at the drive-thru, or in the Zaxby's app by adding the card number to your account. If your order costs more than the card balance, you pay the rest with another method. Gift cards can't be used on third-party delivery apps.",
          `They make an easy gift for any chicken fan: a ${formatPrice(25)} card covers about ${platesPer25} Chicken Finger Plate${platesPer25 === 1 ? "" : "s"}.`,
        ],
      },
      {
        type: "table",
        heading: "What a Zaxby's Gift Card Buys",
        intro: "A quick guide to picking an amount, using average menu prices.",
        columns: ["Card amount", "Covers about", "Cost"],
        rows: giftExamples,
        note: "Prices before tax from one Zaxby's store; your restaurant may differ.",
      },
      {
        type: "list",
        heading: "Good Occasions for a Zaxby's Gift Card",
        items: [
          { title: "Teachers & coaches", text: "An easy thank-you that everyone in the South knows how to use." },
          { title: "Students", text: "College towns are full of Zaxby's — the first one opened near Georgia Southern." },
          { title: "Team lunches", text: "A larger card can cover a Zax Packz or a catering platter for the office." },
          { title: "Stocking stuffers", text: "Small amounts make a good add-on gift around the holidays." },
        ],
      },
      {
        type: "callout",
        text: "Keep your gift card number and PIN private. Zaxby's will never ask you to pay with gift cards over the phone — that's a common scam.",
      },
    ],
    faqs: [
      { q: "Do Zaxby's gift cards expire?", a: "Zaxby's gift cards generally don't expire, but check the terms on the back of your card." },
      { q: "Can I use a Zaxby's gift card for delivery apps?", a: "No, gift cards work in store and in the official Zaxby's app, not on third-party delivery apps." },
      { q: "Can I reload a Zaxby's gift card?", a: "Many Zaxby's gift cards can be reloaded in restaurants. Ask your local store." },
      { q: "What if my Zaxby's gift card is lost or stolen?", a: "A lost card works like cash and may not be replaceable. Registering it in the app can help protect the balance." },
      { q: "Can I use a Zaxby's gift card for catering?", a: "Usually yes, for catering orders paid in the restaurant or in the app. Confirm with your store when you place the order." },
    ],
  },
];
