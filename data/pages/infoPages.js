// Info pages. Facts are general and hedged; verify details marked TODO before going live.
import { allItems, caloriesOf } from "@/data/menu";
import { allergens as allergenAdvice } from "@/data/brandInfo";
import { countListed, countWith, factRows } from "@/lib/menuFacts";
import { ALLERGEN_LABELS } from "@/lib/itemSeo";

// Allergen counts from Zaxby's nutrition guide (via the menu import), so the copy never goes stale.
const totalItems = allItems.length;
const listedItems = countListed();
const ownEntry = factRows.filter((row) => row.basis === "item").length;
const byParts = factRows.filter((row) => row.basis === "parts").length;
const notListed = totalItems - listedItems;
const withA = (key) => countWith(key);
const none = (keys) => keys.filter((key) => withA(key) === 0).map((key) => ALLERGEN_LABELS[key].toLowerCase());
const absent = none(["peanut", "tree_nut", "fish", "shellfish"]);

export const infoPages = [
  {
    slug: "allergen-menu",
    title: "Zaxby's Allergen Menu: Gluten, Dairy, Egg & Peanut Info",
    description: `Zaxby's allergen menu for all ${totalItems} items: milk, egg, wheat, soy, peanut, tree nut, fish, shellfish and sesame from Zaxby's guide. Filter by your allergy.`,
    intro: "Every item on the menu checked against the 9 major allergens, with a filter to hide what you can't eat.",
    blocks: [
      {
        type: "text",
        heading: "How This Allergen Menu Works",
        paragraphs: [
          `This page lists all ${totalItems} items on the Zaxby's menu and the allergens Zaxby's own nutrition guide gives for them. The guide has its own entry for ${ownEntry} items. For ${byParts} more, mostly meals and platters, it lists the parts you choose (the chicken, the sauce, the side), so an allergen found in any part shows as "Some". The other ${notListed} items, mostly drinks, shakes and a few sides, aren't in the guide at all and show "?".`,
          "Use the buttons to hide items that contain an allergen. Anything marked Some or ? is hidden too, because we can't confirm it's free of that allergen. Tap an item to see its nutrition facts and options.",
        ],
      },
      { type: "allergenMenu", heading: "Zaxby's Allergen Chart" },
      {
        type: "table",
        heading: "Allergens at a Glance",
        intro: `How many of the ${listedItems} items with allergen information list each allergen in at least one version or part.`,
        columns: ["Allergen", "Items that list it"],
        rows: Object.entries(ALLERGEN_LABELS).map(([key, label]) => [label, `${withA(key)} of ${listedItems}`]),
        note: "From Zaxby's nutrition guide as imported with the menu. Shared fryers and prep areas mean cross-contact is possible with any item.",
      },
      {
        type: "text",
        heading: "Is Zaxby's Gluten-Free?",
        paragraphs: [
          `Not really. Wheat shows up in ${withA("wheat")} of the ${listedItems} items with allergen information, including the breaded Chicken Fingerz, wings breading, Texas toast and buns. Zaxby's doesn't offer a gluten-free menu, and fried items share fryers, so even an item without wheat in the guide can pick up traces.`,
          "If you avoid gluten, use the Wheat button above to see which items have no wheat listed, then ask your restaurant how they're prepared before you order.",
        ],
      },
      {
        type: "text",
        heading: "Dairy-Free and Egg-Free Options",
        paragraphs: [
          `Milk is listed for ${withA("milk")} items and egg for ${withA("egg")}. Cheese, creamy dressings, Zax Sauce, Texas toast and shakes are the usual sources. Tap Milk or Egg above to narrow the menu down, and order sauces and dressings on the side so you can check them.`,
        ],
      },
      {
        type: "text",
        heading: "Does Zaxby's Use Peanut Oil?",
        paragraphs: [
          absent.length
            ? `No. Zaxby's nutrition guide says menu items are fried in a blend of highly refined soybean oil, and it lists no ${absent.join(", no ")} for any item on the current menu. Food is prepared on shared equipment with items that may contain peanuts and tree nuts, so if you have a peanut allergy, ask your store before ordering.`
            : "No. Zaxby's nutrition guide says menu items are fried in a blend of highly refined soybean oil. Food is prepared on shared equipment, so if you have a peanut allergy, ask your store before ordering.",
          "The FDA doesn't count highly refined soybean oil as a major food allergen, but if you have a soy allergy, talk to your doctor before eating fried food there.",
        ],
      },
      { type: "list", heading: "Ordering With a Food Allergy", ordered: true, items: allergenAdvice.tips },
      { type: "callout", tone: "warning", title: "Always check with your restaurant", text: allergenAdvice.warning },
      { type: "links", heading: "Related", items: [{ label: "Nutrition Facts", href: "/nutrition-facts" }, { label: "Calorie Calculator", href: "/calorie-calculator" }, { label: "Full Menu", href: "/" }] },
    ],
    faqs: [
      { q: "Does Zaxby's have an allergen menu?", a: `Zaxby's publishes allergens in its nutrition guide. This page puts them in one chart for all ${totalItems} menu items, with a filter by allergy.` },
      { q: "Is anything at Zaxby's gluten-free?", a: `Zaxby's doesn't have a gluten-free menu. Wheat is listed for ${withA("wheat")} items, and fried foods share fryers, so cross-contact is likely. Ask your restaurant before ordering.` },
      { q: "What can I eat at Zaxby's with a dairy allergy?", a: "Use the Milk filter on this page to see items with no milk listed, skip cheese, shakes, creamy dressings and Texas toast, and check with your restaurant about shared prep." },
      { q: "Does Zaxby's use peanut oil?", a: "No. The nutrition guide says items are fried in highly refined soybean oil and lists no peanut for any current menu item, but ask your store if you have a peanut allergy." },
      { q: "Does Zaxby's have shellfish or fish?", a: absent.includes("shellfish") ? "No current menu item lists fish or shellfish in Zaxby's nutrition guide. Limited-time seafood can return, so check new items." : "Check the chart above: a few items list fish or shellfish." },
    ],
  },
  {
    slug: "nutrition-facts",
    title: "Zaxby's Nutrition Facts, Calories & Nutrition Chart",
    description: `Zaxby's nutrition facts for every menu item: calories, fat, sodium, carbs, sugar and protein from Zaxby's nutrition guide, plus the lightest picks.`,
    intro: "Calories for every item, a full nutrition chart, and the lightest and heaviest picks on the menu.",
    blocks: [
      {
        type: "text",
        heading: "Zaxby's Nutrition Information at a Glance",
        paragraphs: [
          "Below you'll find calorie ranges for every Zaxby's item, grouped by category. Many items show a range because calories change with your sauce, flavor, and size choices.",
          `Further down, the nutrition chart gives fat, saturated fat, sodium, carbs, sugar and protein for the ${factRows.filter((row) => row.nutrition).length} items that have their own entry in Zaxby's nutrition guide. Each item page has the full breakdown, including every size and version.`,
        ],
      },
      { type: "nutrition", heading: "Zaxby's Calories by Category" },
      {
        type: "nutritionChart",
        heading: "Zaxby's Nutrition Chart",
        intro: "Values as listed in Zaxby's nutrition guide for each item (the default version). Your choices of sauce, side and drink change the totals.",
      },
      {
        type: "list",
        heading: "How to Eat Lighter at Zaxby's",
        items: [
          { title: "Choose grilled", text: "Grilled chicken sandwiches and Zalads cut hundreds of calories versus fried." },
          { title: "Watch the sides", text: "A large crinkle fry can top 800 calories; coleslaw or a side salad is lighter." },
          { title: "Limit sauces", text: "Each sauce cup adds roughly 100–200 calories. Share one or use half." },
          { title: "Skip sweet drinks", text: "A handcrafted lemonade can add up to 700 calories. Choose unsweet tea or water." },
        ],
      },
      { type: "links", heading: "Plan your meal", items: [{ label: "Calorie Calculator", href: "/calorie-calculator" }, { label: "Allergen Menu", href: "/allergen-menu" }, { label: "Salads Menu", href: "/salads-menu" }] },
    ],
    faqs: [
      { q: "How many calories are in a Zaxby's Chicken Finger Plate?", a: `About ${caloriesOf("chicken-finger-plate")}, depending on your drink and sauce.` },
      { q: "What is the lowest-calorie meal at Zaxby's?", a: "A House Zalad with grilled chicken or a Grilled Chicken Sandwich are among the lightest full meals." },
      { q: "Where can I find Zaxby's nutrition information?", a: "Every item page on this site shows the calories, fat, sodium, carbs, sugar, protein and allergens Zaxby's lists for it, and the chart above compares them side by side." },
      { q: "Is there a Zaxby's nutrition calculator?", a: "Yes. Our Calorie Calculator adds up the calories for any combination of Zaxby's items, so you can plan a meal before you order." },
    ],
  },
  {
    slug: "university",
    title: "Zaxby's University: Training Programs & Login Help",
    description: "What Zaxby's University is, who can log in, and what the training covers — from team member basics to franchise leadership.",
    intro: "How Zaxby's trains its team members, managers, and franchise owners, and what that training covers.",
    blocks: [
      {
        type: "text",
        heading: "What Is Zaxby's University?",
        paragraphs: [
          "Zaxby's University is the name for the brand's internal training and learning program. It's where new team members learn the recipes and service standards, where shift leaders and managers build their skills, and where new franchise owners are prepared before opening a restaurant.",
          "It isn't a school the public can enroll in. Access comes through a job at a Zaxby's restaurant or the corporate office, or through becoming a franchisee.",
        ],
      },
      // TODO: verify program details
      {
        type: "cards",
        heading: "What the Training Covers",
        items: [
          { title: "Food safety & quality", text: "Handling, cooking, and holding standards so a Chicken Finger Plate tastes the same in every store." },
          { title: "Guest service", text: "Speed, order accuracy, and hospitality at the counter and the drive-thru." },
          { title: "Leadership", text: "Scheduling, coaching, inventory, and running a shift for leaders and managers." },
          { title: "Franchise onboarding", text: "Business operations and restaurant opening support for new franchise owners." },
        ],
      },
      {
        type: "steps",
        heading: "How Training Usually Works for New Hires",
        items: [
          { title: "Orientation", text: "Brand basics, safety rules, and how the restaurant runs." },
          { title: "Station training", text: "Learning each station — register, drive-thru, kitchen — alongside an experienced trainer." },
          { title: "Online modules", text: "Short lessons on food safety and service that can be completed during shifts." },
          { title: "Growth path", text: "Strong team members can move into shift leader and manager training." },
        ],
      },
      {
        type: "cards",
        heading: "Who It's For",
        items: [
          { title: "New team members", text: "The basics of every station, food safety, and Zaxby's service standards." },
          { title: "Shift leaders", text: "Running a shift, handling the rush, and coaching newer team members." },
          { title: "Managers", text: "Scheduling, inventory, cost control, hiring, and restaurant results." },
          { title: "Franchise owners", text: "Preparing to open and run a restaurant the Zaxby's way." },
        ],
      },
      {
        type: "text",
        heading: "Why It Matters to Customers",
        paragraphs: [
          "Training is the reason a Chicken Finger Plate in Georgia should taste the same as one in Texas. Standard recipes, holding times, and service steps keep the food consistent across more than 1,000 mostly franchised restaurants, and they're a big part of how Zaxby's keeps quality steady while it expands into new states.",
        ],
      },
      { type: "links", heading: "Related", items: [{ label: "Careers", href: "/careers" }, { label: "Locations", href: "/locations" }] },
    ],
    faqs: [
      { q: "Can anyone take classes at Zaxby's University?", a: "No. It's an internal training program for Zaxby's employees and franchise owners, not a public school." },
      { q: "Is Zaxby's University training paid?", a: "Training for restaurant team members normally happens during paid shifts. Ask your local restaurant for details." },
      { q: "How do I get access to Zaxby's University?", a: "Get hired at a Zaxby's restaurant or the corporate office, or become a franchisee. Training access comes with the role." },
      { q: "How do I log in to Zaxby's University?", a: "The login is for Zaxby's employees and franchisees only. Your restaurant or manager sets up your account and tells you where to sign in; this site can't help with passwords or access." },
      { q: "Does Zaxby's train franchise owners?", a: "Yes. New franchisees go through training on operations and opening a restaurant before their first location opens." },
    ],
  },
];
