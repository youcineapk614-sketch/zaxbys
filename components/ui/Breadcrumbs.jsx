import Link from "next/link";
import JsonLd from "./JsonLd";
import { site } from "@/data/site";

// items: [{ label, href }] — the last item is the current page.
export default function Breadcrumbs({ items }) {
  const trail = [{ label: "Home", href: "/" }, ...items];
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((crumb, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: crumb.label,
      item: `${site.url}${crumb.href}`,
    })),
  };

  return (
    <nav aria-label="Breadcrumb" className="text-sm">
      <ol className="flex flex-wrap items-center gap-1.5 text-white/60">
        {trail.map((crumb, i) => (
          <li key={crumb.href} className="flex items-center gap-1.5">
            {i > 0 && <span aria-hidden="true">/</span>}
            {i === trail.length - 1 ? (
              <span aria-current="page" className="text-white">{crumb.label}</span>
            ) : (
              <Link href={crumb.href} className="hover:text-brand-yellow">{crumb.label}</Link>
            )}
          </li>
        ))}
      </ol>
      <JsonLd data={schema} />
    </nav>
  );
}
