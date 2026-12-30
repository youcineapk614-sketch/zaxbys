// Brand info blocks on the home page (PRD section 6.10), written in our own words.
// Facts are general and hedged; items marked TODO need checking before going live.

export const howToOrder = {
  title: "How to Order Zaxby's Online, in the App or for Delivery",
  intro:
    "You can order Zaxby's five ways: in the app or on the website, through a delivery app, at the drive-thru, at the counter, or by calling the restaurant. Ordering ahead in the Zaxby's app is the fastest option and the only one that earns rewards points on every order.",
  steps: [
    { title: "Open the app", text: "Download the Zaxby's app or go to the Zaxby's website and sign in, so your order earns points." },
    { title: "Choose a restaurant", text: "Pick the closest location or the one you'll drive past." },
    { title: "Build your order", text: "Add meals, swap sauces, and pick sides and drinks." },
    { title: "Pickup or delivery", text: "Choose in-store pickup, curbside, drive-thru pickup, or delivery." },
    { title: "Pay and go", text: "Pay in the app and head over when your order is ready." },
  ],
  methods: [
    { title: "Zaxby's app & website", text: "Order ahead for pickup or delivery, save favorites, and earn rewards." },
    { title: "Delivery apps", text: "DoorDash, Uber Eats, and Grubhub deliver from most locations. Prices and fees are usually higher there." },
    { title: "Drive-thru", text: "Available at most restaurants, often open later than the dining room." },
    { title: "Dine-in & carryout", text: "Order at the counter and eat in or take it to go." },
    { title: "Catering", text: "Platters and boxed lunches for groups, best ordered a day ahead." },
  ],
  tips: [
    { title: "Save money", text: "Order in the Zaxby's app to earn points and get app-only offers. Delivery apps add fees and often charge more per item." },
    { title: "Skip the wait", text: "Order ahead at lunch and dinner rush, especially for big orders and platters." },
  ],
};

export const hours = {
  title: "Zaxby's Hours: What Time Does Zaxby's Open and Close?",
  intro:
    "Most Zaxby's restaurants open at 10:30 AM every day and close between 9 and 11 PM. Weekday hours usually end earlier than Friday and Saturday, and the drive-thru often stays open after the dining room closes. Hours are set by each location, so check your local store before a late visit.",
  typical: "10:30 AM – 10 PM",
  details: [
    { label: "Opens", value: "10:30 AM at most locations, every day" },
    { label: "Closes", value: "9–10 PM weeknights, 10–11 PM Fri–Sat" },
    { label: "Breakfast", value: "Not served; lunch and dinner all day" },
  ],
  notes: [
    "Drive-thru hours can run later than dining room hours.",
    "Most locations are closed on Thanksgiving and Christmas Day.",
  ],
  holidayNote: "Holiday and franchise hours vary. Confirm in the Zaxby's app or on Google Maps before you go.",
  byDay: [
    ["Monday – Thursday", "10:30 AM", "9:00–10:00 PM"],
    ["Friday – Saturday", "10:30 AM", "10:00–11:00 PM"],
    ["Sunday", "10:30 AM", "9:00–10:00 PM"],
  ],
  // TODO: verify holiday hours
  holidays: [
    ["New Year's Day", "Open, may have reduced hours"],
    ["Easter Sunday", "Many locations open, reduced hours"],
    ["Memorial Day & Labor Day", "Open regular hours"],
    ["Independence Day (July 4)", "Open, may close early"],
    ["Thanksgiving Day", "Most locations closed"],
    ["Christmas Eve", "Open, usually closes early"],
    ["Christmas Day", "Closed"],
  ],
  bestTimes: [
    { title: "Quietest", text: "Mid-afternoon, roughly 2–4 PM." },
    { title: "Busiest", text: "Weekday lunch (noon–1 PM) and dinner (5:30–7 PM)." },
    { title: "Skip the line", text: "Order ahead in the Zaxby's app at rush hour." },
  ],
};

