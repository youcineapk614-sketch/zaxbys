// Guide pages for the menu sections that had no page of their own (see menuSections in
// menu.config.mjs): item pages for these categories live under them, e.g. /sides/crinkle-fries.
// Every price, calorie count and option list comes from the menu import, so the copy stays current.
import { findItem, formatPrice, getCategory, onMenu, priceRange, caloriesOf, priceOf } from "@/data/menu";
import { plateSides, readMenuItem } from "@/lib/menuItems";
import { plainName } from "@/lib/itemSeo";

const listWords = (words, and = "and") => (words.length < 3 ? words.join(` ${and} `) : `${words.slice(0, -1).join(", ")}, ${and} ${words.at(-1)}`);
const names = (items) => items.map((item) => plainName(item.name));

// First option in an item's option tree whose name matches (depth-first, in menu order)
function findOption(slug, pattern) {
  const walk = (groups) => {
    for (const group of groups || []) {
      for (const option of group.options || []) {
        if (pattern.test(option.name)) return option;
        const found = walk(option.groups);
        if (found) return found;
      }
    }
    return null;
  };
  return walk(readMenuItem(slug)?.customization);
}

// "Regular ($2.69) or Large ($3.19)" from an item's sizes, or null
const sizeList = (slug) => {
  const sizes = readMenuItem(slug)?.sizes?.options || [];
  return sizes.length > 1 ? listWords(sizes.map((size) => `${size.name} (${formatPrice(size.price)})`), "or") : null;
};

// ---------- sandwiches ----------
const sandwichItems = getCategory("sandwich-meals").items;
// Price of the "Sandwich Only" choice: the priced option inside it
function sandwichOnlyPrice(slug) {
  const only = findOption(slug, /sandwich only/i);
  const priced = only?.groups?.flatMap((group) => group.options).find((option) => typeof option.price === "number");
  return priced?.price ?? null;
}
const sandwichRows = sandwichItems
  .filter((item) => /sandwich/i.test(item.name))
  .map((item) => [plainName(item.name), formatPrice(item.price), sandwichOnlyPrice(item.slug) != null ? formatPrice(sandwichOnlyPrice(item.slug)) : "Not listed"]);
const addBacon = findOption("zaxbys-signature-sandwich", /^add bacon$/i);
const addCheese = findOption("zaxbys-signature-sandwich", /^add american cheese$/i);
const grilledSandwich = findItem("grilled-chicken-sandwich");

// ---------- sides ----------
const sideItems = getCategory("sides-fingerz-wings-extras").items;
const friesSizes = sizeList("crinkle-fries");
const seasoning = findOption("chicken-fingerz-kids-meals", /lemon pepper seasoning/i);
const byThePiece = ["chicken-fingerz", "boneless-wings", "traditional-wings"].map(findItem).filter(Boolean);
const quesadillaItems = sideItems.filter((item) => /quesadilla/i.test(item.name));
// The plain sides (not chicken, Nibblerz or quesadillas), e.g. "Coleslaw" from "Coleslaw - Cup"
const sideNames = names(sideItems.filter((item) => !/fingerz|wings|nibbl|quesadilla|finger$/i.test(item.name))).map((name) => name.replace(/\s+-\s+Cup$/i, ""));
// Sides you can pick in a Chicken Finger Plate (either side slot), e.g. ["fries", "large fries", "coleslaw", "Texas toast"]
const plateSideNames = (() => {
  const { first, second } = plateSides();
  return [...new Set([...first, ...second].map((side) => side.name))];
})();
const cheddarBites = findItem("fried-white-cheddar-bites");
const friedPickles = findItem("fried-pickles");
// Dips offered with Fried Pickles, read from the item's versions (Ranch is the default)
const pickleDips = (readMenuItem("fried-pickles")?.variants || []).map((v) => plainName(v.name).replace(/ Sauce$/i, ""));
const quesadillaFacts = quesadillaItems
  .map((item) => ({ item, description: readMenuItem(item.slug)?.description?.replace(/[®™©]/g, "").trim() }))
  .filter((q) => q.description);

// ---------- desserts ----------
const treatItems = getCategory("treats").items;
const shakes = treatItems.filter((item) => /milkshake/i.test(item.name));
const shakeFlavors = shakes.map((item) => plainName(item.name).replace(/ Milkshake$/i, ""));
const cookies = findItem("chocolate-chip-cookies");
const cookieSizes = sizeList("chocolate-chip-cookies");
const cheesecake = findItem("fried-cheesecake-bites-with-strawberry-sauce");

