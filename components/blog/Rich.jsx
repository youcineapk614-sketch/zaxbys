import Link from "next/link";

// Renders blog text with two inline marks: **bold** and [label](href).
// Internal paths use <Link>; tel:, mailto: and https:// links use <a> (external ones open in a new tab).
const TOKEN = /(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g;

const linkClass =
  "font-semibold text-brand-red underline decoration-brand-red/30 decoration-2 underline-offset-[3px] transition-colors hover:decoration-brand-red";

export default function Rich({ text }) {
  return String(text)
    .split(TOKEN)
    .filter(Boolean)
    .map((part, i) => {
      if (part.startsWith("**")) {
        return (
          <strong key={i} className="font-semibold text-brand-navy">
            {part.slice(2, -2)}
          </strong>
        );
      }
      const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      if (!link) return part;
      const [, label, href] = link;
      if (href.startsWith("/")) {
        return (
          <Link key={i} href={href} className={linkClass}>
            {label}
          </Link>
        );
      }
      const external = href.startsWith("http");
      return (
        <a key={i} href={href} className={linkClass} {...(external && { target: "_blank", rel: "noopener noreferrer" })}>
          {label}
        </a>
      );
    });
}
