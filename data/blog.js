// Blog posts, rendered by app/blog/page.js (list) and app/blog/[slug]/page.js (post).
//
// Text fields take two inline marks: **bold** and [label](/path or https://…).
// Block types: p, h2 (gets an id for the table of contents), list, facts (label/value card),
// h3 (subheading, not in the table of contents), table, quote, note (highlighted callout), picks (menu items with a short line each),
// image ({ src, width, height, alt, caption, credit }, file in public/images/blog).
// Each post keeps its own published/modified dates; they don't follow site.modified.
// Optional pictures (files in public/images/blog): `image` is shown at the top of the post, `cover`
// on the post's card in the blog list. Give both a real width/height and a descriptive alt.
import { findItem } from "@/data/menu";

// Link to a menu item's page. A post written today must still build after the item leaves the
// menu, so a missing item becomes plain text instead of a broken link.
const itemLink = (slug, label) => {
  const item = findItem(slug);
  return item ? `[${label}](${item.href})` : label;
};

const timonium = {
  slug: "zaxbys-timonium-maryland-opening",
  title: "New Zaxby's Now Open in Timonium, Maryland",
  metaTitle: "New Zaxby's in Timonium, MD: Hours, Menu Prices & What to Know",
  description:
    "Zaxby's opened December 14, 2026 at 2027 York Road in Timonium, Maryland. See the hours, phone, menu prices from the drive-thru board and what to order.",
  excerpt:
    "The new restaurant on York Road opened December 14 with 34 seats and a drive-thru. Here's the address, hours, phone number, menu prices and what's coming next.",
  category: "New Locations",
  image: {
    src: "/images/blog/zaxbys-timonium-md-york-road-opening-day.webp",
    width: 772,
    height: 601,
    alt: "The new Zaxby's at 2027 York Road in Timonium, Maryland on opening day: the storefront, balloon columns, a welcome sign and the drive-thru menu board",
    caption: "Opening day at the Timonium Zaxby's, December 14, 2026.",
    credit: "Photos: Damon Stinger Sr., co-owner, via Facebook",
  },
  cover: {
    src: "/images/blog/zaxbys-timonium-md-storefront.webp",
    width: 382,
    height: 290,
    alt: "Storefront of the new Zaxby's in Timonium, Maryland",
  },
  published: "2026-12-15",
  modified: "2026-12-15",
  blocks: [
    {
      type: "p",
      lead: true,
      text: "**Zaxby's opened a new restaurant at 2027 York Road, Timonium, MD 21093 on Monday, December 14, 2026.** It opened at 10:30 AM. The phone number is (410) 832-3641. It's the second Zaxby's in Baltimore County, after Rosedale.",
    },
    {
      type: "facts",
      heading: "Quick facts",
      rows: [
        ["Address", "2027 York Road, Timonium, MD 21093"],
        ["Landmark", "Across York Road from Smyth Jewelers"],
        ["Phone", "[(410) 832-3641](tel:+14108323641)"],
        ["Opened", "Monday, December 14, 2026, at 10:30 AM"],
        ["Hours", "Sun–Thu 10:30 AM–10 PM · Fri–Sat 10:30 AM–11 PM"],
        ["Ways to order", "Dine-in, drive-thru, pickup, curbside and delivery"],
        ["Seats", "34 inside"],
        ["Jobs", "About 60"],
        ["Owners", "Stradford Empowerment Group, LLC (a franchise)"],
      ],
    },
    { type: "h2", id: "where-is-it", text: "Where is it?" },
    {
      type: "p",
      text: "The restaurant is on York Road in Timonium, across the road from Smyth Jewelers. It's the second Zaxby's in Baltimore County. The first is at 8650 Pulaski Highway in Rosedale, which opened earlier in 2026.",
    },
    { type: "h2", id: "hours", text: "Hours and ways to order" },
    { type: "p", text: "Zaxby's lists these pickup hours for the Timonium restaurant:" },
    {
      type: "table",
      columns: ["Day", "Hours"],
      rows: [
        ["Sunday–Thursday", "10:30 AM – 10:00 PM"],
        ["Friday–Saturday", "10:30 AM – 11:00 PM"],
      ],
    },
    {
      type: "p",
      text: "You can eat inside, use the drive-thru, or order ahead in the Zaxby's app for pickup, curbside pickup or delivery. Drive-thru hours weren't listed yet when we checked, so call the store at [(410) 832-3641](tel:+14108323641) if you're going late.",
    },
    { type: "h2", id: "inside", text: "Inside the new restaurant" },
    {
      type: "p",
      text: "The Timonium Zaxby's has 34 seats inside and a drive-thru lane. It's expected to bring about 60 jobs. Local contractor Hencken & Gaines, Inc. helped build it.",
    },
    { type: "h2", id: "owners", text: "Who owns it?" },
    {
      type: "p",
      text: "The restaurant is a franchise. It's owned and run by Stradford Empowerment Group, LLC, a group of five partners. In its opening announcement, the group said it was the first franchise group to sign a Zaxby's franchise agreement in Maryland.",
    },
    {
      type: "quote",
      text: "Like my father always said, 'You want to show people you love 'em, you feed 'em.'",
      cite: "Gabriel Abato, partner, on why the group opened the restaurant",
    },
    { type: "h2", id: "perryville", text: "What's next: Perryville" },
    {
      type: "p",
      text: "The same group plans a second restaurant at 500 Overlook Court in Perryville, Cecil County. Local news said it would open in the coming weeks, with 30 seats, a drive-thru and about 60 more jobs. It wasn't open yet when we wrote this. We'll update this post when it opens.",
    },
    { type: "p", text: "[Find Zaxby's locations by state →](/locations)" },
    { type: "h2", id: "what-to-order", text: "What to order on your first visit" },
    { type: "p", text: "New to Zaxby's? These are the orders most fans start with:" },
    {
      type: "picks",
      items: [
        { name: itemLink("chicken-finger-plate", "Chicken Finger Plate"), text: "Chicken Fingerz with crinkle fries, coleslaw, Texas toast and Zax Sauce." },
        { name: itemLink("big-zax-snak-meal", "Big Zax Snak Meal"), text: "3 Chicken Fingerz with Zax Sauce, Texas toast, fries and a drink." },
        { name: itemLink("kickin-chicken-sandwich", "Kickin' Chicken Sandwich"), text: "Chicken Fingerz with Tongue Torch sauce and Ranch on Texas toast." },
        { name: itemLink("wings-things-meal", "Wings & Things"), text: "5 wings tossed in the sauce you choose, plus 3 Chicken Fingerz with Zax Sauce, fries and Texas toast." },
        { name: itemLink("blue-zalad", "Blue Zalad"), text: "If you want a salad." },
      ],
    },
    {
      type: "p",
      text: "Not sure which sauce to try? Start with Zax Sauce, then see [every Zaxby's sauce by heat level](/sauces). Want to plan your order? Try our [Calorie Calculator](/calorie-calculator) and [Price Calculator](/price-calculator).",
    },
    { type: "h2", id: "menu-prices", text: "Timonium menu prices" },
    {
      type: "p",
      text: "These prices come from the drive-thru menu board at the Timonium restaurant on opening day, December 14, 2026. Prices can change, and tax isn't included.",
    },
    { type: "h3", text: "Chicken Fingerz & wings meals" },
    {
      type: "table",
      columns: ["Item", "Price", "Calories"],
      rows: [
        ["Big Zax Snak (3 Fingerz)", "$10.99", "890–1,220"],
        ["Chicken Finger Plate, 4 Fingerz", "$12.19", "1,110–1,440"],
        ["Chicken Finger Plate, 5 Fingerz", "$13.19", "1,190–1,520"],
        ["Chicken Finger Plate, 6 Fingerz", "$14.39", "1,430–1,760"],
        ["Wings & Things, boneless", "$13.19", "1,430–1,860"],
        ["Wings & Things, traditional", "$14.89", "1,420–1,850"],
        ["Honey Chipotle Wings & Things", "$14.89", "1,530–1,860"],
        ["Buffalo Wings (5), boneless", "$10.89", "1,030–1,450"],
        ["Buffalo Wings (5), traditional", "$13.29", "1,020–1,450"],
      ],
    },
    { type: "p", text: "\"Go Big\" on a meal costs $1.00 more." },
    { type: "h3", text: "Sandwich meals" },
    {
      type: "table",
      columns: ["Item", "Price", "Calories"],
      rows: [
        ["Kickin' Chicken", "$10.29", "1,030–1,360"],
        ["Signature Sandwich", "$10.49", "920–1,260"],
        ["Grilled Chicken", "$10.69", "800–1,130"],
        ["3 Nibblerz", "$10.69", "1,300–1,630"],
      ],
    },
    { type: "p", text: "Cheese and bacon on the Signature Sandwich cost $1.00 more." },
    { type: "h3", text: "Zalads" },
    {
      type: "table",
      columns: ["Item", "Price", "Calories"],
      rows: [
        ["House Zalad", "$11.99", "560–660"],
        ["Blue Zalad", "$11.99", "510–680"],
        ["Cobb Zalad", "$12.39", "680–780"],
        ["Zensation Zalad (with an egg roll)", "$12.99", "530–640"],
      ],
    },
    { type: "h3", text: "Sides, kids meals and treats" },
    {
      type: "table",
      columns: ["Item", "Price", "Calories"],
      rows: [
        ["Veggie Egg Rolls (2)", "$5.19", "370"],
        ["Fried White Cheddar Bites", "$5.79", "860"],
        ["Fried Pickles", "$5.89", "630"],
        ["Chicken Bacon Ranch Loaded Fries", "$11.79", "1,270"],
        ["Kids Chicken Fingerz", "$6.59", "640–800"],
        ["Kids Grilled Cheese", "$6.59", "730–890"],
        ["Fried Cheesecake Bites", "$6.69", "700"],
        ["Milkshake (Chocolate, Birthday Cake, Vanilla or Strawberry)", "from $5.49", "570–730"],
        ["Chocolate Chip Cookies (3)", "$3.29", "500"],
      ],
    },
    { type: "h3", text: "Wings, Fingerz and Zax Packz" },
    {
      type: "table",
      columns: ["Item", "Price", "Calories"],
      rows: [
        ["10 Boneless Wings", "$12.19", "940–1,120"],
        ["10 Traditional Wings", "$15.89", "910–1,110"],
        ["10 Chicken Fingerz", "$16.29", "1,150"],
        ["Zax Packz: 30 Boneless Wings (with 2 large fries and 4 Texas toast)", "$39.59", "4,630–5,200"],
        ["Zax Packz: 20 Chicken Fingerz (with 2 large fries and 4 Texas toast)", "$39.89", "3,970"],
      ],
    },
    { type: "h3", text: "Drinks" },
    {
      type: "table",
      columns: ["Item", "Price"],
      rows: [
        ["Fountain drink, small / medium / large", "$2.99 / $3.19 / $3.39"],
        ["Peach Sweet Tea or Handcrafted Lemonade", "$1.00 more than a fountain drink"],
        ["Frozen Lemonade (Classic or Strawberry)", "from $4.89"],
      ],
    },
    {
      type: "p",
      text: "New on the board: Honey Chipotle sauce for Fingerz and wings, and the Peppermint Cookies & Cream Milkshake (no price shown).",
    },
    {
      type: "image",
      src: "/images/blog/zaxbys-timonium-md-drive-thru-menu-board.webp",
      width: 1201,
      height: 741,
      alt: "Drive-thru menu board at the Zaxby's in Timonium, Maryland, with Zalads, sandwich meals, sides, Fingerz and wings meals, kids meals, sauces, dry rubs, Zax Packz, treats and drinks",
      caption: "The drive-thru menu board at the Timonium Zaxby's on opening day. Prices on the board can change.",
      credit: "Photo: Damon Stinger Sr., co-owner, via Facebook",
    },
    {
      type: "note",
      title: "Price note",
      text: "Zaxby's prices change from one location to another, because each restaurant sets its own prices. The prices above are from the Timonium menu board on opening day, so they may be different at other Zaxby's restaurants or change over time. [See our full Zaxby's menu with prices](/).",
    },
  ],
  faqs: [
    { q: "When did the Timonium Zaxby's open?", a: "On Monday, December 14, 2026, at 10:30 AM." },
    { q: "What is the address and phone number?", a: "2027 York Road, Timonium, MD 21093. The phone number is (410) 832-3641." },
    {
      q: "What are the hours?",
      a: "Sunday to Thursday, 10:30 AM to 10 PM. Friday and Saturday, 10:30 AM to 11 PM. Hours can change, so check the Zaxby's app before you go.",
    },
    { q: "How much is a Big Zax Snak at the Timonium Zaxby's?", a: "$10.99 on the opening-day menu board, before tax." },
    {
      q: "How much is a Chicken Finger Plate in Timonium?",
      a: "$12.19 for 4 Fingerz, $13.19 for 5 and $14.39 for 6, on the opening-day menu board.",
    },
    { q: "Does the Timonium Zaxby's have a drive-thru?", a: "Yes. It also has 34 seats inside, plus pickup, curbside and delivery." },
    { q: "How many Zaxby's are in Baltimore County?", a: "Two: Rosedale (8650 Pulaski Highway) and Timonium (2027 York Road)." },
    { q: "Is the Perryville Zaxby's open yet?", a: "Not yet. It's planned for 500 Overlook Court and is expected in the coming weeks." },
    { q: "Is there a grand opening deal?", a: "We didn't find one for Timonium. Check the Zaxby's app for offers at this restaurant." },
    {
      q: "Is the Timonium Zaxby's hiring?",
      a: "It was expected to bring about 60 jobs, including cashier, drive-thru and kitchen roles. Apply through the Zaxby's careers site.",
    },
  ],
  sourceNote:
    "Details checked December 15, 2026, from the official Zaxby's location page, the owners' opening announcement and local news. Hours and prices can change, so check with the restaurant before you go.",
};

