// Items whose entry in Zaxby's nutrition guide looks inconsistent with the item itself (for example
// a cheesecake listed with 0 g fat and no milk, egg or wheat). Their guide nutrition and allergens
// are not shown anywhere on the site (never as "No"); pages show "?" and ask readers to check with
// the restaurant. The item's own price and calories still show. Remove a slug once a newer import
// has data that makes sense.

export const allergenReview = {
  "fried-cheesecake-bites-with-strawberry-sauce":
    "Zaxby's nutrition guide lists this cheesecake dessert with 0 g fat and no milk, egg or wheat, which looks like it only covers the strawberry sauce.",
};
