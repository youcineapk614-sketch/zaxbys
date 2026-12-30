import { site } from "@/data/site";
import { formatDate } from "@/lib/format";

// Required note near prices: every price comes from one store's online menu (zaxbys/menu.json).
// `tone="dark"` for navy backgrounds.
export default function StorePriceNote({ className = "", tone = "light" }) {
  const { address, id } = site.priceStore;
  const dark = tone === "dark";

  return (
    <aside
      className={`rounded-2xl border-l-4 border-brand-yellow px-4 py-3 text-xs leading-relaxed sm:text-sm ${
        dark ? "bg-white/10 text-white/80" : "bg-brand-yellow/15 text-ink/75"
      } ${className}`}
    >
      <p>
        <strong className={dark ? "text-white" : "text-brand-navy"}>Prices from one store:</strong> Zaxby&apos;s at{" "}
        {address} (#{id}), menu checked <time dateTime={site.lastUpdated}>{formatDate(site.lastUpdated)}</time>.
      </p>
      <p className="mt-1">
        Menu items and prices can vary by location. Some Zaxby&apos;s restaurants may not carry one or two of the
        items listed here, and some may offer one or two extra items. Please check the menu for your store on
        zaxbys.com or in the Zaxby&apos;s app before ordering.
      </p>
    </aside>
  );
}