export const history = {
  title: "A Short History of Zaxby's",
  paragraphs: [
    "Zaxby's was started in 1990 by childhood friends Zach McLeroy and Tony Townley, who opened the first restaurant in Statesboro, Georgia, near Georgia Southern University. The menu was small and built around one idea: hand-breaded chicken fingers and wings with sauces you couldn't get anywhere else.",
    "The brand grew through franchising across the Southeast and is now headquartered in Atlanta, Georgia, with more than 1,000 restaurants in 22 states. The core menu still looks a lot like the original — Chicken Fingerz™, wings, Texas toast, and Zax Sauce® — with Zalads®, sandwiches, shakes, and catering added along the way.",
  ],
  facts: [
    { label: "Founded", value: "1990, Statesboro, GA" },
    { label: "Founders", value: "Zach McLeroy & Tony Townley" },
    { label: "Headquarters", value: "Atlanta, Georgia" },
    { label: "Restaurants", value: "1,000+ in 22 states" }, // Zaxby's news boilerplate, Oct–Dec 2026
  ],
};

export const review = {
  title: "Is Zaxby's Good? What Customers Say",
  summary:
    "Most diners rate Zaxby's well for its chicken and sauces. The Chicken Fingerz are thicker and juicier than most fast-food tenders, and Zax Sauce has a loyal following. The common complaints are about price and service speed, which vary a lot from one restaurant to the next.",
  takeaways: [
    { title: "The chicken", text: "Fingerz and wings get the most praise: crispy breading, real white meat, and big portions." },
    { title: "The sauces", text: "Zax Sauce is the standout, and the wing flavors cover everything from sweet to very hot." },
    { title: "The sides", text: "Texas toast and crinkle fries are fan favorites; coleslaw gets mixed reviews." },
    { title: "Price", text: "Meals cost more than burger chains. Plates and family meals are where the value is." },
    { title: "Service", text: "Speed and order accuracy depend on the location, especially at rush hour." },
  ],
  mentioned: [
    { title: "Chicken Finger Plate", text: "the classic order" },
    { title: "Wings & Things", text: "for wings and fingers together" },
    { title: "Zax Sauce", text: "the must-try dip" },
    { title: "Texas toast", text: "the side people miss most" },
  ],
  universityNote: "Curious how Zaxby's trains its teams?",
  universityHref: "/university",
};

export const payments = {
  title: "Zaxby's Payment Methods",
  intro:
    "Zaxby's takes cash, all major credit and debit cards, mobile wallets, and Zaxby's gift cards. Paying in the Zaxby's app also earns rewards points; delivery apps take their own payment, and gift cards and rewards usually can't be used there.",
  // TODO: verify per-method availability
  methods: [
    ["Cash", "Yes", "Counter and drive-thru"],
    ["Credit & debit cards", "Yes", "Visa, Mastercard, American Express, Discover"],
    ["Apple Pay", "Yes (most locations)", "Tap-to-pay readers and in the app"],
    ["Google Pay / Samsung Pay", "Most locations", "Works on tap-to-pay readers"],
    ["Zaxby's gift cards", "Yes", "In store and in the app"],
    ["Personal checks", "No", "—"],
    ["EBT / SNAP", "Generally no", "A few locations may join restaurant meal programs"],
  ],
  methodsNote: "Payment options can vary by franchise location.",
  applePayTitle: "Does Zaxby's Take Apple Pay?",
  applePayAnswer: "Yes",
  applePaySummary:
    "Yes. Most Zaxby's restaurants accept Apple Pay at the counter and the drive-thru, and the Zaxby's app takes it for mobile orders. Just hold your iPhone or Apple Watch near the card reader. A few older franchise locations may not have tap-to-pay terminals yet, so it's worth carrying a card as a backup.",
  details: [
    { title: "In store", text: "Tap your iPhone or Apple Watch on the card reader at the counter." },
    { title: "Drive-thru", text: "Hand-held or window readers accept Apple Pay at most locations." },
    { title: "In the app", text: "Choose Apple Pay at checkout for pickup and delivery orders." },
    { title: "Other wallets", text: "Google Pay and Samsung Pay work on the same tap-to-pay readers." },
  ],
};

