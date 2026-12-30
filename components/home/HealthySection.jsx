import Link from "next/link";
import SectionHeading from "@/components/ui/SectionHeading";
import { calorieRange, formatCalories, formatPrice, mealItems } from "@/data/menu";

const tips = [
  { title: "Go grilled", text: "Grilled chicken saves hundreds of calories over fried Fingerz™." },
  { title: "Dressing on the side", text: "One dressing cup adds up to 180 calories. Dip instead of pouring." },
  { title: "Skip the toast", text: "A slice of Texas toast adds about 150 calories to any plate." },
  { title: "Swap the drink", text: "Unsweet tea, diet soda, or water instead of lemonade or sweet tea." },
];

// Options by diet, in the style of the "vegetarian / gluten / low-cal / protein" guides readers look for.
const diets = [
  {
    title: "Low-carb & keto",
    text: "Order a Zalad with grilled chicken, no Texas toast, no wonton strips, and a creamy dressing like Ranch. Skip the fries, buns, and sweet drinks, which hold most of the carbs on a plate.",
  },
  {
    title: "Higher protein",
    text: "Grilled chicken Zalads and the Cobb Zalad (bacon and egg) give you the most protein for the calories. A Grilled Chicken Sandwich is the best protein pick among sandwiches.",
  },
  {
    title: "Gluten-conscious",
    text: "Zaxby's has no gluten-free menu, and breaded items share fryers. The closest option is a grilled chicken Zalad without toast or crunchy toppings. Ask your store about cross-contact.",
  },
  {
    title: "Vegetarian",
    text: "Choices are limited: crinkle fries, Texas toast, fried pickles, cheddar bites, cookies, and shakes, plus the Garden Zalad platter for groups. Fried sides share oil with chicken.",
  },
];

export default function HealthySection() {
  // Full meals (meal categories in data/categoryContent.js) with the lowest starting calories
  const healthiest = mealItems
    .filter((item) => calorieRange(item.calories) && item.calories.min >= 300)
    .sort((a, b) => a.calories.min - b.calories.min)
    .slice(0, 6);

  return (
    <section id="healthy-options" className="scroll-mt-20 py-16" aria-labelledby="healthy-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          id="healthy-heading"
          title="Is Zaxby's Healthy? Best Healthy Options"
          description="Zaxby's is a fried chicken restaurant, so most plates land above 1,000 calories. You can still eat lighter here: Zalads® and the Grilled Chicken Sandwich have the lowest starting calories of any full meal, and a few simple swaps cut even more."
        />

        <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
          <div className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-black/5">
            <h3 className="bg-emerald-700 px-5 py-3 font-display font-bold text-white">Lowest-calorie meals on the menu</h3>
            <ul className="divide-y divide-black/5">
              {healthiest.map((item, i) => (
                <li key={item.id} className="flex items-center gap-4 px-5 py-3.5">
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-emerald-50 font-bold text-emerald-700">
                    {i + 1}
                  </span>
                  <Link href={item.href} className="flex-1 font-medium text-brand-navy hover:text-brand-red">{item.name}</Link>
                  <span className="text-right text-sm">
                    <span className="block font-bold text-emerald-700">{formatCalories(item.calories)}</span>
                    <span className="text-ink/65">{formatPrice(item.price)}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="font-display text-lg font-bold">4 easy swaps</h3>
            {tips.map((tip) => (
              <div key={tip.title} className="rounded-2xl bg-cream px-5 py-4">
                <p className="font-display font-bold text-brand-navy">{tip.title}</p>
                <p className="mt-0.5 text-sm text-ink/75">{tip.text}</p>
              </div>
            ))}
          </div>
        </div>

        <h3 className="mb-4 mt-12 font-display text-2xl font-extrabold">Zaxby&apos;s Options by Diet</h3>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {diets.map((diet) => (
            <div key={diet.title} className="rounded-2xl border-t-4 border-emerald-700 bg-white p-5 shadow-sm ring-1 ring-black/5">
              <p className="font-display text-lg font-bold text-brand-navy">{diet.title}</p>
              <p className="mt-2 text-sm leading-relaxed text-ink/75">{diet.text}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap gap-3 text-sm font-semibold">
          <Link href="/nutrition-facts" className="rounded-full bg-brand-navy px-4 py-2 text-white hover:bg-brand-navy-light">Nutrition facts</Link>
          <Link href="/calorie-calculator" className="rounded-full bg-brand-red px-4 py-2 text-white hover:bg-brand-red-dark">Calorie calculator</Link>
        </div>
      </div>
    </section>
  );
}
