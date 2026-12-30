import Link from "next/link";
import SectionHeading from "@/components/ui/SectionHeading";

const tools = [
  {
    title: "Calorie Calculator",
    text: "Pick your meal item by item and see total calories instantly, plus how it compares to a 2,000-calorie day.",
    href: "/calorie-calculator",
    icon: "🔥",
    accent: "bg-brand-red",
  },
  {
    title: "Price / Deal Calculator",
    text: "Combine multiple items into your own deal, see the total with tax, split the bill, and find out if a combo saves you money.",
    href: "/price-calculator",
    icon: "💲",
    accent: "bg-brand-yellow",
  },
];

export default function ToolsSection() {
  return (
    <section id="tools" className="scroll-mt-20 py-16" aria-labelledby="tools-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          id="tools-heading"
          title="Plan Your Zaxby's Order"
          description="Two quick calculators to plan your order before you reach the counter."
        />
        <div className="grid gap-6 md:grid-cols-2">
          {tools.map((tool) => (
            <Link
              key={tool.href}
              href={tool.href}
              className="group flex gap-5 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-black/5 transition hover:-translate-y-1 hover:shadow-xl sm:p-8"
            >
              <span className={`grid size-14 shrink-0 place-items-center rounded-2xl text-2xl ${tool.accent}`} aria-hidden="true">
                {tool.icon}
              </span>
              <span>
                <span className="block font-display text-xl font-bold text-brand-navy">{tool.title}</span>
                <span className="mt-2 block text-ink/70">{tool.text}</span>
                <span className="mt-4 inline-block font-semibold text-brand-red group-hover:underline">Open tool →</span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
