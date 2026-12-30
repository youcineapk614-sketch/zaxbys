// Official meals and the à-la-carte items they replace (used by the Price / Deal Calculator).
// Compositions follow each meal's description in the menu import; à-la-carte sizes are the defaults.
// Ids are item page_slugs from zaxbys/menu.json. If an id disappears from a new export, the
// calculator skips that combo (see PriceCalculator).

export const combos = [
  {
    comboId: "big-zax-snak-meal",
    components: {
      "extra-chicken-finger": 3,
      "crinkle-fries": 1,
      "basket-of-texas-toast": 1,
      "drink": 1,
    },
  },
  {
    comboId: "chicken-finger-plate",
    components: {
      "extra-chicken-finger": 4,
      "crinkle-fries": 1,
      "basket-of-texas-toast": 1,
      "coleslaw-cup": 1,
      "drink": 1,
    },
  },
  {
    comboId: "boneless-wings-meal",
    components: {
      "boneless-wings": 1,
      "crinkle-fries": 1,
      "basket-of-texas-toast": 1,
      "drink": 1,
    },
  },
  {
    comboId: "traditional-wings-meal",
    components: {
      "traditional-wings": 1,
      "crinkle-fries": 1,
      "basket-of-texas-toast": 1,
      "drink": 1,
    },
  },
  {
    comboId: "wings-things-meal",
    components: {
      "traditional-wings": 1,
      "extra-chicken-finger": 3,
      "crinkle-fries": 1,
      "basket-of-texas-toast": 1,
      "drink": 1,
    },
  },
];
