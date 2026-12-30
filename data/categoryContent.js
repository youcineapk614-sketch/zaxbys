// Site copy for the menu categories, keyed by the category `slug` in zaxbys/menu.json.
// Menu data (names, order, items, prices) comes from the import; only our own words live here.
// A category the import adds later still renders without an entry here: it just has no intro,
// uses its full name in the category bar, and gets the default icon.
//
//   shortName  label in the sticky category bar and calculators
//   icon       small round icon (public/images/categories)
//   intro      paragraph under the heading; the first sentence is shown bold
//   (the guide page each category links to is its section in menu.config.mjs)
//   meal       full meals (used for "cheapest meal" and "lightest meals" lists)
//   promo      a showcase of items that also sit in regular categories; an item page uses its
//              regular category for the breadcrumb and "More from" list when it has one

export const defaultCategoryIcon = "/images/categories/specials.svg";

export const categoryContent = {
  "featured-items": {
    promo: true,
    shortName: "Featured",
    icon: "/images/categories/specials.svg",
    intro:
      "These are the items Zaxby's puts first on its own menu right now. Many of them also appear in the categories below, so this is the quickest way to see what's new and what the brand is pushing this season.",
  },
  "exclusive-offers-limited-time-items": {
    promo: true,
    shortName: "Limited Time",
    icon: "/images/categories/limited.svg",
    intro:
      "Exclusive offers and limited-time flavors come and go faster than the rest of the menu. If something here catches your eye, check your local store soon, because these items can leave without much notice.",
  },
  "fingerz-wings-meals": {
    shortName: "Fingerz & Wings",
    icon: "/images/categories/fingerz.svg",
    meal: true,
    intro:
      "These are Zaxby's core chicken finger and wing meals, and the reason most people walk in. Each one comes with crinkle fries, Texas toast, and a small drink, and the Chicken Finger Plate adds coleslaw. Go with the Big Zax Snak for a lighter meal, a boneless or traditional wings meal if you want your wings sauced, or Wings & Things to get both.",
  },
  "sandwich-meals": {
    shortName: "Sandwiches",
    icon: "/images/categories/sandwich.svg",
    meal: true,
    intro:
      "Zaxby's chicken sandwich meals come with crinkle fries and a small drink. Pick the Signature Sandwich (also sold Spicy) on a toasted potato bun, the Kickin' Chicken on Texas toast for more heat, or the Grilled Chicken Sandwich if you want something lighter. Nibblerz® are small chicken finger sliders.",
  },
  zalads: {
    shortName: "Zalads",
    icon: "/images/categories/zalad.svg",
    meal: true,
    intro:
      "Zalads® are Zaxby's salads: mixed greens with carrots and red cabbage, topped with fried or grilled chicken. The House Zalad is the simplest, the Cobb adds bacon and egg, the Blue Zalad brings blue cheese, and the Asian Zensation comes with wonton strips and a veggie egg roll.",
  },
  "sides-fingerz-wings-extras": {
    shortName: "Sides & Extras",
    icon: "/images/categories/fries.svg",
    intro:
      "These are the Zaxby's sides and à la carte extras: crinkle fries, Texas toast, coleslaw, fried pickles, and cheddar bites, plus Chicken Fingerz™ and wings by the piece if you'd rather build your own order. Nibblerz®, loaded fries, quesadillas, and veggie egg rolls are here too.",
  },
  treats: {
    shortName: "Treats",
    icon: "/images/categories/treats.svg",
    intro:
      "Zaxby's desserts are mostly hand-spun milkshakes, plus chocolate chip cookies and Fried Cheesecake Bites with strawberry sauce. The shake flavors are listed below with prices and calories; each comes in one size (small), topped with whipped cream and a cherry.",
  },
  "kids-meals": {
    shortName: "Kids Meals",
    icon: "/images/categories/kids.svg",
    meal: true,
    intro:
      "The Zaxby's kids meal menu keeps it simple: kid-size Chicken Fingerz™ or a grilled cheese on Texas toast, each served with crinkle fries, a treat, and a kids drink.",
  },
  "sauces-dressings": {
    shortName: "Sauces",
    icon: "/images/categories/sauce.svg",
    intro:
      "Every finger meal already comes with a sauce, but you can add an extra sauce, dressing, or dry rub, or take home an 8 oz cup or a 16 oz bottle of Zax Sauce®. Our sauce guide ranks the wing flavors by heat.",
  },
  drinks: {
    shortName: "Drinks",
    icon: "/images/categories/drink.svg",
    intro:
      "Zaxby's pours Coca-Cola soft drinks and its own Signature Tea, along with handcrafted lemonades, peach sweet tea, and frozen lemonades. Meals include a small drink, and a gallon of tea or lemonade is the easiest way to cover a group.",
  },
  "zax-packz": {
    shortName: "Zax Packz",
    icon: "/images/categories/box.svg",
    intro:
      "Zax Packz are Zaxby's family meals: 20 Chicken Fingerz™ or 30 boneless wings with Texas toast and four dipping sauces, plus either two large crinkle fries or tater chips. Two versions also come with a gallon of sweet or unsweet tea; with the others, drinks are sold separately.",
  },
  platters: {
    shortName: "Platters",
    icon: "/images/categories/platter.svg",
    intro:
      "Zaxby's catering platters are the go-to for parties and office lunches: trays of Chicken Fingerz™, sauced Fingerz, wings, or Nibblerz®, plus Zampler platters that mix fingers and wings. Most platters say they serve 12 to 14 people.",
  },
  "catering-bundles": {
    shortName: "Bundles",
    icon: "/images/categories/bundle.svg",
    intro:
      "Catering bundles put a full order together at one price: Zax Packz that come with a gallon of tea, boxed lunches that include a bottle of water, and the Sauce The Hallz Bundle with a Fingerz platter, a Zalad platter, sweet tea, and cookies.",
  },
  "zalad-platters": {
    shortName: "Zalad Platters",
    icon: "/images/categories/zalad-platter.svg",
    intro:
      "Zalad® platters are the same salads in party size: House, Cobb, Asian Zensation, or a meatless Garden Zalad. Each comes with a Texas toast or veggie egg roll platter, which makes them the lighter choice on the catering menu.",
  },
  "boxed-lunches": {
    shortName: "Boxed Lunches",
    icon: "/images/categories/lunch.svg",
    intro:
      "Zaxby's boxed lunches are individually packed meals for meetings and events: Fingerz, boneless wings, a sandwich, Nibblerz®, or a Zalad in its own box. Chips, coleslaw, and a chocolate chip cookie can be added for an extra charge, and the 3 Fingers and Signature Sandwich lunches also come in a version with a bottle of water.",
  },
  "sides-desserts-sauces-drinks": {
    shortName: "Catering Sides",
    icon: "/images/categories/catering-sides.svg",
    intro:
      "Round out a catering order with party-size sides and drinks: Texas toast and tater chips platters, coleslaw, a veggie egg roll platter, a cookie platter, and gallons of tea or lemonade. Extra 8 oz sauce cups keep the dipping going.",
  },
};
