// FAQs per page. Prices in answers come from data/menu.js (the menu import) so they stay current.
import { allItems, findItem, formatPrice, getCategory, onMenu, priceOf, priceRange } from "./menu";
import { site } from "./site";
import { customerService } from "./brandInfo";
import { addonPrices, bestValueSummary } from "./valuePicks";
import { formatDate } from "@/lib/format";
import { plainName } from "@/lib/itemSeo";

const words = (list) => (list.length < 3 ? list.join(" and ") : `${list.slice(0, -1).join(", ")}, and ${list.at(-1)}`);
const orWords = (list) => (list.length < 3 ? list.join(" or ") : `${list.slice(0, -1).join(", ")}, or ${list.at(-1)}`);
const clean = (name) => name.replace(/[®™©]/g, "").trim();
const shakeFlavors = allItems.filter((item) => /milkshake/i.test(item.name)).map((item) => clean(item.name).replace(/ Milkshake$/i, ""));
const featured = getCategory("featured-items").items.slice(0, 5).map((item) => clean(item.name));
const grilledItems = allItems.filter((item) => /grilled/i.test(item.name) && !/cheese|boxed|platter/i.test(item.name)).map((item) => clean(item.name));
// Things people search for that the current menu doesn't have (checked against the item names)
const notOnMenu = Object.entries({
  shrimp: /shrimp/i,
  "surf and turf": /surf|turf/i,
  tacos: /taco/i,
  "mac and cheese": /mac(aroni)? (and|&) cheese/i,
  wraps: /\bwrap/i,
  "onion rings": /onion ring/i,
  "fried mushrooms": /mushroom/i,
})
  .filter(([, stem]) => !onMenu(stem))
  .map(([word]) => word);
const has = (word) => notOnMenu.includes(word);
const sideNames = getCategory("sides-fingerz-wings-extras")
  .items.filter((item) => /fries|coleslaw|slaw|toast|pickles|egg roll|cheddar/i.test(item.name) && !/loaded|basket/i.test(item.name))
  .map((item) => plainName(item.name).replace(/\s+-\s+Cup$/i, ""));
const sandwichNames = getCategory("sandwich-meals").items.filter((item) => /sandwich/i.test(item.name)).map((item) => plainName(item.name));
const missingSides = ["mac and cheese", "onion rings", "fried mushrooms"].filter(has);
const quesadillaNames = allItems.filter((item) => /quesadilla/i.test(item.name)).map((item) => plainName(item.name));
// One sentence per kind of missing item, each pointing at what the menu has instead
const notOnMenuAnswer = [
  `No. ${notOnMenu.length > 1 ? "None of these are" : "It isn't"} on the Zaxby's menu we checked on ${formatDate(site.lastUpdated)}. Zaxby's is a chicken restaurant: Chicken Fingerz, wings, chicken sandwiches, and Zalads.`,
  has("shrimp") || has("surf and turf") ? "There's no seafood on the menu, so no shrimp or surf and turf." : "",
  (has("tacos") || has("wraps")) && (sandwichNames.length || quesadillaNames.length)
    ? `For something handheld, there are the ${words(sandwichNames)}${quesadillaNames.length ? `, plus the limited-time ${words(quesadillaNames)}` : ""}.`
    : "",
  missingSides.length && sideNames.length ? `Instead of ${words(missingSides)}, the sides include ${words(sideNames)}.` : "",
].filter(Boolean).join(" ");

const supportPhone = customerService.contacts.find((c) => c.type === "phone").value;
const supportEmail = customerService.contacts.find((c) => c.type === "email")?.value;

// Meatless items on the current menu (only those the import still has)
const meatless = [
  ["the-house-zalad", "Garden Zalads (any Zalad without chicken)"],
  ["grilled-cheese", "the Grilled Cheese kids meal"],
  ["fried-white-cheddar-bites", "Fried White Cheddar Bites"],
  ["fried-pickles", "Fried Pickles"],
  ["veggie-egg-rolls", "Veggie Egg Rolls"],
  ["crinkle-fries", "Crinkle Fries"],
  ["basket-of-texas-toast", "Texas Toast"],
].filter(([slug]) => findItem(slug)).map(([, label]) => label);

// "Secret menu" add-ons, priced from the item option lists
const addonList = [
  addonPrices.bacon != null && `bacon on a sandwich for ${formatPrice(addonPrices.bacon)}`,
  addonPrices.cheese != null && `American cheese for ${formatPrice(addonPrices.cheese)}`,
  addonPrices.lettuce != null && `lettuce for ${formatPrice(addonPrices.lettuce)}`,
  addonPrices.tomato != null && `tomato for ${formatPrice(addonPrices.tomato)}`,
  addonPrices.frySeasoning != null && `Lemon Pepper, Garlic Parmesan, or Nashville Hot seasoning on fries for ${formatPrice(addonPrices.frySeasoning)}`,
].filter(Boolean);

// Full adult meals (sides + drink included): the Fingerz & wings and sandwich meal categories.
const mealPrices = ["fingerz-wings-meals", "sandwich-meals"]
  .flatMap((id) => getCategory(id).items.map((item) => item.price))
  .filter((price) => typeof price === "number");
