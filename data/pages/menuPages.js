// Menu pages. Menu sections, highlights, and price tables are pulled live from data/menu.js
// (the menu import), and prices inside the copy use priceOf()/caloriesOf() with item page_slugs
// so the text never goes stale. A removed item fails the build here, so the copy gets fixed.
import { allItems, formatPrice, getItem, onMenu, priceOf, caloriesOf, getCategory, priceRange } from "@/data/menu";
import { plateSides, readMenuItem } from "@/lib/menuItems";
import { plainName } from "@/lib/itemSeo";
import { site } from "@/data/site";
import { formatDate } from "@/lib/format";

// Sauce, dressing and dry-rub names with Zaxby's own heat labels, read from the "extra" items.
const optionNames = (slug, heat) =>
  (readMenuItem(slug)?.customization?.[0]?.options || []).filter((o) => !heat || o.heat === heat).map((o) => plainName(o.name));
const sauceNames = optionNames("extra-sauce");
const hotSauces = optionNames("extra-sauce", "HOT");
const mildSauces = optionNames("extra-sauce", "MILD");
const mediumSauces = optionNames("extra-sauce", "MEDIUM");
const unratedSauces = (readMenuItem("extra-sauce")?.customization?.[0]?.options || []).filter((o) => !o.heat).map((o) => plainName(o.name));
const dressingNames = optionNames("extra-dressing");
const dryRubNames = optionNames("extra-dry-rub");
const dressingCalories = (readMenuItem("extra-dressing")?.variants || []).map((v) => v.nutrition?.calories).filter((n) => typeof n === "number");
const zaladItems = getCategory("zalads").items;
const zaladCalories = zaladItems.map((i) => i.calories).filter(Boolean);
const drinkSizes = readMenuItem("drink")?.sizes?.options || [];
const listWords = (words, and = "and") => (words.length < 3 ? words.join(` ${and} `) : `${words.slice(0, -1).join(", ")}, ${and} ${words.at(-1)}`);
const hasSauce = (pattern) => sauceNames.some((name) => pattern.test(name));
const honeyChipotleHeat = (readMenuItem("extra-sauce")?.customization?.[0]?.options || []).find((o) => /honey chipotle/i.test(o.name))?.heat;
const honeyChipotleMeals = ["honey-chipotle-wings-things", "honey-chipotle-great-8-boneless-wings-meal", "honey-chipotle-chicken-finger-plate"]
  .map((slug) => allItems.find((item) => item.id === slug))
  .filter(Boolean)
  .map((item) => plainName(item.name));

// Chicken Finger Plate side choices and the Regular vs. Dry Rub price of the 4-Fingerz plate
const sides = plateSides();
const sideLabel = (side) => (typeof side.price === "number" && side.price > 0 ? `${side.name} (+${formatPrice(side.price)})` : side.name);
const fourFingerzStyles = (readMenuItem("chicken-finger-plate")?.customization?.find((g) => /number of fingerz/i.test(g.name))?.options?.find((o) => /^4 /.test(o.name))?.groups || [])
  .flatMap((group) => group.options);
const stylePrice = (pattern) => fourFingerzStyles.find((o) => pattern.test(o.name))?.price;
const dryRubUpcharge =
  typeof stylePrice(/dry rub/i) === "number" && typeof stylePrice(/regular/i) === "number" ? stylePrice(/dry rub/i) - stylePrice(/regular/i) : null;

const plate = getItem("chicken-finger-plate");
const fingerzPack = getItem("chicken-fingerz-zax-packz");
const tea = getItem("gallon-of-tea");
const fourPlates = plate.price * 4;
// Zax Pack that includes a gallon of tea, vs. buying the pack and the gallon separately
const teaPack = getItem("chicken-fingerz-zax-pack-w-gallon-of-tea");
const teaPackSaves = fingerzPack.price + tea.price - teaPack.price;
// Sauce The Hallz Bundle vs. its parts bought separately (the House Zalad Platter already
// includes the Texas Toast Platter; the bundle's Fingerz and cookie platters are the regular sizes)
const hallz = getItem("sauce-the-hallz-bundle");
const hallzParts = ["chicken-fingerz-platter", "house-zalad-platter", "gallon-of-sweet-tea", "cookie-platter"].reduce((sum, slug) => sum + getItem(slug).price, 0);

// "Does Zaxby's have …?" FAQs for things people search for that the current menu doesn't have.
// Each one is included only while no current item name matches, so it drops out by itself if the
// item shows up in a later import. They never say whether an item existed before.
const checked = formatDate(site.lastUpdated);
const notOnMenuFaq = (pattern, q, a) => (onMenu(pattern) ? [] : [{ q, a }]);
const findItem = (slug) => allItems.find((item) => item.id === slug);
const shakes = allItems.filter((item) => /milkshake/i.test(item.name));
const shakeFlavors = shakes.map((item) => plainName(item.name).replace(/ Milkshake$/i, ""));
const grilledMains = allItems.filter((item) => /grilled/i.test(item.name) && !/cheese|boxed|platter/i.test(item.name)).map((item) => plainName(item.name));
const sandwiches = getCategory("sandwich-meals").items.filter((item) => /sandwich/i.test(item.name)).map((item) => plainName(item.name));
const quesadillas = allItems.filter((item) => /quesadilla/i.test(item.name)).map((item) => `${plainName(item.name)} (${formatPrice(item.price)})`);
const houseZalad = readMenuItem("the-house-zalad");
const zaladCal = (name) => houseZalad?.variants?.find((v) => v.name === name)?.nutrition?.calories;
const frozenLemonade = findItem("frozen-lemonade");

