// Global site data: name, dates, navigation, footer, socials.
import menuMeta from "./menu-data/meta.json";
import { menuSections } from "@/menu.config.mjs";

// Last time the site's own pages (copy, layout) changed, as YYYY-MM-DD. Bump it with content edits.
const CONTENT_UPDATED = "2026-12-26";

// Menu links: the full menu, then every section's guide page (menu.config.mjs)
const menuLinks = [
  { label: "Full Menu", href: "/" },
  ...Object.entries(menuSections).map(([section, { label }]) => ({ label, href: `/${section}` })),
];

export const site = {
  name: "Zaxby's Menu",
  // Live domain. NEXT_PUBLIC_SITE_URL (hosting panel, no trailing slash) overrides it, e.g. for a staging copy.
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://zaxbymenu.com").replace(/\/+$/, ""),
  // Indexed by Google since 2026-12-01. Set NEXT_PUBLIC_NOINDEX=true (then rebuild) to hide every page
  // again (meta tag + X-Robots-Tag header), e.g. on a staging copy.
  noindex: process.env.NEXT_PUBLIC_NOINDEX === "true",
  description:
    "Every Zaxby's menu item with current prices, calories, and pictures — all in one place.",
  // When the menu was last read from zaxbys.com (scraped_at in zaxbys/menu.json), as YYYY-MM-DD.
  // Used wherever we say when prices were checked ("menu checked …").
  lastUpdated: menuMeta.scrapedAt.slice(0, 10),
  // Page dates (byline, "Last updated" badge, Article/WebPage schema, Open Graph, sitemap):
  // published = the day the site launched; modified = the later of the last content change
  // (bump contentUpdated when pages are edited) and the last menu check, so a menu import updates it.
  published: "2026-12-01",
  modified: [CONTENT_UPDATED, menuMeta.scrapedAt.slice(0, 10)].sort().at(-1),
  // The one store all prices come from (zaxbys/menu.json).
  priceStore: menuMeta.store,
  email: "support@zaxbymenu.com",
  // Google Analytics 4 measurement ID (public by design). Only the live domain sends data
  // (components/layout/Analytics.jsx). NEXT_PUBLIC_GA_ID overrides it; set it to "" to turn GA off.
  gaId: process.env.NEXT_PUBLIC_GA_ID ?? "G-F72L26X042",
  analyticsHost: "zaxbymenu.com",
  disclaimer:
    "This site is not affiliated with, endorsed by, or officially connected to Zaxby's. All trademarks belong to their respective owners. Prices may vary by location.",
};

// Navbar: items with `children` render as dropdowns.
export const navLinks = [
  { label: "Home", href: "/" },
  {
    label: "Menu",
    children: menuLinks,
  },
  {
    label: "Tools",
    children: [
      { label: "Calorie Calculator", href: "/calorie-calculator" },
      { label: "Price / Deal Calculator", href: "/price-calculator" },
    ],
  },
  {
    label: "Deals",
    children: [
      { label: "Coupons", href: "/coupons-promo-codes" },
      { label: "Rewards", href: "/rewards" },
      { label: "Gift Card", href: "/gift-card" },
    ],
  },
  {
    label: "Info",
    children: [
      { label: "Locations", href: "/locations" },
      { label: "Nutrition", href: "/nutrition-facts" },
      { label: "Allergen Menu", href: "/allergen-menu" },
    ],
  },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about-us" },
];

export const footerColumns = [
  {
    title: "Menu",
    links: menuLinks,
  },
  {
    title: "Tools & Deals",
    links: [
      { label: "Calorie Calculator", href: "/calorie-calculator" },
      { label: "Price / Deal Calculator", href: "/price-calculator" },
      { label: "Coupons", href: "/coupons-promo-codes" },
      { label: "Rewards", href: "/rewards" },
      { label: "Gift Card", href: "/gift-card" },
    ],
  },
  {
    title: "Info",
    links: [
      { label: "Locations", href: "/locations" },
      { label: "Nutrition", href: "/nutrition-facts" },
      { label: "Allergen Menu", href: "/allergen-menu" },
      { label: "Careers", href: "/careers" },
      { label: "University", href: "/university" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about-us" },
      { label: "Blog", href: "/blog" },
      { label: "Contact Us", href: "/contact-us" },
      { label: "Disclaimer", href: "/disclaimer" },
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms and Conditions", href: "/terms-and-conditions" },
    ],
  },
];

// Our own social profiles: footer links and the Organization schema's sameAs (app/layout.js).
// A "#" href hides that link.
export const socials = [
  { label: "Facebook", href: "https://www.facebook.com/profile.php?id=61597391963831" },
  { label: "Instagram", href: "https://www.instagram.com/zaxbymenu/" },
  { label: "X", href: "https://x.com/zaxbymenu" },
  { label: "Pinterest", href: "https://www.pinterest.com/zaxbymenuguide/" },
  { label: "YouTube", href: "https://www.youtube.com/@zaxbymenu" },
];