const libertyTownship = {
  slug: "zaxbys-liberty-township-ohio-opening",
  title: "Zaxby's Is Back in Ohio: The New Liberty Township Restaurant",
  metaTitle: "Zaxby's Liberty Township, Ohio: Address, Hours, Phone & What to Order",
  description:
    "Zaxby's opened at 7111 Marion Way in Liberty Township, Ohio on November 30, 2026. Address, hours, phone, what to order, prices and where Ohio's next Zaxby's is coming.",
  excerpt:
    "Ohio has a Zaxby's again. Here's where the Liberty Township restaurant is, its hours and phone, what to order on your first visit and which Ohio cities are next.",
  category: "New Locations",
  published: "2026-12-26",
  modified: "2026-12-26",
  blocks: [
    {
      type: "p",
      lead: true,
      text: "**Zaxby's opened at 7111 Marion Way in Liberty Township, Ohio on Monday, November 30, 2026, at 10:30 AM.** It's the only Zaxby's in Ohio right now, and the brand's first restaurant in the state in about 16 years. The official grand opening and ribbon cutting followed on Friday, December 18.",
    },
    {
      type: "facts",
      heading: "Quick facts",
      rows: [
        ["Address", "7111 Marion Way, Liberty Township, OH 45044 (Butler County)"],
        ["Landmark", "Freedom Pointe on Liberty Way, the development anchored by Costco"],
        ["Phone", "[(513) 285-3452](tel:+15132853452)"],
        ["Hours", "Daily 10:30 AM–10 PM (holiday hours differ)"],
        ["Opened", "Monday, November 30, 2026, at 10:30 AM"],
        ["Grand opening", "Friday, December 18, 2026"],
        ["Ways to order", "Dine-in, drive-thru, carryout, app pickup and catering"],
        ["Size", "About 2,900 sq ft, 56 seats"],
        ["Owners", "Brad and Amie Haller, local franchisees"],
      ],
    },
    { type: "h2", id: "where-is-it", text: "Where is it?" },
    {
      type: "p",
      text: "The restaurant sits on a 1.2-acre lot at 7111 Marion Way, inside Freedom Pointe, an 88-acre development on Liberty Way in Butler County. Costco is the big store in the same development, so it's an easy stop on a Costco run. Liberty Township is between Cincinnati and Dayton, so it's the closest Zaxby's for both cities for now.",
    },
    { type: "h2", id: "hours", text: "Hours and ways to order" },
    {
      type: "p",
      text: "The restaurant's Facebook page lists **10:30 AM to 10 PM every day**. Zaxby's location listing shows Friday and Saturday until midnight, but the restaurant itself posts 10 PM, so plan on 10 PM. Holiday hours are shorter:",
    },
    {
      type: "table",
      columns: ["Day", "Hours"],
      rows: [
        ["Regular days", "10:30 AM – 10:00 PM"],
        ["Christmas Eve (Dec 24)", "10:30 AM – 2:00 PM"],
        ["Christmas Day (Dec 25)", "Closed"],
        ["New Year's Eve (Dec 31)", "10:30 AM – 7:00 PM"],
        ["New Year's Day (Jan 1)", "Closed"],
      ],
    },
    {
      type: "p",
      text: "You can eat inside, use the drive-thru, take your food to go or order catering for a party. New restaurants are often busiest at lunch, at dinner and on weekends, so the fastest way to get your food is to **order ahead in the Zaxby's app** and pick it up. Hours can change around holidays, so call [(513) 285-3452](tel:+15132853452) if you're going late.",
    },
    {
      type: "note",
      title: "Check before you go",
      text: "In early December the restaurant was drive-thru only for a day because of staffing, and the dining room reopened the next day. New restaurants post changes like this on their [Facebook page](https://www.facebook.com/ZaxbysLibertyTownship), so check it if you plan to eat inside.",
    },
    { type: "h2", id: "first-in-ohio", text: "Is this the first Zaxby's in Ohio?" },
    {
      type: "p",
      text: "Not quite. It's the first Zaxby's in Ohio in about 16 years. Zaxby's opened a restaurant at 2108 N. High Street in Columbus, near Ohio State, in April 2008, and it closed within about a year. Zaxby's calls the Liberty Township opening its \"Ohio debut\", and it's the first of a new wave of Ohio restaurants.",
    },
    {
      type: "p",
      text: "Before it opened, the closest Zaxby's to Cincinnati and Dayton were in Indiana and Kentucky. Local news said the nearest one to Dayton was about 114 miles away, in Shelbyville, Indiana.",
    },
    { type: "h2", id: "owners", text: "Who owns it?" },
    {
      type: "p",
      text: "The restaurant is a franchise, owned and run by Brad and Amie Haller, who live in the area. At the grand opening on Friday, December 18, company and local leaders gave a proclamation to Brad Haller, followed by a 10 AM ribbon cutting. The first 100 guests got a Zaxby's Deck of Dealz (free offers for a year), and there were giveaways and photos with \"Zanta\", Zaxby's take on Santa Claus.",
    },
    {
      type: "quote",
      text: "We are excited to open and bring something different to the area.",
      cite: "Brad Haller, franchisee, before the opening",
    },
    { type: "h2", id: "whats-next", text: "What's next for Zaxby's in Ohio" },
    {
      type: "p",
      text: "In November 2025, Zaxby's signed a deal with a restaurant group to open **10 restaurants in Ohio**, in the Cincinnati, Dayton and Columbus areas. Here's what's been reported so far:",
    },
    {
      type: "table",
      columns: ["Area", "Status"],
      rows: [
        ["Liberty Township (Cincinnati–Dayton)", "Open since November 30, 2026"],
        ["Hilliard (Columbus)", "Planned at 1785 Hilliard Rome Road, a former KFC; local business news targets early 2027"],
        ["More of Cincinnati, Dayton and Columbus", "Part of the 10-restaurant deal; no addresses or dates announced yet"],
      ],
    },
    {
      type: "p",
      text: "We'll update this post when the next Ohio restaurant gets an opening date. [See every state with a Zaxby's →](/locations)",
    },
    { type: "h2", id: "what-to-order", text: "New to Zaxby's? What to order" },
    {
      type: "p",
      text: "Zaxby's started in 1990 in Statesboro, Georgia, and now has more than 1,000 restaurants in 22 states. Chicken fingers and wings are the heart of the menu, but there are also sandwiches, big salads (\"Zalads\"), sides and milkshakes. If you've had Raising Cane's, the Chicken Finger Plate will feel familiar; the big difference is the choice: wings, salads and more than a dozen sauces and dry rubs.",
    },
    {
      type: "picks",
      items: [
        { name: itemLink("chicken-finger-plate", "Chicken Finger Plate"), text: "The classic: Chicken Fingerz with crinkle fries, coleslaw, Texas toast and Zax Sauce. Choose 4, 5 or 6 Fingerz." },
        { name: itemLink("big-zax-snak-meal", "Big Zax Snak Meal"), text: "A smaller meal: 3 Fingerz with Zax Sauce, Texas toast, fries and a drink." },
        { name: itemLink("kickin-chicken-sandwich", "Kickin' Chicken Sandwich"), text: "For spice fans: Fingerz with Tongue Torch sauce and Ranch on Texas toast." },
        { name: itemLink("wings-things-meal", "Wings & Things"), text: "Can't decide? 5 wings in the sauce you pick plus 3 Fingerz, fries and Texas toast." },
        { name: itemLink("fried-white-cheddar-bites", "Fried White Cheddar Bites"), text: "The side fans tell first-timers to add. They come with Ranch." },
        { name: itemLink("blue-zalad", "Blue Zalad"), text: "If you want a salad, with fried or grilled chicken." },
      ],
    },
    {
      type: "p",
      text: "Start with **Zax Sauce**, the house sauce. If you like heat, try Tongue Torch or Nuclear. See [every Zaxby's sauce by heat level](/sauces).",
    },
    { type: "h2", id: "first-visit-tips", text: "Tips for your first visit" },
    {
      type: "list",
      items: [
        "**Get a meal, not single items.** A meal with fries, toast and a drink usually costs less than buying each part on its own.",
        "**Plate sides are limited.** On a plate or meal you can swap between fries, large fries (a little extra), coleslaw and Texas toast. Cheddar Bites and other sides cost extra; they can't replace a meal side.",
        "**Want crispy fries?** Ask for the coleslaw in a separate cup so it doesn't sit next to the fries.",
        "**Feeding a group?** A [Zax Packz family meal](/family-meals) comes with 20 Fingerz or 30 boneless wings, 2 large fries, 4 Texas toast and 4 sauces.",
        "**Skip the line.** Order ahead in the Zaxby's app, especially at lunch and on weekends.",
        "**Looking for a deal?** We didn't find a coupon code for this restaurant. Check the Zaxby's app for offers, and see our [Zaxby's coupons and deals](/coupons-promo-codes) page.",
        "**Plan your order.** Our [Price Calculator](/price-calculator) and [Calorie Calculator](/calorie-calculator) let you build a meal before you go.",
      ],
    },
    { type: "h2", id: "prices", text: "How much does Zaxby's cost?" },
    {
      type: "p",
      text: "We haven't seen the Liberty Township menu board yet. Each Zaxby's sets its own prices, so these are from the Zaxby's online menu for one Georgia restaurant, to give you an idea. Expect prices in Ohio to be close, but not the same.",
    },
    {
      type: "table",
      columns: ["Item", "Price", "Calories"],
      rows: [
        ["Chicken Finger Plate (4 / 5 / 6 Fingerz)", "$11.79 / $13.19 / $14.49", "1,190–2,090"],
        ["Big Zax Snak Meal", "$10.49", "960–1,390"],
        ["Kickin' Chicken Sandwich Meal", "$10.49", "730–1,390"],
        ["Signature Sandwich Meal", "$11.09", "730–1,390"],
        ["Wings & Things Meal", "$13.09", "1,480–2,050"],
        ["20 Wings for $20", "$20.00", "1,520–1,940"],
        ["Fried White Cheddar Bites", "$6.39", "890"],
        ["Blue Zalad", "$12.39", "510–680"],
        ["Kids Chicken Fingerz Meal", "$6.39", "700–810"],
        ["Chicken Fingerz Zax Packz (feeds a family)", "$36.69", "3,970"],
      ],
    },
    {
      type: "note",
      title: "Price note",
      text: "Zaxby's prices change from one location to another, because each restaurant sets its own prices. Check the Zaxby's app for the Liberty Township prices before you order. [See our full Zaxby's menu with prices](/).",
    },
  ],
  faqs: [
    { q: "When did the Liberty Township Zaxby's open?", a: "On Monday, November 30, 2026, at 10:30 AM. The grand opening and ribbon cutting were on Friday, December 18." },
    { q: "What is the address and phone number?", a: "7111 Marion Way, Liberty Township, OH 45044, in the Freedom Pointe development on Liberty Way near Costco. The phone number is (513) 285-3452." },
    {
      q: "What are the hours?",
      a: "10:30 AM to 10 PM every day, according to the restaurant's Facebook page. Hours can change, so check the Zaxby's app or call before you go late.",
    },
    { q: "Is it open on New Year's?", a: "On New Year's Eve it's open 10:30 AM to 7 PM. It's closed on New Year's Day." },
    { q: "Was there a grand opening deal?", a: "Yes. At the December 18 grand opening, the first 100 guests got a Deck of Dealz with free offers for a year. That offer is over; check the Zaxby's app for current deals." },
    { q: "Is this the only Zaxby's in Ohio?", a: "Yes, for now. A Columbus-area restaurant in Hilliard is planned next, and more are coming to Cincinnati, Dayton and Columbus." },
    { q: "Didn't Ohio have a Zaxby's before?", a: "Yes. A Zaxby's opened on N. High Street in Columbus in 2008 and closed within about a year. Liberty Township is the first one in about 16 years." },
    { q: "When is Zaxby's coming to Columbus?", a: "The first Columbus-area restaurant is planned at 1785 Hilliard Rome Road in Hilliard. Local business news says it's targeting early 2027; Zaxby's hasn't announced a date." },
    { q: "Is Zaxby's coming to Dayton or Cincinnati?", a: "Yes. They're part of a 10-restaurant Ohio deal Zaxby's signed in November 2025. No addresses or dates have been announced yet beyond Liberty Township." },
    { q: "Does it have a drive-thru?", a: "Yes. It also has 56 seats inside and carryout." },
    { q: "Are the prices the same as other Zaxby's?", a: "Not exactly. Each Zaxby's sets its own prices, so check the Zaxby's app for this restaurant's prices." },
    { q: "Who owns the Liberty Township Zaxby's?", a: "Local franchisees Brad and Amie Haller." },
    { q: "Is the Liberty Township Zaxby's hiring?", a: "Yes. The restaurant posts job links on its Facebook page." },
  ],
  sourceNote:
    "Details checked December 26, 2026, from the restaurant's Facebook page, Zaxby's location listing and newsroom, and local reporting by the Journal-News, WLWT, Cincinnati CityBeat, WDTN and Columbus Navigator. Hours and prices can change, so check with the restaurant before you go.",
};

// Newest first
export const posts = [timonium, libertyTownship].sort((a, b) => b.published.localeCompare(a.published));

export const getPost = (slug) => posts.find((post) => post.slug === slug);

// Plain text of a post (marks removed), for reading time and search snippets.
const plain = (text) => String(text).replace(/\*\*/g, "").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");

export function readingMinutes(post) {
  const parts = post.blocks.flatMap((block) => [
    block.text,
    block.heading,
    block.cite,
    ...(block.rows || []).flat(),
    ...(block.items || []).flatMap((item) => (typeof item === "string" ? [item] : [item.name, item.text])),
  ]);
  const words = [...parts, ...post.faqs.flatMap((faq) => [faq.q, faq.a])]
    .filter(Boolean)
    .map(plain)
    .join(" ")
    .split(/\s+/).length;
  return Math.max(1, Math.round(words / 230));
}

export const plainText = plain;