const grilledFingersAnswer = [
  `No. Zaxby's Chicken Fingerz are only sold hand-breaded and fried; there's no grilled version on the menu we checked on ${checked}.`,
  grilledMains.length ? `For grilled chicken, order the ${listWords(grilledMains)} or any Zalad with grilled chicken instead of fried.` : "For grilled chicken, order any Zalad with grilled chicken instead of fried.",
  zaladCal("Grilled") && zaladCal("Fried")
    ? `Zaxby's nutrition guide lists the House Zalad at ${zaladCal("Grilled")} calories with grilled chicken and ${zaladCal("Fried")} with fried.`
    : "",
].filter(Boolean).join(" ");

const tacosAnswer = [
  `No. There are no tacos of any kind on the Zaxby's menu we checked on ${checked}, so no chicken finger tacos either.`,
  quesadillas.length ? `The only tortilla items right now are the limited-time ${listWords(quesadillas)}.` : "",
  sandwiches.length ? `For a handheld chicken meal, there are the ${listWords(sandwiches)}.` : "",
  "If you just want Fingerz, you can buy them by the piece or as a plate (prices above).",
].filter(Boolean).join(" ");

const chickenSaladAnswer = [
  `No. Zaxby's doesn't sell chicken salad or a chicken salad sandwich; neither is on the menu we checked on ${checked}.`,
  `Its salads are Zalads: mixed greens topped with fried Chicken Fingerz or grilled chicken, ${priceRange(zaladItems)} at the store we checked.`,
  sandwiches.length ? `For a chicken sandwich, Zaxby's has the ${listWords(sandwiches)}.` : "",
].filter(Boolean).join(" ");

const shakeFlavorAnswer = [
  `No. Neither flavor is on the Zaxby's menu we checked on ${checked}.`,
  shakes.length ? `The milkshakes on the menu right now are ${listWords(shakeFlavors)}, priced ${priceRange(shakes)}.` : "Milkshakes aren't on the menu at the store we checked.",
].join(" ");

const iceCreamAnswer = [
  `Not as its own item. The Zaxby's menu we checked on ${checked} has no ice cream cones, cups, or sundaes.`,
  shakes.length ? `Its frozen desserts are the milkshakes, in ${listWords(shakeFlavors)} (${priceRange(shakes)}).` : "",
  frozenLemonade ? `For something icy and fruity, there's Frozen Lemonade (${formatPrice(frozenLemonade.price)}).` : "",
].filter(Boolean).join(" ");