export const allergens = {
  title: "Zaxby's Allergen Menu & Gluten-Free Guide",
  intro:
    "Zaxby's is a fried chicken kitchen, so breading, shared fryers, and shared prep areas are part of almost every order. That matters more for allergies than any single ingredient: even an item without wheat or egg can pick up traces in the fryer or on the line.",
  warning:
    "Recipes and suppliers change, and this is a general guide only. If you have a food allergy, ask your restaurant for the latest official Zaxby's allergen information before ordering.",
  rows: [
    ["Wheat / Gluten", "Breaded chicken (Fingerz, wings, sandwiches), Texas toast, buns, egg rolls, desserts"],
    ["Milk", "Cheese, milkshakes, ranch and creamy dressings, Texas toast butter, cheesecake bites"],
    ["Egg", "Zax Sauce®, mayonnaise-based sauces and dressings, Cobb Zalad egg, some breading"],
    ["Soy", "Some sauces, dressings and bread products; items are fried in highly refined soybean oil, which the FDA doesn't count as a major allergen"],
    ["Shellfish", "No item in Zaxby's nutrition guide lists shellfish; limited-time seafood can return, so check new items"],
    ["Peanuts / Tree nuts", "No item in Zaxby's nutrition guide lists peanuts or tree nuts; cross-contact is still possible"],
  ],
  rowsNote: "Shared fryers and prep areas mean cross-contact can happen with any item.",
  saferPicks: [
    { title: "Wheat", text: "A grilled chicken Zalad without Texas toast, croutons, or wonton strips." },
    { title: "Milk", text: "Grilled chicken without cheese, plain fries, and a non-creamy sauce. Skip shakes and Texas toast." },
    { title: "Egg", text: "Skip Zax Sauce, Ranch, and the Cobb Zalad. BBQ and Teriyaki are usually egg-free sauces." },
    { title: "Shellfish", text: "The current menu has no shellfish items. If a limited-time shrimp item returns, ask whether it shares a fryer with other items." },
  ],
  tips: [
    "Tell the cashier about your allergy before you order.",
    "Ask whether items share a fryer — fried items are usually cooked together.",
    "Order sauces and dressings on the side so you can check them.",
    "When in doubt, call the restaurant ahead of time.",
  ],
};

export const customerService = {
  title: "Zaxby's Customer Service & Phone Number",
  intro:
    "For problems with an order, a refund, or your rewards account, contact Zaxby's directly. Calling the guest support line is usually the fastest way to get an answer; for order issues, the restaurant you ordered from can often fix things on the spot.",
  contacts: [
    { label: "Guest support phone", value: "1-866-892-9297", type: "phone", note: "Fastest way to reach Zaxby's" },
    { label: "Support hours", value: "9 AM – 10:30 PM Eastern, 7 days a week", type: "text" },
    // From zaxbys.com/faq (checked 2026-12-04): for delivery orders placed on Zaxbys.com or in the app.
    { label: "Delivery order help", value: "1-833-309-1149", type: "phone", note: "For delivery orders placed on Zaxbys.com or in the app" },
    // Mailing address in Zaxby's privacy statement (checked 2026-12-04).
    { label: "Headquarters", value: "2002 Summit Blvd. NE, 12th Floor, Atlanta, GA 30319, USA", type: "text" },
    // Listed by Elliott.org and other directories; replies typically in 24–48 hours.
    { label: "Guest support email", value: "guestsupport@zaxbys.com", type: "email", note: "Replies usually within 1–2 days" },
  ],
};