const cheapestMeal = Math.min(...mealPrices);
const priciestMeal = Math.max(...mealPrices);

export const calorieCalculatorFaqs = [
  {
    q: "How accurate is the Zaxby's Calorie Calculator?",
    a: "It uses the calorie ranges published for each menu item. Many items show a range because calories change with size, sauce, and flavor, so your total is shown as a range too.",
  },
  {
    q: "Why do some items show a calorie range?",
    a: "Meals and wings change with your choices — the sauce or dry rub you pick, the drink, and the portion size. The low end is the lightest option and the high end is the heaviest.",
  },
  {
    q: "How many calories should one meal have?",
    a: "Based on a 2,000-calorie day, many people aim for roughly 500–800 calories per meal. Your own needs depend on age, size, and activity level.",
  },
  {
    q: "What is the lowest-calorie meal at Zaxby's?",
    a: "Grilled options are the lightest. A House Zalad with grilled chicken or a Grilled Chicken Sandwich stays well under most fried meals, especially with dressing on the side.",
  },
];

export const priceCalculatorFaqs = [
  {
    q: "How does the Price / Deal Calculator work?",
    a: "Add any items you want, set the quantity, and the calculator adds them up. You can include your local sales tax and split the total between up to 10 people.",
  },
  {
    q: "How does it find savings?",
    a: "If your selection contains everything included in an official meal (for example, Chicken Fingerz, fries, Texas toast, and a drink), it compares the separate prices with the meal price and suggests the cheaper option.",
  },
  {
    q: "Are these the exact prices at my Zaxby's?",
    a: "Not always. Prices come from one Zaxby's store's online menu and vary by location, so treat the total as an estimate. Check the Zaxby's app for your store's exact prices.",
  },
  {
    q: "What sales tax rate should I enter?",
    a: "Use your state and local restaurant tax rate. Most US rates fall between 4% and 10%. Leave it at 0 to see the price before tax.",
  },
];