// ---------- kids meals ----------
const kidsItems = getCategory("kids-meals").items;
const kidsDrinkGroup = readMenuItem("chicken-fingerz-kids-meals")?.customization
  ?.flatMap((group) => group.options)
  .flatMap((option) => option.groups || [])
  .find((group) => /drink/i.test(group.name));
const kidsDrinks = (kidsDrinkGroup?.options || []).filter((option) => option.price == null).map((option) => option.name);
const kidsUpgrade = (kidsDrinkGroup?.options || []).find((option) => typeof option.price === "number");

// ---------- specials ----------
const featuredItems = getCategory("featured-items").items;
const limitedItems = getCategory("exclusive-offers-limited-time-items").items;
const wingDeals = ["20-wings-for-20", "30-wings-for-30"].map(findItem).filter(Boolean);

export const categoryPages = [
  {
    slug: "sandwiches",
    title: "Zaxby's Chicken Sandwich Menu: Prices & Calories",
    description:
      "Zaxby's chicken sandwich meals with prices and calories: Signature, Spicy Signature, Kickin' Chicken, Grilled Chicken and Nibblerz, plus sandwich-only prices.",
    intro: "Every chicken sandwich meal with prices, calories, sandwich-only prices, and add-ons.",
    blocks: [
      {
        type: "text",
        heading: "What Chicken Sandwiches Does Zaxby's Have?",
        paragraphs: [
          `Zaxby's sandwich menu has ${listWords(names(sandwichItems))}. Each one is sold as a meal with crinkle fries and a small drink, priced ${priceRange(sandwichItems)} at the store we checked.`,
          "The Signature Sandwich is a hand-breaded chicken fillet with dill pickles and Zax Sauce® on a toasted potato bun; the Spicy version swaps in Spicy Zax Sauce. The Kickin' Chicken puts Chicken Fingerz™, Tongue Torch®, and Ranch on Texas toast, and Nibblerz® are small Chicken Finger sliders.",
        ],
      },
      { type: "menu", categoryIds: ["sandwich-meals"] },
      { type: "highlights", heading: "Quick Picks", categoryIds: ["sandwich-meals"] },
      ...(sandwichRows.length
        ? [
            {
              type: "table",
              heading: "Meal vs. Sandwich Only",
              intro: "Every sandwich can be ordered without the fries and drink. Here is what that saves.",
              columns: ["Sandwich", "Meal", "Sandwich only"],
              rows: sandwichRows,
              note: "Prices from one Zaxby's store's online menu; yours may differ.",
            },
          ]
        : []),
      {
        type: "list",
        heading: "Ways to Change Your Sandwich",
        items: [
          addBacon && addCheese
            ? { title: "Add toppings", text: `Bacon costs ${formatPrice(addBacon.price)} extra and American cheese ${formatPrice(addCheese.price)} on the Signature Sandwich.` }
            : { title: "Add toppings", text: "Bacon, cheese, lettuce, and tomato can be added for a small charge." },
          { title: "Pick your sauce", text: "Swap Zax Sauce for Ranch, a wing sauce, or no sauce at no charge." },
          { title: "Go Big", text: "A Go Big meal comes with large fries and a larger drink for a little more." },
          grilledSandwich
            ? { title: "Go lighter", text: `The Grilled Chicken Sandwich meal is the lightest at ${caloriesOf("grilled-chicken-sandwich")}.` }
            : { title: "Go lighter", text: "Skip the fries or pick a lighter sauce to cut calories." },
        ],
      },
      { type: "priceTable", heading: "Zaxby's Sandwich Prices", categoryIds: ["sandwich-meals"] },
      { type: "links", heading: "Related", items: [{ label: "Sauces", href: "/sauces" }, { label: "Sides", href: "/sides" }, { label: "Price Calculator", href: "/price-calculator" }] },
    ],
    faqs: [
      { q: "How much is a chicken sandwich at Zaxby's?", a: `Zaxby's sandwich meals cost ${priceRange(sandwichItems)} with fries and a small drink. Prices vary by location.` },
      ...(sandwichRows.length
        ? [{ q: "Can I order just the sandwich at Zaxby's?", a: `Yes. Pick "Sandwich Only" when you order. ${sandwichRows.map(([name, , only]) => `${name}: ${only}`).join("; ")}.` }]
        : []),
      ...(grilledSandwich
        ? [{ q: "Does Zaxby's have a grilled chicken sandwich?", a: `Yes. The Grilled Chicken Sandwich has a marinated grilled fillet, lettuce, tomatoes, and Ranch on a toasted potato bun. The meal costs about ${priceOf("grilled-chicken-sandwich")} and has ${caloriesOf("grilled-chicken-sandwich")}.` }]
        : []),
      { q: "What is a Nibbler at Zaxby's?", a: "A Nibbler is a hand-breaded Chicken Finger with Zax Sauce on a toasted bun, like a small slider. You can get one on its own, two as a side, or three as a meal." },
    ],
  },
  {
    slug: "sides",
    title: "Zaxby's Sides Menu: Fries, Extras & Prices",
    description:
      "Zaxby's sides with prices and calories: crinkle fries, coleslaw, Texas toast, fried pickles, cheddar bites, egg rolls, loaded fries, quesadillas and more.",
    intro: "Every side and à la carte extra, from crinkle fries to Fingerz and wings by the piece.",
    blocks: [
      {
        type: "text",
        heading: "What Sides Does Zaxby's Have?",
        paragraphs: [
          "Zaxby's classic sides are crinkle fries, coleslaw, and Texas toast, and most meals come with fries and toast. Fried Pickles and Fried White Cheddar Bites are served with Ranch, and Veggie Egg Rolls come with Sweet & Spicy sauce.",
          `This part of the menu also covers the bigger extras: Chicken Bacon Ranch Loaded Fries${quesadillaItems.length ? `, the ${listWords(names(quesadillaItems))}` : ""}, Nibblerz®, and Chicken Fingerz™ or wings by the piece.`,
        ],
      },
      { type: "menu", categoryIds: ["sides-fingerz-wings-extras"] },
      { type: "highlights", heading: "Quick Picks", categoryIds: ["sides-fingerz-wings-extras"] },
      ...(byThePiece.length
        ? [
            {
              type: "table",
              heading: "Fingerz & Wings by the Piece",
              intro: "Order chicken without a meal, in the counts Zaxby's offers.",
              columns: ["Item", "Sizes", "Calories"],
              rows: byThePiece.map((item) => [plainName(item.name), sizeList(item.slug) || formatPrice(item.price), caloriesOf(item.slug)]),
              note: "Prices from one Zaxby's store's online menu; yours may differ.",
            },
          ]
        : []),
      {
        type: "list",
        heading: "Good to Know",
        items: [
          friesSizes ? { title: "Fries sizes", text: `Crinkle fries come in ${friesSizes}.` } : { title: "Fries", text: "Crinkle fries are seasoned with Zaxby's seasoning salt." },
          seasoning
            ? { title: "Fry seasonings", text: `In a meal, you can add Lemon Pepper, Garlic Parmesan, or Nashville Hot seasoning to your fries for ${formatPrice(seasoning.price)}.` }
            : { title: "Fry seasonings", text: "Ask for extra seasoning or seasoning on the side." },
          { title: "Swap your side", text: "Many meals let you trade fries for coleslaw or Texas toast." },
          { title: "Cheapest add-on", text: `A cup of coleslaw costs about ${priceOf("coleslaw-cup")}, and one extra Chicken Finger about ${priceOf("extra-chicken-finger")}.` },
        ],
      },
      { type: "priceTable", heading: "Zaxby's Sides Prices", categoryIds: ["sides-fingerz-wings-extras"] },
      { type: "links", heading: "Related", items: [{ label: "Chicken Fingers", href: "/chicken-fingers" }, { label: "Sauces", href: "/sauces" }, { label: "Calorie Calculator", href: "/calorie-calculator" }] },
    ],
    faqs: [
      { q: "What sides does Zaxby's have?", a: `${listWords(sideNames)}.` },
      { q: "How much are fries at Zaxby's?", a: friesSizes ? `Crinkle fries cost ${friesSizes} at the store we checked.` : `Crinkle fries cost about ${priceOf("crinkle-fries")}.` },
      ...(onMenu(/mac(aroni)? (and|&) cheese/i)
        ? []
        : [{ q: "Does Zaxby's have mac and cheese?", a: `No, it isn't on the menu we checked. The sides are ${listWords(sideNames)}.` }]),
      { q: "Can I buy Chicken Fingerz without a meal?", a: `Yes. Chicken Fingerz come in orders of 5, 10, or 20 (${priceOf("chicken-fingerz")} for 5), and a single extra finger costs about ${priceOf("extra-chicken-finger")}.` },
      ...(cheddarBites && plateSideNames.length && !plateSideNames.some((name) => /cheddar/i.test(name))
        ? [{
            q: "Can I get Cheddar Bites as the side in a Zaxby's meal?",
            a: `No. On Zaxby's online menu, the sides you can pick in a Chicken Finger Plate are ${listWords(plateSideNames, "or")}. Fried White Cheddar Bites are sold on their own for about ${formatPrice(cheddarBites.price)}, served with Ranch.`,
          }]
        : []),
      ...(quesadillaFacts.length
        ? [{
            q: "What's in a Zaxby's quesadilla?",
            a: `${quesadillaFacts.map(({ item, description }) => `${plainName(item.name)} (${formatPrice(item.price)}): ${description}`).join(" ")} That's how Zaxby's describes ${quesadillaFacts.length > 1 ? "them" : "it"} on its menu.`,
          }]
        : []),
      ...(friedPickles && pickleDips.length > 1
        ? [{
            q: "What dip comes with Zaxby's Fried Pickles?",
            a: `${pickleDips[0]}. You can pick a different dip instead: ${listWords(pickleDips.slice(1), "or")}.`,
          }]
        : []),
    ],
  },
  {
    slug: "desserts",
    title: "Zaxby's Desserts & Milkshakes Menu With Prices",
    description:
      "Zaxby's desserts with prices and calories: hand-spun milkshakes, Fried Cheesecake Bites with strawberry sauce, and chocolate chip cookies.",
    intro: "Milkshakes, cheesecake bites, and cookies, with prices and calories.",
    blocks: [
      {
        type: "text",
        heading: "What Desserts Does Zaxby's Have?",
        paragraphs: [
          shakes.length
            ? `Zaxby's desserts are mostly hand-spun milkshakes: ${listWords(shakeFlavors)}, priced ${priceRange(shakes)}. They come in one size (small), topped with whipped cream and a cherry.`
            : "Zaxby's dessert menu is small and changes with the season.",
          [
            cheesecake ? `Fried Cheesecake Bites come with strawberry sauce (${formatPrice(cheesecake.price)}, ${caloriesOf(cheesecake.slug)}).` : "",
            cookies ? `Chocolate chip cookies are baked fresh daily${cookieSizes ? ` and sold as ${cookieSizes}` : ""}.` : "",
          ].filter(Boolean).join(" ") || "Check the menu below for what's available now.",
        ],
      },
      { type: "menu", categoryIds: ["treats"] },
      { type: "highlights", heading: "Quick Picks", categoryIds: ["treats"] },
      { type: "priceTable", heading: "Zaxby's Dessert Prices", categoryIds: ["treats"] },
      { type: "links", heading: "Related", items: [{ label: "Drinks", href: "/drinks-menu" }, { label: "Kids Meals", href: "/kids-meals" }, { label: "Catering", href: "/catering-menu" }] },
    ],
    faqs: [
      ...(shakes.length
        ? [
            { q: "What milkshake flavors does Zaxby's have?", a: `${listWords(shakeFlavors)}. Prices run ${priceRange(shakes)} at the store we checked.` },
            { q: "What sizes do Zaxby's milkshakes come in?", a: "One size: small. Zaxby's lists every milkshake as available in size Small only." },
          ]
        : []),
      ...(cheesecake
        ? [{
            q: "What are Zaxby's Fried Cheesecake Bites?",
            a: `Bite-size pieces of cheesecake, lightly battered and fried, served with strawberry sauce for about ${formatPrice(cheesecake.price)}. Let them cool for a minute before you bite in, because the filling stays hot.`,
          }]
        : []),
      { q: "Does Zaxby's have ice cream?", a: "Not as its own item. There are no cones, cups, or sundaes; the milkshakes are the frozen dessert." },
      ...(cookies ? [{ q: "How much are cookies at Zaxby's?", a: `${cookieSizes ? `Chocolate chip cookies come as ${cookieSizes}.` : `Chocolate chip cookies cost about ${priceOf("chocolate-chip-cookies")}.`} For groups, there's a Cookie Platter on the catering menu.` }] : []),
    ],
  },
  {
    slug: "kids-meals",
    title: "Zaxby's Kids Meals: Menu, Prices & Drinks",
    description:
      "Zaxby's kids meal menu with prices and calories: kid-size Chicken Fingerz or a grilled cheese, with crinkle fries, a treat, and a kids drink.",
    intro: "Both kids meals with prices, calories, and the drinks kids can pick.",
    blocks: [
      {
        type: "text",
        heading: "What Comes in a Zaxby's Kids Meal?",
        paragraphs: [
          `There are ${kidsItems.length} kids meals: ${listWords(names(kidsItems))}, priced ${priceRange(kidsItems)}. Each one comes with crinkle fries, a treat, and a kids drink.`,
          "The Chicken Fingerz kids meal has 2 hand-breaded Chicken Fingerz™ with Zax Sauce® (or another dipping sauce), and the Grilled Cheese is American cheese on Texas toast.",
        ],
      },
      { type: "menu", categoryIds: ["kids-meals"] },
      ...(kidsDrinks.length
        ? [
            {
              type: "list",
              heading: "Kids Drink Choices",
              items: [
                { title: "Included", text: `${listWords(kidsDrinks)}.` },
                ...(kidsUpgrade ? [{ title: "Upgrade", text: `A fountain drink instead costs extra, starting at ${formatPrice(kidsUpgrade.price)} for a ${kidsUpgrade.name.toLowerCase()}.` }] : []),
              ],
            },
          ]
        : []),
      { type: "priceTable", heading: "Zaxby's Kids Meal Prices", categoryIds: ["kids-meals"] },
      { type: "links", heading: "Related", items: [{ label: "Desserts", href: "/desserts" }, { label: "Allergen Menu", href: "/allergen-menu" }, { label: "Calorie Calculator", href: "/calorie-calculator" }] },
    ],
    faqs: [
      { q: "How much is a Zaxby's kids meal?", a: `Kids meals cost ${priceRange(kidsItems)} at the store we checked. Prices vary by location.` },
      { q: "How many Chicken Fingerz are in a kids meal?", a: "Two. The kids Chicken Fingerz meal comes with 2 Fingerz, a dipping sauce, crinkle fries, a treat, and a kids drink." },
      ...(kidsDrinks.length ? [{ q: "What drinks come with a Zaxby's kids meal?", a: `${listWords(kidsDrinks)}. A fountain drink or handcrafted lemonade costs a little extra.` }] : []),
      { q: "Can kids swap the fries?", a: "With the Chicken Fingerz kids meal, you can pick coleslaw or Texas toast instead of fries." },
    ],
  },
  {
    slug: "specials",
    title: "Zaxby's Specials & Limited-Time Menu",
    description:
      "Zaxby's current specials, featured items, and limited-time flavors with prices and calories, checked against the official online menu.",
    intro: "What Zaxby's is featuring right now, plus limited-time flavors and wing deals.",
    blocks: [
      {
        type: "text",
        heading: "What's on Special at Zaxby's?",
        paragraphs: [
          `Zaxby's puts ${featuredItems.length} items first on its online menu right now and lists ${limitedItems.length} as exclusive offers or limited-time items. Many are new flavors of its regular meals, such as Wings & Things or the Chicken Finger Plate tossed in a different sauce or dry rub.`,
          "Limited-time items can leave without much notice, so check your store in the Zaxby's app before you go.",
        ],
      },
      { type: "menu", categoryIds: ["featured-items", "exclusive-offers-limited-time-items"] },
      ...(wingDeals.length
        ? [
            {
              type: "table",
              heading: "Wing Deals",
              columns: ["Deal", "Price", "Calories"],
              rows: wingDeals.map((item) => [plainName(item.name), formatPrice(item.price), caloriesOf(item.slug)]),
              note: "Prices from one Zaxby's store's online menu; yours may differ.",
            },
          ]
        : []),
      { type: "priceTable", heading: "Zaxby's Specials Prices", categoryIds: ["featured-items", "exclusive-offers-limited-time-items"] },
      { type: "links", heading: "Related", items: [{ label: "Coupons & Deals", href: "/coupons-promo-codes" }, { label: "Chicken Fingers", href: "/chicken-fingers" }, { label: "Sauces", href: "/sauces" }] },
    ],
    faqs: [
      { q: "How long do Zaxby's limited-time items last?", a: "Zaxby's doesn't publish end dates for limited-time items, and a store can run out before the offer ends. Check the Zaxby's app for what your store has today." },
      ...(wingDeals.length
        ? [{ q: "Does Zaxby's have a wing deal?", a: `Yes. ${wingDeals.map((item) => `${plainName(item.name)} (${formatPrice(item.price)})`).join(" and ")} let you pick boneless or traditional wings in your choice of sauce or dry rub, with dipping sauces.` }]
        : []),
      { q: "Are Zaxby's specials the same at every location?", a: "Not always. Prices and some offers vary by restaurant, so check your store in the Zaxby's app." },
    ],
  },
];
