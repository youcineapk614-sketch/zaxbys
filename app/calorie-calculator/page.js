import ToolPageLayout from "@/components/tools/ToolPageLayout";
import CalorieCalculator from "@/components/tools/CalorieCalculator";
import { calorieCalculatorFaqs } from "@/data/faqs";
import { ogImage } from "@/lib/ogImage";

const title = "Zaxby's Calorie Calculator";
const description =
  "Build your Zaxby's meal item by item and see the total calories instantly, plus how it compares to a 2,000-calorie day.";

export const metadata = {
  title,
  description,
  alternates: { canonical: "/calorie-calculator" },
  openGraph: { title, description, url: "/calorie-calculator", images: [ogImage("calorie-calculator", title)] },
};

const steps = [
  { title: "Pick your items", text: "Search or browse by category, then tap + to add each item to your meal." },
  { title: "Adjust quantities", text: "Use + and − to change how many of each item you're having." },
  { title: "Read your total", text: "See your total calories and what share of a 2,000-calorie day it makes up." },
];

export default function CalorieCalculatorPage() {
  return (
    <ToolPageLayout
      title="Zaxby's Calorie Calculator"
      path="/calorie-calculator"
      intro="Pick everything on your tray and see the total calories in real time — before you order."
      steps={steps}
      faqs={calorieCalculatorFaqs}
      related={{ title: "Price / Deal Calculator", href: "/price-calculator" }}
    >
      <CalorieCalculator />
    </ToolPageLayout>
  );
}