export const homeFaqs = [
  {
    q: "How much does a meal at Zaxby's cost?",
    a: `Zaxby's Fingerz, wings, and sandwich meals cost between ${formatPrice(cheapestMeal)} and ${formatPrice(priciestMeal)} before tax. A Big Zax Snak Meal is about ${priceOf("big-zax-snak-meal")}, a Chicken Finger Plate about ${priceOf("chicken-finger-plate")}, and Wings & Things about ${priceOf("wings-things-meal")}. Prices vary by location.`,
  },
  {
    q: "What is the best value at Zaxby's?",
    a: `${bestValueSummary} See the Best Value section above for every comparison.`,
  },
  {
    q: "What is the most popular item at Zaxby's?",
    a: "The Chicken Finger Plate is Zaxby's best-known meal: four hand-breaded Chicken Fingerz with crinkle fries, coleslaw, Texas toast, Zax Sauce, and a drink. Wings & Things is a close second for people who want wings too.",
  },
  {
    q: "What should I order at Zaxby's for the first time?",
    a: [
      `Start with the Chicken Finger Plate (about ${priceOf("chicken-finger-plate")}) and dip it in Zax Sauce: it's the meal Zaxby's is known for.`,
      `If you want wings too, get Wings & Things (${priceOf("wings-things-meal")}). For a sandwich, the Kickin' Chicken (${priceOf("kickin-chicken-sandwich")}) puts Chicken Fingerz, Tongue Torch sauce, and Ranch on Texas toast.`,
      `Fried White Cheddar Bites are a good side to share${shakeFlavors.length ? ", and a milkshake makes the dessert" : ""}.`,
    ].join(" "),
  },
  {
    q: "What's the fastest way to get Zaxby's?",
    a: "Order ahead in the Zaxby's app or on its website and pick a pickup time, so you don't wait in line to order. Orders placed there also earn Zax Rewardz points.",
  },
  {
    q: "What is the healthiest thing to eat at Zaxby's?",
    a: "A House Zalad with grilled chicken and light dressing, or a Grilled Chicken Sandwich, are among the lightest full meals. Skipping the Texas toast and choosing unsweet tea saves even more.",
  },
  {
    q: "How much is Wings & Things at Zaxby's?",
    a: `A Wings & Things Meal costs about ${priceOf("wings-things-meal")}. It comes with five boneless or traditional wings, three Chicken Fingerz, crinkle fries, Texas toast, Ranch and Zax Sauce, and a small drink.`,
  },
  {
    q: "Does Zaxby's serve breakfast?",
    a: "No. Zaxby's doesn't have a breakfast menu. Most restaurants open at 10:30 AM and serve the full lunch and dinner menu all day.",
  },
  {
    q: "What's new on the Zaxby's menu?",
    a: `Zaxby's is featuring ${words(featured)} on its menu right now (checked ${formatDate(site.lastUpdated)}). See the Featured Items section above for the full list with prices.`,
  },
  {
    q: "What milkshake flavors does Zaxby's have?",
    a: shakeFlavors.length
      ? `Zaxby's milkshakes come in ${words(shakeFlavors)}. Prices and calories are in the Treats section above.`
      : "Milkshakes aren't on the menu at the store we checked.",
  },
  {
    q: "Does Zaxby's have grilled chicken?",
    a: grilledItems.length
      ? `Yes. The ${words(grilledItems)} use grilled chicken, and every Zalad can be ordered with grilled instead of fried chicken.`
      : "Every Zalad can be ordered with grilled instead of fried chicken.",
  },
  ...(addonList.length
    ? [{
        q: "Does Zaxby's have a secret menu?",
        a: `No. There's no hidden menu in the app, but the add-ons people share as "secret menu" hacks are regular options: ${words(addonList)}.`,
      }]
    : []),
  ...(meatless.length
    ? [{
        q: "Does Zaxby's have vegetarian options?",
        a: `Yes, a few. Items without meat include ${words(meatless)}. Fried items can share fryers with chicken, so ask your store if that matters to you.`,
      }]
    : []),
  ...(notOnMenu.length
    ? [{
        q: `Does Zaxby's have ${orWords(notOnMenu)}?`,
        a: notOnMenuAnswer,
      }]
    : []),
  {
    q: "Is there a Zaxby's menu PDF?",
    a: "Yes. Download our free Zaxby's menu PDF with prices and calories from the Menu PDF section on this page, and print it or save it to your phone.",
  },
  {
    q: "What time does Zaxby's open?",
    a: "Most Zaxby's restaurants open at 10:30 AM every day. Hours are set by each location, so check your store in the Zaxby's app before an early visit.",
  },
  {
    q: "What time does Zaxby's close?",
    a: "Most Zaxby's restaurants close between 9 and 10 PM on weeknights and between 10 and 11 PM on Friday and Saturday. The drive-thru may stay open later.",
  },
  {
    q: "Is Zaxby's open on Thanksgiving and Christmas?",
    a: "Most Zaxby's locations are closed on Thanksgiving Day and Christmas Day. On other holidays, many stores open with shorter hours.",
  },
  {
    q: "Does Zaxby's deliver?",
    a: "Yes. You can order delivery in the Zaxby's app or through DoorDash, Uber Eats, and Grubhub. Delivery apps usually charge higher menu prices plus fees.",
  },
  {
    q: "What should I do if my Zaxby's order is wrong or missing items?",
    a: `Check your bag before you leave if you can. If something is missing or wrong, call or go back to the restaurant you ordered from; it can usually fix the order on the spot. For app or website orders, or if the restaurant can't help, contact Zaxby's guest support at ${supportPhone} with your order number. The same goes for a concern about food quality.`,
  },
  {
    q: "What if I was charged twice for a Zaxby's app order?",
    a: `Contact Zaxby's guest support at ${supportPhone}${supportEmail ? ` or ${supportEmail}` : ""} with both order numbers and your receipt or bank statement. A second charge that still shows as "pending" can be a temporary card hold that drops off on its own after a few days, so check whether it actually posts.`,
  },
  {
    q: "Does Zaxby's take Apple Pay?",
    a: "Yes. Most locations accept Apple Pay at the counter and drive-thru, and the Zaxby's app accepts it for mobile orders. Cash, cards, Google Pay, and Zaxby's gift cards work too.",
  },
  {
    q: "Is Zaxby's gluten-free?",
    a: "No. Breaded chicken, Texas toast, and buns contain wheat, and fried items share fryers. A grilled chicken Zalad without toast is the closest option; ask your store about cross-contact. Our allergen menu shows the wheat status of every item.",
  },
  {
    q: "How much is a Zaxby's kids meal?",
    a: `Kids meals cost ${priceRange(getCategory("kids-meals").items)}. Each comes with two Chicken Fingerz or a grilled cheese, crinkle fries, a treat, and a kids drink.`,
  },
  {
    q: "Does Zaxby's have a rewards program?",
    a: "Yes. Zax Rewardz is free and gives you 10 points for every $1 you spend in store or online, which you can redeem for free food. Members also get a free treat on their birthday, and new members get 5 free Fingerz with their next $5 purchase.",
  },
  {
    q: "Does Zaxby's use peanut oil?",
    a: "No. Zaxby's nutrition guide says its menu items are fried in a blend of highly refined soybean oil, and it lists no peanut for any current menu item. The kitchen is shared with foods that may contain peanuts and tree nuts, so if you have a peanut allergy, ask your restaurant before ordering.",
  },
  {
    q: "Where was Zaxby's founded?",
    a: "Zaxby's was founded in 1990 in Statesboro, Georgia, by childhood friends Zach McLeroy and Tony Townley. It's now headquartered in Atlanta, Georgia, and has more than 1,000 restaurants in 22 states.",
  },
  {
    q: "Is Zaxby's the same as Saxbys?",
    a: "No. Saxbys is a separate coffee shop chain based in Philadelphia. Zaxby's is a chicken restaurant that started in Georgia, and the two companies aren't related.",
  },
];