export const menuPages = [
  {
    slug: "chicken-fingers",
    title: "Zaxby's Chicken Fingers (Tenders) Menu, Prices & Calories",
    description:
      "Zaxby's chicken fingers: the Chicken Finger Plate, Big Zax Snak, Wings & Things and every Fingerz meal with current prices, calories and what's included.",
    intro: "Every Chicken Fingerz™ meal and add-on with current prices, calories, and what comes in the box.",
    blocks: [
      {
        type: "text",
        heading: "What Are Zaxby's Chicken Fingerz (Chicken Tenders)?",
        paragraphs: [
          "Chicken Fingerz™ are the item Zaxby's was built on: strips of white-meat chicken that are hand-breaded in the restaurant and fried until crisp. They're thicker than most fast-food tenders, lightly seasoned, and meant to be dipped.",
          "That dip is usually Zax Sauce®, the tangy, peppery sauce that comes with every finger meal. You can order Fingerz as a full plate, as a smaller snack meal, paired with wings, or by the piece to add to anything else on the menu.",
        ],
      },
      { type: "menu", categoryIds: ["fingerz-wings-meals"] },
      { type: "highlights", heading: "Quick Picks", categoryIds: ["fingerz-wings-meals"] },
      {
        type: "table",
        heading: "What Comes in Each Finger Meal",
        intro: "The main difference between the finger meals is how much chicken you get and whether wings are included.",
        columns: ["Meal", "What's included", "Price"],
        rows: [
          ["Big Zax Snak® Meal", "3 Fingerz, Zax Sauce, crinkle fries, Texas toast, small drink", priceOf("big-zax-snak-meal")],
          ["Chicken Finger Plate", "4, 5, or 6 Fingerz, Zax Sauce, coleslaw, crinkle fries, Texas toast, small drink", `${priceOf("chicken-finger-plate")} (4 Fingerz)`],
          ["Wings & Things Meal", "5 wings + 3 Fingerz, Ranch and Zax Sauce, crinkle fries, Texas toast, small drink", priceOf("wings-things-meal")],
          ["Chicken Fingerz™ Zax Packz", "20 Fingerz, 2 large crinkle fries, 4 Texas toast, 4 sauces", priceOf("chicken-fingerz-zax-packz")],
        ],
        note: "From each meal's description on the Zaxby's menu. What's included can vary by location.",
      },
      {
        type: "text",
        heading: "Buying Chicken Fingerz by the Piece",
        paragraphs: [
          `You don't have to order a full meal. A single extra finger costs about ${priceOf("extra-chicken-finger")} (${caloriesOf("extra-chicken-finger")}), and an order of five Chicken Fingerz™ on their own runs ${priceOf("chicken-fingerz")}. Adding one or two extra fingers to a plate is a cheap way to make it more filling.`,
          "If you plan to add fries, toast, and a drink anyway, the plate is almost always the better deal. Our Price / Deal Calculator shows the difference for your exact order.",
        ],
      },
      {
        type: "list",
        heading: "How to Get More for Your Money",
        items: [
          { title: "Pick the right size", text: "The Big Zax Snak is enough for a light lunch; the plate is a full dinner." },
          { title: "Pick your sauce", text: "Every meal includes a sauce. You don't have to take Zax Sauce — ask for Honey Mustard, Ranch, or another flavor instead." },
          { title: "Feeding three or more?", text: "A Zax Packz usually costs less per person than ordering separate plates." },
          { title: "Use the app", text: "Zaxby's rewards and app-only offers often include finger meals." },
          { title: "Keep your fries crisp", text: "Ask for the coleslaw in its own cup so it doesn't soak the fries on the way home." },
        ],
      },
      { type: "priceTable", heading: "Zaxby's Chicken Fingers Prices", categoryIds: ["fingerz-wings-meals"] },
      {
        type: "links",
        heading: "Related",
        items: [
          { label: "Sauces", href: "/sauces" },
          { label: "Family Meals", href: "/family-meals" },
          { label: "Price Calculator", href: "/price-calculator" },
        ],
      },
    ],
    faqs: [
      { q: "How many Chicken Fingerz come in a Zaxby's Chicken Finger Plate?", a: "You choose 4, 5, or 6 Chicken Fingerz. The plate comes with Zax Sauce, coleslaw, Texas toast, crinkle fries, and a small drink." },
      { q: "How much is a Chicken Finger Plate at Zaxby's?", a: `A Chicken Finger Plate with 4 Fingerz costs about ${priceOf("chicken-finger-plate")}. Prices vary by location.` },
      { q: "What is the difference between the Big Zax Snak and the Chicken Finger Plate?", a: "The Big Zax Snak has 3 Fingerz and no coleslaw. The plate has 4 to 6 Fingerz and adds coleslaw, so it's the bigger meal." },
      { q: "Are Zaxby's Chicken Fingerz made from real chicken breast?", a: "Yes. They're cut from white-meat chicken and hand-breaded in the restaurant." },
      { q: "How many calories are in Zaxby's chicken fingers?", a: `An order of Chicken Fingerz on their own has ${caloriesOf("chicken-fingerz")}, and one extra finger has ${caloriesOf("extra-chicken-finger")}. The Chicken Finger Plate has ${caloriesOf("chicken-finger-plate")} with its sides and drink.` },
      { q: "Are Zaxby's chicken tenders the same as Chicken Fingerz?", a: "Yes. Chicken Fingerz is Zaxby's name for its hand-breaded chicken tenders (some people call them chicken strips)." },
      { q: "Can I get my Chicken Fingerz tossed in a wing sauce?", a: "Most locations can toss Fingerz in a wing sauce. Ask when you order; some stores may charge a small fee." },
      ...(sides.first.length && sides.second.length
        ? [{
            q: "Can I swap the coleslaw on a Chicken Finger Plate?",
            a: `Yes. The plate's two sides (fries and coleslaw by default) can be changed when you order. On Zaxby's online menu, the first side can be ${listWords(sides.first.map(sideLabel), "or")}, and the second side ${listWords(sides.second.map(sideLabel), "or")}. So you can trade the coleslaw for more fries or extra Texas toast.`,
          }]
        : []),
      {
        q: "Is the Chicken Finger Plate different on DoorDash?",
        a: "The meal is the same, but delivery apps use their own menu layout and usually charge higher prices, so the side choices can look different or cost more. The Zaxby's app and website list the plate's side options with the restaurant's own prices, and orders placed there earn Zax Rewardz points, which delivery-app orders usually don't.",
      },
      ...notOnMenuFaq(/grilled (chicken )?(finger|tender)/i, "Does Zaxby's have grilled chicken fingers or tenders?", grilledFingersAnswer),
      ...notOnMenuFaq(/taco/i, "Does Zaxby's have chicken finger tacos?", tacosAnswer),
    ],
  },
  {
    slug: "salads-menu",
    title: "Zaxby's Salads (Zalads) Menu With Prices & Calories",
    description:
      "All Zaxby's salads with prices and calories: the House, Cobb, Blue, and Asian Zensation Zalads, grilled chicken options, salad dressings, and Zalad platters.",
    intro: "Every Zalad® with prices and calories, plus dressings, lighter swaps, and party-size platters.",
    blocks: [
      {
        type: "text",
        heading: "What's on a Zaxby's Zalad?",
        paragraphs: [
          "Zalads® are Zaxby's salads. Each one starts with mixed greens, carrots, and red cabbage, and you choose fried or grilled chicken on top (or the meatless Garden option). Most come with Texas toast on the side; the Asian Zensation comes with a veggie egg roll instead.",
          "They're the most filling lighter option on the menu. With grilled chicken and the dressing on the side, most Zalads land well under the calories of a finger plate.",
        ],
      },
      { type: "menu", categoryIds: ["zalads", "zalad-platters"] },
      {
        type: "cards",
        heading: "Which Zalad Should You Pick?",
        items: [
          { title: "The House Zalad®", text: `The simplest: Cheddar Jack, cucumbers, tomatoes, fried onions, and chicken. ${caloriesOf("the-house-zalad")}.` },
          { title: "The Cobb Zalad®", text: "Adds bacon and hard-boiled egg for more protein and a heartier bowl." },
          { title: "Blue Zalad", text: "Blue cheese, tomatoes, and fried onions with Blue Cheese Dressing for a sharp, tangy flavor." },
          { title: "Asian Zensation Zalad™", text: "Wonton strips, Asian Slaw, a Teriyaki drizzle, Citrus Vinaigrette, and a veggie egg roll on the side." },
        ],
      },
      { type: "highlights", heading: "Quick Picks", categoryIds: ["zalads"] },
      {
        type: "text",
        heading: "Dressings",
        paragraphs: [
          `Every Zalad comes with a dressing, and an extra one costs about ${priceOf("extra-dressing")}. The choices are ${listWords(dressingNames)}.${
            dressingCalories.length ? ` Zaxby's lists them at ${Math.min(...dressingCalories)} to ${Math.max(...dressingCalories)} calories each, so the one you pick makes a real difference.` : ""
          } The Sauces page lists the allergens for each dressing.`,
        ],
      },
      {
        type: "list",
        heading: "How to Make a Zalad Lighter",
        items: [
          { title: "Go grilled", text: "Grilled chicken instead of fried Fingerz is the biggest calorie saver." },
          { title: "Dressing on the side", text: "Dip your fork instead of pouring the whole cup." },
          { title: "Skip the toast", text: "Texas toast adds around 150 calories and most of the carbs." },
          { title: "Low-carb or keto", text: "Grilled chicken, no toast, no wonton strips, and a creamy dressing keeps carbs low." },
        ],
      },
      { type: "priceTable", heading: "Zaxby's Zalad Prices", categoryIds: ["zalads", "zalad-platters"] },
      { type: "links", heading: "Related", items: [{ label: "Nutrition Facts", href: "/nutrition-facts" }, { label: "Calorie Calculator", href: "/calorie-calculator" }, { label: "Catering Menu", href: "/catering-menu" }] },
    ],
    faqs: [
      { q: "What is the healthiest Zalad at Zaxby's?", a: "The House Zalad with grilled chicken and a light dressing on the side is usually the lowest-calorie choice." },
      { q: "How much is a House Zalad at Zaxby's?", a: `A House Zalad costs about ${priceOf("the-house-zalad")}. Prices vary by location.` },
      { q: "How much are Zaxby's salads?", a: `Zaxby's Zalads cost ${priceRange(zaladItems)} at the store we checked. Zalad platters for groups cost more.` },
      {
        q: "How many calories are in a Zaxby's salad?",
        a: zaladCalories.length
          ? `Zaxby's lists its Zalads at ${Math.min(...zaladCalories.map((c) => c.min)).toLocaleString("en-US")} to ${Math.max(...zaladCalories.map((c) => c.max)).toLocaleString("en-US")} calories, depending on the salad, fried or grilled chicken, and dressing.`
          : "Calories depend on the salad, the chicken and the dressing; see each Zalad's page.",
      },
      { q: "Can I get grilled chicken on a Zalad?", a: "Yes. Every Zalad can be ordered with fried or grilled chicken, or as a meatless Garden Zalad." },
      { q: "Do Zaxby's Zalads come with Texas toast?", a: "The House, Cobb, and Blue Zalads come with Texas toast; the Asian Zensation comes with a veggie egg roll instead." },
      { q: "Are Zaxby's Zalads keto-friendly?", a: "They can be. Order grilled chicken, skip the Texas toast and crunchy toppings, and choose a creamy dressing." },
      ...(findItem("blue-zalad")
        ? [{
            q: "Is the Buffalo Blue Zalad still on the Zaxby's menu?",
            a: `Yes, as the Blue Zalad (about ${priceOf("blue-zalad")}). It has blue cheese, tomatoes, fried onions, and Blue Cheese Dressing with fried or grilled chicken.${
              /buffalo garlic blaze/i.test(readMenuItem("blue-zalad")?.description || "") ? " With fried chicken it also gets a drizzle of Buffalo Garlic Blaze sauce, which gives it the Buffalo flavor." : ""
            }`,
          }]
        : []),
      ...notOnMenuFaq(/chicken salad/i, "Does Zaxby's have chicken salad or a chicken salad sandwich?", chickenSaladAnswer),
    ],
  },
  {
    slug: "drinks-menu",
    title: "Zaxby's Drinks Menu: Prices, Sizes & Calories",
    description:
      "Zaxby's drink menu with prices and calories: Coca-Cola fountain drinks, sweet tea, handcrafted and frozen lemonades, milk, juice, and gallons.",
    intro: "Fountain drinks, sweet tea, lemonades, and gallons to share, with prices and calories.",
    blocks: [
      {
        type: "text",
        heading: "What Drinks Does Zaxby's Have?",
        paragraphs: [
          "Zaxby's serves Coca-Cola fountain drinks, fresh-brewed sweet and unsweet tea, and a lineup of handcrafted lemonades and teas. Frozen lemonades, milk, and apple juice round out the menu, and tea and lemonade are also sold by the gallon.",
          `Most meals come with a small drink. On its own, a fountain drink costs about ${priceOf("drink")}, and a handcrafted lemonade runs about ${priceOf("handcrafted-lemonade")}.`,
        ],
      },
      { type: "menu", categoryIds: ["drinks"] },
      {
        type: "list",
        heading: "What to Drink With Your Meal",
        items: [
          { title: "Chicken Finger Plate", text: "Sweet tea is the classic Southern pairing; unsweet if you're watching sugar." },
          { title: "Spicy wings", text: "A frozen lemonade cools down Tongue Torch or Nuclear wings better than soda." },
          { title: "Zalads", text: "Unsweet tea or a diet soda keeps a lighter meal light." },
          { title: "Family dinner", text: "A gallon of tea or lemonade covers the whole table for less than individual drinks." },
        ],
      },
      {
        type: "list",
        heading: "Low- and Zero-Calorie Picks",
        items: [
          { title: "Unsweet tea", text: "Zero calories and free of sugar." },
          { title: "Diet sodas", text: "Diet Coke and Coke Zero have 0 calories." },
          { title: "Water", text: "Free with any order at most locations." },
          { title: "Watch the lemonades", text: "Handcrafted lemonades can reach 700+ calories in a large size." },
        ],
      },
      {
        type: "text",
        heading: "Gallons for Groups",
        paragraphs: [
          `A gallon of tea costs about ${priceOf("gallon-of-tea")} and a gallon of lemonade about ${priceOf("gallon-of-lemonade")}. That's around 8 to 10 servings, which works out far cheaper than buying a drink for everyone. Gallons are popular with Zax Packz and catering orders.`,
        ],
      },
      { type: "priceTable", heading: "Zaxby's Drink Prices & Calories", categoryIds: ["drinks"] },
      { type: "links", heading: "Related", items: [{ label: "Treats & Milkshakes", href: "/#treats" }, { label: "Catering Menu", href: "/catering-menu" }] },
    ],
    faqs: [
      { q: "Does Zaxby's have sweet tea?", a: "Yes. Zaxby's brews sweet and unsweet tea daily and sells both by the cup and by the gallon." },
      { q: "Does Zaxby's serve Coke or Pepsi?", a: "Zaxby's serves Coca-Cola fountain drinks." },
      ...(drinkSizes.length > 1
        ? [{ q: "What drink sizes does Zaxby's have?", a: `Fountain drinks come in ${listWords(drinkSizes.map((s) => (s.price != null ? `${s.name} (${formatPrice(s.price)})` : s.name)))}.` }]
        : []),
      { q: "How much is a gallon of tea at Zaxby's?", a: `A gallon of tea costs about ${priceOf("gallon-of-tea")}. Prices vary by location.` },
      { q: "Does Zaxby's have free refills?", a: "Most dining rooms offer free refills on fountain drinks and tea. Policies can vary by location." },
      {
        q: "Where are the milkshakes?",
        a: shakeFlavors.length ? `Milkshakes are on the Treats menu. The current flavors are ${listWords(shakeFlavors)}.` : "Milkshakes aren't on the menu at the store we checked.",
      },
      ...notOnMenuFaq(/cookie butter|nerds/i, "Does Zaxby's have a Cookie Butter or Nerds Strawberry milkshake?", shakeFlavorAnswer),
      ...notOnMenuFaq(/ice cream/i, "Does Zaxby's sell ice cream?", iceCreamAnswer),
      { q: "Can I upgrade the drink in my meal?", a: "Yes. Meals come with a small drink, and you can upgrade to a handcrafted lemonade, peach tea, or frozen lemonade for a small extra charge." },
    ],
  },
  {
    slug: "sauces",
    title: "Zaxby's Sauces List: Every Wing Flavor & Heat Level",
    description: `All ${sauceNames.length} Zaxby's sauces and wing flavors with Zaxby's own heat labels, from Zax Sauce and Ranch to ${hotSauces[0] || "the hottest"}, plus dressings, dry rubs and prices.`,
    intro: "Every dipping sauce, wing flavor, dressing and dry rub on the menu, with Zaxby's own heat labels.",
    blocks: [
      {
        type: "text",
        heading: "What Sauces Does Zaxby's Have?",
        paragraphs: [
          `Zaxby's lists ${sauceNames.length} sauces you can add to any order: ${listWords(sauceNames)}. Every finger meal comes with a dipping sauce, and wings are tossed in the flavor you pick.`,
          "Zax Sauce® is the signature: creamy, tangy, and peppery, a bit like a seasoned fry sauce. If you only try one, make it that one.",
        ],
      },
      {
        type: "sauceTable",
        itemSlug: "extra-sauce",
        heading: "Zaxby's Sauce List & Heat Levels",
        intro: "The heat label is the one Zaxby's shows on its own menu; sauces it doesn't rate say \"Not labeled\". Allergens come from Zaxby's nutrition guide.",
        // Our own taste notes; a sauce not listed here shows "–"
        flavors: {
          "Zax Sauce": "Creamy, tangy and peppery, the signature dip",
          Ranch: "Cool, creamy buttermilk",
          "Honey Mustard": "Sweet and tangy",
          Teriyaki: "Sweet soy glaze",
          BBQ: "Smoky and sweet",
          "Sweet & Spicy": "Sweet chili with a little heat",
          Wimpy: "Buttery Buffalo with light heat",
          "Hot Honey Mustard": "Honey mustard with a kick",
          "Tongue Torch": "Classic hot Buffalo",
          Nuclear: "Very hot pepper sauce",
          "Honey Chipotle": "Sweet honey with a smoky chipotle finish",
          "Blue Cheese": "Tangy, creamy blue cheese",
        },
        note: "Flavor availability can vary by location and season.",
      },
      {
        type: "sauceTable",
        itemSlug: "extra-dry-rub",
        heading: "Zaxby's Dry Rubs",
        intro: `Dry rubs season your wings or Fingerz without a sauce. Zaxby's offers ${listWords(dryRubNames)}.`,
      },
      {
        type: "sauceTable",
        itemSlug: "extra-dressing",
        showHeat: false,
        heading: "Zaxby's Salad Dressings",
        intro: `Every Zalad comes with a dressing, and you can add another: ${listWords(dressingNames)}.`,
      },
      { type: "menu", categoryIds: ["sauces-dressings"] },
      {
        type: "list",
        heading: "Best Sauce Pairings",
        items: [
          { title: "Chicken Fingerz", text: "Zax Sauce, or Honey Mustard if you want something sweeter." },
          { title: "Traditional wings", text: "Wimpy for flavor without much burn, Tongue Torch for real heat." },
          { title: "Boneless wings", text: "Sweet & Spicy or Teriyaki, with Ranch on the side." },
          { title: "Crinkle fries", text: "Zax Sauce works better than ketchup — try it once." },
        ],
      },
      {
        type: "callout",
        title: "Take it home",
        text: `A 16 oz bottle of Zax Sauce® costs about ${priceOf("zax-sauce-16-oz")} at many locations, which is handy for parties and home-cooked chicken.`,
      },
      { type: "priceTable", heading: "Zaxby's Sauce Prices", categoryIds: ["sauces-dressings"] },
    ],
    faqs: [
      { q: "What is Zax Sauce made of?", a: "Zaxby's doesn't publish the recipe. It tastes like a mayonnaise-based sauce with ketchup, garlic, black pepper, and Worcestershire-style seasoning." },
      {
        q: "What is the hottest sauce at Zaxby's?",
        a: hotSauces.length
          ? `${listWords(hotSauces)} ${hotSauces.length > 1 ? "are the sauces" : "is the only sauce"} Zaxby's labels Hot on its menu.${mediumSauces.length ? ` Next come the Medium ones: ${listWords(mediumSauces)}.` : ""}`
          : "Zaxby's doesn't label any sauce Hot on its current menu.",
      },
      { q: "What sauces does Zaxby's have?", a: `${listWords(sauceNames)}.` },
      { q: "How much is extra sauce at Zaxby's?", a: `An extra sauce cup costs about ${priceOf("extra-sauce")}. Prices vary by location.` },
      { q: "Can I buy Zax Sauce in a bottle?", a: "Yes. Many locations sell 16 oz bottles of Zax Sauce to take home." },
      { q: "What's the mildest wing sauce at Zaxby's?", a: `Zaxby's labels ${listWords(mildSauces)} as Mild.${unratedSauces.length ? ` ${listWords(unratedSauces)} have no heat label at all.` : ""}` },
      {
        q: "What dry rubs does Zaxby's have, and how do I order one?",
        a: `${listWords(dryRubNames)}. When you order wings or a Fingerz meal, pick "Dry Rub" instead of a sauce${
          dryRubUpcharge > 0 ? ` (on a 4-Fingerz Chicken Finger Plate it costs ${formatPrice(dryRubUpcharge)} more than the regular plate)` : ""
        }. You can also add an Extra Dry Rub for about ${priceOf("extra-dry-rub")}.`,
      },
      ...(hasSauce(/blue cheese/i)
        ? [{
            q: "Does Zaxby's have blue cheese for wings?",
            a: `Yes. Blue Cheese is on Zaxby's sauce list, so you can add it to wings for about ${priceOf("extra-sauce")}, and it's also one of the Zalad dressings. Wings come with Ranch, so ask for Blue Cheese instead or as an extra. Some restaurants hand it out as a dressing packet rather than a dipping cup.`,
          }]
        : []),
      ...(hasSauce(/honey chipotle/i)
        ? [{
            q: "Is Zaxby's Honey Chipotle sauce spicy?",
            a: `${honeyChipotleHeat ? `Zaxby's labels it ${honeyChipotleHeat.charAt(0) + honeyChipotleHeat.slice(1).toLowerCase()}.` : "Zaxby's doesn't give it a heat label."} It's more sweet than spicy: honey first, with a smoky chipotle finish.${
              honeyChipotleMeals.length ? ` Besides the dipping sauce, Zaxby's sells it as the ${listWords(honeyChipotleMeals)}.` : ""
            }`,
          }]
        : []),
      ...(hasSauce(/insane/i)
        ? []
        : [{
            q: "Is Zaxby's Insane Sauce discontinued?",
            a: `Insane Sauce isn't on Zaxby's sauce list we checked on ${checked}, and Zaxby's hasn't announced that it's coming back.${
              hotSauces.length ? ` The ${hotSauces.length > 1 ? "sauces" : "sauce"} Zaxby's labels Hot right now ${hotSauces.length > 1 ? "are" : "is"} ${listWords(hotSauces)}.` : ""
            }`,
          }]),
      ...(hasSauce(/marinara/i)
        ? []
        : [{
            q: "Does Zaxby's have marinara sauce?",
            a: `No. Marinara isn't on Zaxby's sauce list we checked on ${checked}. Fried White Cheddar Bites and Fried Pickles come with Ranch, and you can pick another sauce from the list above instead.`,
          }]),
      { q: "What salad dressings does Zaxby's have?", a: `${listWords(dressingNames)}.` },
      { q: "How many sauces come with a meal?", a: "Most finger and wing meals come with one or two dipping sauces. Extra sauces cost a little more." },
    ],
  },
  {
    slug: "family-meals",
    title: "Zaxby's Family Meals & Zax Packz Prices",
    description:
      "Zaxby's family meals (Zax Packz) with prices: 20 Chicken Fingerz or 30 boneless wings with fries or tater chips, and how they compare to separate plates.",
    intro: "Zax Packz family boxes with prices, what's inside, and how much you save versus separate plates.",
    blocks: [
      {
        type: "text",
        heading: "What Is a Zax Packz?",
        paragraphs: [
          "Zax Packz are Zaxby's family meals. Each box has 20 Chicken Fingerz™ or 30 boneless wings, 4 slices of Texas toast, and 4 dipping sauces, plus either 2 large crinkle fries or tater chips.",
          "You can get Fingerz or boneless wings, each with regular sides or with tater chips. Those packs don't include drinks, so many families add a gallon of tea or lemonade.",
          `The Chicken Fingerz and Boneless Wingz Zax Packs w/ Gallon of Tea come with a gallon of sweet or unsweet tea for about ${formatPrice(teaPack.price)}.${teaPackSaves > 0 ? ` That's ${formatPrice(teaPackSaves)} less than a ${plainName(fingerzPack.name)} (${formatPrice(fingerzPack.price)}) plus a separate gallon of tea (${formatPrice(tea.price)}).` : ""}`,
        ],
      },
      { type: "menu", categoryIds: ["zax-packz"] },
      {
        type: "cards",
        heading: "Which Zax Packz Should You Get?",
        items: [
          { title: "Chicken Fingerz™ Zax Packz", text: "The crowd-pleaser: 20 Fingerz with 2 large fries, Texas toast, and your choice of 4 sauces. Best if you have picky eaters." },
          { title: "Boneless Wings Zax Packz", text: "30 boneless wings tossed in the sauce of your choice. Pick one mild and order a hot sauce on the side." },
          { title: "Fingerz & Tater Chips", text: "Swaps the fries for tater chips, which travel better for game day and eating on the go." },
          { title: "Boneless Wings & Tater Chips", text: "30 sauced boneless wings with tater chips, built for sharing in front of the TV." },
          { title: "Zax Pack w/ Gallon of Tea", text: "The Fingerz or boneless wings pack with fries, plus a gallon of sweet or unsweet tea, so the drinks are covered in one order." },
        ],
      },
      { type: "highlights", heading: "Quick Picks", categoryIds: ["zax-packz"] },
      {
        type: "table",
        heading: "Zax Packz vs. Separate Plates",
        intro: "Here's how the Fingerz Zax Packz compares to buying four Chicken Finger Plates.",
        columns: ["Option", "Price", "Notes"],
        rows: [
          ["Chicken Fingerz™ Zax Packz", formatPrice(fingerzPack.price), "20 Fingerz, 2 large fries, 4 toast, 4 sauces, no drinks"],
          ["4 × Chicken Finger Plate (4 Fingerz)", formatPrice(fourPlates), "16 Fingerz, plus coleslaw and 4 small drinks"],
          fourPlates > fingerzPack.price
            ? ["Packz saves", formatPrice(fourPlates - fingerzPack.price), fourPlates > fingerzPack.price + tea.price ? "Still cheaper with a gallon of tea added" : "Before adding drinks"]
            : ["Plates save", formatPrice(fingerzPack.price - fourPlates), "Separate plates cost less at this store"],
        ],
        note: "Prices from one Zaxby's store; yours may differ.",
      },
      {
        type: "list",
        heading: "Make It a Feast",
        items: [
          `Add a gallon of tea (${priceOf("gallon-of-tea")}) or lemonade (${priceOf("gallon-of-lemonade")}) for the table.`,
          "Grab Fried Cheesecake Bites or a few cookies for dessert.",
          "Order extra sauces if your family likes to dip — Zax Sauce goes fast.",
          "For 10 or more people, catering platters are a better fit.",
        ],
      },
      { type: "priceTable", heading: "Zaxby's Family Meal Prices", categoryIds: ["zax-packz"] },
      { type: "links", heading: "Related", items: [{ label: "Catering Menu", href: "/catering-menu" }, { label: "Price Calculator", href: "/price-calculator" }] },
    ],
    faqs: [
      { q: "How many people does a Zax Packz feed?", a: "Zaxby's doesn't list a serving count. A Fingerz Zax Packz has 20 Fingerz, so at 4 to 5 Fingerz each it covers about four people." },
      { q: "How much is a Zax Packz?", a: `A Chicken Fingerz Zax Packz costs about ${priceOf("chicken-fingerz-zax-packz")}. Prices vary by location.` },
      {
        q: "Do Zax Packz come with drinks?",
        a: `Only the Zax Packs w/ Gallon of Tea, which include a gallon of sweet or unsweet tea for about ${formatPrice(teaPack.price)}. With the other packs, drinks are sold separately, and a gallon of tea (${formatPrice(tea.price)}) or lemonade is the cheapest way to add them.`,
      },
      { q: "Can I choose the sauces in a Zax Packz?", a: "Yes. You can pick your dipping sauces or have the wings tossed in a flavor of your choice." },
      { q: "Can I order a Zax Packz ahead?", a: "Yes. Order in the Zaxby's app or online for pickup at a set time, which is the easiest way to get a family meal at dinner rush." },
    ],
  },
  {
    slug: "catering-menu",
    title: "Zaxby's Catering Menu & Platter Prices",
    description:
      "Zaxby's catering menu with prices: Fingerz and wing platters, Zalad platters, boxed lunches, sides, desserts, and gallons, plus how much to order.",
    intro: "Platters, boxed lunches, and party-size sides, with prices and a guide to how much to order.",
    blocks: [
      {
        type: "text",
        heading: "What's on the Zaxby's Catering Menu?",
        paragraphs: [
          "Zaxby's catering covers everything from a ten-person office lunch to a big party. There are five parts: chicken platters (Fingerz, wings, and Nibblerz®), catering bundles that combine several items at one price, Zalad® platters, individually packed boxed lunches, and party-size sides, desserts, and drinks.",
          "Platters work best when people serve themselves. Boxed lunches are better for meetings, where everyone grabs their own meal and nothing has to be split.",
        ],
      },
      {
        type: "steps",
        heading: "How to Order Zaxby's Catering",
        items: [
          { title: "Count your guests", text: "Settle the headcount first; it decides how many platters you need." },
          { title: "Mix your platters", text: "Pair a chicken platter with a Zalad platter so there's a lighter option." },
          { title: "Order ahead", text: "Use the Zaxby's app, website, or call your local restaurant — ideally 24 hours ahead." },
          { title: "Pick up or delivery", text: "Pick up at the restaurant or ask about delivery for larger orders." },
        ],
      },
      { type: "menu", categoryIds: ["platters", "catering-bundles", "zalad-platters", "boxed-lunches", "sides-desserts-sauces-drinks"] },
      {
        type: "table",
        heading: "How Much Should I Order?",
        intro: "A simple planning guide for a lunch where chicken is the main dish.",
        columns: ["Guests", "Chicken", "Sides & drinks"],
        rows: [
          ["12–14", "1 chicken platter (most serve 12–14)", "1 Texas toast platter, 1–2 gallons of tea"],
          ["15–19", "1 large Chicken Fingerz™ platter (60 Fingerz)", "1 Zalad platter, 2 gallons"],
          ["25–30", "2 chicken platters (mix Fingerz and wings)", "Zalad and side platters, 3 gallons"],
        ],
        note: "Serving counts come from Zaxby's platter descriptions. For bigger groups, add a platter per 12–14 guests.",
      },
      {
        type: "priceTable",
        heading: "Zaxby's Catering Prices",
        categoryIds: ["platters", "catering-bundles", "zalad-platters", "boxed-lunches", "sides-desserts-sauces-drinks"],
      },
    ],
    faqs: [
      { q: "How far ahead should I order Zaxby's catering?", a: "At least 24 hours ahead is recommended, and more for very large orders." },
      { q: "How much is a Chicken Fingerz platter?", a: `A Chicken Fingerz platter costs about ${priceOf("chicken-fingerz-platter")}. Prices vary by size and location.` },
      { q: "What comes in a Zaxby's boxed lunch?", a: `Each boxed lunch has one main: Fingerz, boneless wings, a sandwich, Nibblerz, or a Zalad. Chips, coleslaw, and a chocolate chip cookie can be added for an extra charge. The 3 Fingers and Signature Sandwich boxed lunches also come with a bottle of water for about ${priceOf("3-fingers-boxed-lunch-w-bottled-water")}.` },
      {
        q: "What comes in the Sauce The Hallz Bundle?",
        a: `A 40-Fingerz platter with Zax Sauce, a House Zalad Platter with your choice of fried or grilled chicken and dressings, a Texas Toast Platter, a gallon of sweet tea, and 12 chocolate chip cookies, for about ${formatPrice(hallz.price)}.${hallzParts > hallz.price ? ` Bought separately, those platters and the gallon come to about ${formatPrice(hallzParts)}.` : ""}`,
      },
      { q: "Does Zaxby's catering include plates and utensils?", a: "Most catering orders can include plates, napkins, and utensils if you ask when ordering." },
      { q: "Does Zaxby's deliver catering?", a: "Many locations deliver large catering orders. Ask your restaurant when you place the order." },
    ],
  },
];
