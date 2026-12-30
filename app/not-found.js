import Link from "next/link";

export const metadata = {
  title: "Page Not Found",
  robots: { index: false },
};

const links = [
  { label: "Full Menu", href: "/" },
  { label: "Calorie Calculator", href: "/calorie-calculator" },
  { label: "Price Calculator", href: "/price-calculator" },
  { label: "Locations", href: "/locations" },
];

export default function NotFound() {
  return (
    <section className="mx-auto max-w-2xl px-4 py-24 text-center sm:px-6">
      <p className="font-display text-7xl font-extrabold text-brand-red">404</p>
      <h1 className="mt-4 text-3xl font-extrabold sm:text-4xl">This page isn&apos;t on the menu</h1>
      <p className="mt-4 text-ink/70">The page you&apos;re looking for doesn&apos;t exist or has moved. Try one of these instead:</p>
      <ul className="mt-8 flex flex-wrap justify-center gap-3">
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className="inline-block rounded-full bg-brand-navy px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-red">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
