import ToolPageLayout from "@/components/tools/ToolPageLayout";
import PriceCalculator from "@/components/tools/PriceCalculator";
import { priceCalculatorFaqs } from "@/data/faqs";
import { ogImage } from "@/lib/ogImage";

const title = "Zaxby's Price & Deal Calculator";
const description =
  "Combine Zaxby's menu items into your own deal, see the total with tax, split it between friends, and find out if an official meal is cheaper.";

export const metadata = {
  title,
  description,
  alternates: { canonical: "/price-calculator" },
  openGraph: { title, description, url: "/price-calculator", images: [ogImage("price-calculator", title)] },
};

const steps = [
  { title: "Build your deal", text: "Add any mix of items — meals, sides, drinks, or catering — with the + button." },
  { title: "Add tax & split", text: "Enter your local sales tax and choose how many people are sharing the bill." },
  { title: "Check for savings", text: "If an official meal costs less than your items bought separately, we'll show you and let you swap." },
];

export default function PriceCalculatorPage() {
  return (
    <ToolPageLayout
      title="Zaxby's Price & Deal Calculator"
      path="/price-calculator"
      intro="Mix and match any items into your own deal and see exactly what it will cost — tax and bill-splitting included."
      steps={steps}
      faqs={priceCalculatorFaqs}
      related={{ title: "Calorie Calculator", href: "/calorie-calculator" }}
    >
      <PriceCalculator />
    </ToolPageLayout>
  );
}
