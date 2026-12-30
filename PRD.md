# PRD — Zaxby's Menu Info Website

**Version:** 1.0 (draft)
**Date:** 2026-10-17
**Reference site:** https://zaxbysmenuu.com/ (clone the structure with the changes listed here)

---

## 1. Overview

An unofficial informational website about the Zaxby's menu: prices, pictures, calories, deals, rewards, and brand info. The goal is to rank on Google for "Zaxby's menu" style queries and answer the user's question fast.

**Not affiliated with Zaxby's.** A disclaimer must appear on every page. Use our own, licensed, or AI-generated images. Never copy official Zaxby's photos.

### Goals
- Users find any menu item's price within 1–2 clicks or scrolls.
- Strong SEO and E-E-A-T: author pages, last-updated dates, schema markup, fast Core Web Vitals.
- Two useful tools (Calorie Calculator, Price / Deal Calculator) that bring in traffic and backlinks.

### Non-goals
- Online ordering, cart, or payments (no Order button).
- Site search (no search bar for v1).
- User accounts.

---

## 2. Tech Stack

Use the **latest stable version** of every dependency at setup time.

| Item | Choice | Version checked on 2026-10-17 |
|---|---|---|
| Runtime | Node.js | 26.12.0 (installed) |
| Framework | Next.js, **App Router** | 16.4.2 |
| UI | React | 19.3.1 |
| Styling | Tailwind CSS | 4.3.3 |
| Language | JavaScript only: `.js` / `.jsx` (no TypeScript) | — |
| Images | `next/image` (WebP/AVIF) | — |
| Fonts | `next/font` | — |

Rules:
- Build pages as Server Components by default. Use `"use client"` only for interactive parts (navbar dropdowns, category scroll, tools, FAQ accordion).
- Generate pages as static HTML (SSG). Content comes from local data files, not a database.
- Use `trailingSlash: false`: URLs have no trailing slash (`/chicken-fingers`); `/chicken-fingers/` redirects to it (decided 2026-11-28).

---

## 3. Design (Brand Style)

Use a Zaxby's-inspired look without copying the official logo.

| Token | Color (tentative, finalize at design time) | Use |
|---|---|---|
| `brand-red` | `#C8102E` | Buttons, highlights, price tags |
| `brand-navy` | `#0B2545` | Navbar, footer, headings |
| `brand-yellow` | `#FFC72C` | Badges, accents, offer tags |
| `cream` | `#FFF8EC` | Section backgrounds |
| `ink` | `#1A1A1A` | Body text |

- **Typography:** a bold display font for headings, a clean sans-serif for body text.
- **Shape:** rounded cards (`rounded-2xl`), soft shadows, generous spacing.
- **Mobile-first:** most traffic will be on mobile. No horizontal page scroll; category nav scrolls inside its own row.
- **Accessibility:** WCAG AA contrast, alt text on every image, keyboard-usable dropdowns.

---

## 4. Site Map / Pages

### 4.1 Core
| Page | Route |
|---|---|
| Home (full menu) | `/` |
| About Us | `/about-us` |
| Contact Us | `/contact-us` |

### 4.2 Menu pages
| Page | Route |
|---|---|
| Chicken Fingers | `/chicken-fingers` |
| Salads | `/salads-menu` |
| Drinks | `/drinks-menu` |
| Sauces | `/sauces` |
| Family Meals | `/family-meals` |
| Catering | `/catering-menu` |

### 4.3 Info pages
| Page | Route |
|---|---|
| Nutrition Facts | `/nutrition-facts` |
| Locations (includes the Near Me section, `/locations#near-me`) | `/locations` |
| Careers | `/careers` |
| University | `/university` |

Hours, Allergen Guide, and Payment Methods are sections on the home page (`/#hours`, `/#allergens`, `/#payment-methods`), not separate pages (2026-10-19).

### 4.4 Deals pages
| Page | Route |
|---|---|
| Coupons & Promo Codes | `/coupons-promo-codes` |
| Rewards (includes the Birthday Reward section, `/rewards#birthday-reward`) | `/rewards` |
| Gift Card | `/gift-card` |

### 4.5 Tools (new)
| Page | Route |
|---|---|
| Calorie Calculator | `/calorie-calculator` |
| Price / Deal Calculator | `/price-calculator` |

### 4.6 Legal
`/privacy-policy`, `/terms-and-conditions`, `/disclaimer`

---

## 5. Global Components

### 5.1 Navbar
- Logo on the left (our own wordmark, links to `/`).
- Links, with multi-link groups as dropdowns:
  - **Home**
  - **Menu ▾**: Full Menu, Chicken Fingers, Salads, Drinks, Sauces, Family Meals, Catering
  - **Tools ▾**: Calorie Calculator, Price / Deal Calculator
  - **Deals ▾**: Coupons, Rewards, Birthday Reward, Gift Card
  - **Info ▾**: Hours, Locations, Near Me, Nutrition, Allergen, Payment Methods
  - **About**
- **Removed:** search bar, Order button.
- Mobile: hamburger button opens a drawer with accordion groups.
- Desktop: dropdowns open on hover and on click/focus.

### 5.2 Footer
- Short site description and a one-line disclaimer.
- Link columns: Menu, Tools, Deals, Info, Legal.
- Social handles.
- Copyright line.

### 5.3 Shared pieces
`Breadcrumbs`, `LastUpdatedBadge`, `DisclaimerNote`, `AuthorByline`, `AuthorBox`, `MenuItemCard`, `Carousel`, `FAQAccordion`, `CTAButton`, `SectionHeading`.

---

## 6. Home Page Specification (in order)

### 6.1 Hero
- **Background:** a food-themed illustration (chicken fingers and wings pattern) with a dark navy overlay so the text stays readable.
- **Images:** for now, use placeholder SVGs that match the brand theme (section 3 colors). The user will provide the final images later, and they will replace the placeholders with the same file names and sizes. No photos copied from Zaxby's or the competitor.
- **Two columns** (stacked on mobile, text first):
  - **Left column:**
    1. `span` badge: "Last updated: {date}" (taken from the page's data file)
    2. **H1:** "Zaxby's Menu With Prices & Pictures (Updated {Month Year})"
    3. Tagline: one or two lines, e.g. "Every Zaxby's item with current prices, calories, and photos — all in one place."
    4. **"Explore Menu" button**: smooth-scrolls to the category quick nav (6.4)
  - **Right column:** a hero menu-item illustration (e.g. a Chicken Fingerz Plate), not the brand logo. Load it with `priority`.

### 6.2 Disclaimer note
A short box with one line, e.g. "We are not affiliated with Zaxby's. Prices may vary by location." It ends with a "Read full disclaimer" link.

### 6.3 Author byline (small)
- Small round photo, "Written & reviewed by **Daniel Brooks**", and the last-updated date.
- The name links to the author page.
- Goal: show trust without blocking the user's path to the menu.

### 6.4 Menu Category Quick Nav
- H2 heading, e.g. "Browse Zaxby's Menu Categories".
- Horizontal scroll row. Each category is a fully rounded (circle) image with the category name below it.
- Clicking a card smooth-scrolls to that category's section on the home page. Use anchor IDs plus `scroll-margin-top` to clear the navbar height.
- **Sticky:** the row sticks under the navbar once the user scrolls past it, and the active category is highlighted as the user scrolls (IntersectionObserver).

### 6.5 Menu Sections (one by one)
Every category in `zaxbys/menu.json`, in the file's order (decided 2026-11-29; the old hand-made
"Specials" category is gone). Today that is 15: Featured Items, Exclusive Offers & Limited Time Items,
Fingerz™ & Wings Meals, Sandwich Meals, Zalads®, Sides/Fingerz™/Wings & Extras, Treats, Kids Meals,
Sauces & Dressings, Drinks, Zax Packz, and under "Feed a Crowd": Platters, Zalad® Platters, Boxed
Lunches, Sides/Desserts/Sauces & Drinks. Items keep the file's order inside each category.

Each section contains:
- An H2 with the category name and a 1–2 line intro (our copy, in `data/categoryContent.js`).
- A carousel of compact item cards (image, name, price, calories), each linking to the item page. Desktop: one row, 4–5 cards, left/right arrows. Mobile: swipe, 2 cards plus a peek of the third, small progress bar. No autoplay. Every category uses this carousel, whatever its item count (2026-11-28).
- A link to the dedicated page, where one exists (e.g. "View full Drinks menu →").

### 6.6 Full Menu PDF
- H2 "Zaxby's Menu PDF", a preview thumbnail, and a **Download PDF** button.
- The PDF is our own design, stored in `/public/pdf`.

### 6.7 Healthy Options
- H2, e.g. "Is Zaxby's Healthy? Best Healthy Options".
- A short honest answer, then a list or table of the lowest-calorie and highest-protein items.
- Tips (grilled instead of fried, dressing on the side, etc.).
- Links to the Nutrition page, the Allergen page, and the Calorie Calculator.

### 6.8 Deals & Rewards
- **Seasonal / monthly offers:** cards with the offer name, a short detail, and a "valid till" date.
- **Rewards program:** short explanation of how the Zaxby's rewards app works, with a link to `/rewards`.
- **Birthday reward:** highlight card with a short detail and a "Full guide" link to `/birthday-reward`.
- **Gift card:** small card with a link to `/gift-card`.

### 6.9 Tools
Two cards. Each card has an icon, the tool name, a 1–2 line description, and an "Open tool" link:
- **Calorie Calculator**: "Pick your meal and see total calories."
- **Price / Deal Calculator**: "Combine items into your own deal and see the total price."

### 6.10 Brand Info
For v1, use the same blocks and text as the competitor. The text is saved in [docs/brand-info-reference.md](docs/brand-info-reference.md). **The text is temporary and will be rewritten before going live.** The UI/UX is our own:

| Block | Our UI |
|---|---|
| How to Order | Numbered 5-step stepper, then icon cards for ordering methods, then a tips callout |
| Hours in the USA | Big "10:30 AM – 9/10 PM" hours card, key-detail chips, holiday note callout, link to `/hours` |
| Zaxby's Review | Short summary, "Key takeaways" cards (Food, Favorites, Service, Price, Comparisons), "Commonly mentioned items" chips |
| Apple Pay | Yes/No answer badge, 4 small detail cards, link to `/payment-methods` |
| Customer Service | Contact card grid (phone, hours, HQ address, emails) with click-to-call / copy buttons. Emails are TBD (hidden on the source) |
| A Brief Look | Closing paragraph block with a soft background |

The competitor's 10 FAQs (also in the reference file) are the starter set for section 6.11.

### 6.11 FAQ
- 6–10 questions in an accordion.
- Add `FAQPage` schema.

### 6.12 Author Box (full)
- Two columns: the author image, and next to it an H2 (author name and role), a short bio, and a "Read more about Daniel" link to the author page.

### 6.13 Footer
See 5.2.

---

## 7. Tools Specification

Both tools are client components that read from the same menu data file (section 9).

### 7.1 Calorie Calculator (`/calorie-calculator`)
- The user picks items by category and sets a quantity for each.
- Live summary: total calories, plus fat, carbs, protein, and sodium if the data has them.
- Shows the selected items list with remove buttons.
- "Reset" button.
- Note under the result: "Values are approximate."

### 7.2 Price / Deal Calculator (`/price-calculator`)
- The user combines multiple items into a custom "deal".
- Item picker by category with quantity steppers.
- Live summary:
  - Subtotal.
  - Optional tax-rate field (default 0%, the user can enter their state's rate).
  - Grand total.
- **Deal comparison:** if an official combo or meal is cheaper than the chosen items bought separately, show "You could save $X with {combo name}."
- Optionally show total calories as well.
- Note: "Prices are approximate and vary by location."

Both tool pages also include an H1, a short intro, how-to-use steps, an FAQ, and the author byline.

---

## 8. Author (placeholder)

A fictional author for now, to be replaced with a real person later. Keep all author data in a single file (`data/author.js`) so replacing it takes one edit.

- **Name:** Daniel Brooks
- **Role:** Food writer & fast-food menu researcher
- **Bio:** Daniel has covered American fast-food chains for 6+ years, tracking menu prices, new items, and nutrition info across locations.
- **Photo:** placeholder avatar
- **No separate author page** (removed 2026-10-19). The author appears in the byline on every page and in the author box on the home page; the full profile and methodology live on the About page (`/about-us#author`). No redirects for removed pages — v1 hasn't launched.

---

## 9. Data Structure

There is no database or CMS. Menu data comes from the owner's scraper export (Menu Auto), decided 2026-11-29:

- **Input:** `zaxbys/` (menu.json + pictures + `MENU-HANDOFF-ZAXBYS.md`, the format guide). Read-only, git-ignored.
- **Update:** replace the folder with a new export, run `npm run menu:update`, then commit and push.
  It regenerates `data/menu-data/index.json` (categories + item summaries), `data/menu-data/meta.json`
  (scraped date, store), `data/menu-data/items/<page_slug>.json` (one per item page) and the pictures in
  `public/images/menu/`. Settings (folders, image base, item URL) are in `menu.config.mjs`.
  It also writes `data/menu-data/facts.json` (allergens + nutrition per item, for `/allergen-menu`, the
  nutrition chart and item FAQs).
- **Item pages (decided 2026-12-01):** `/<section>/<slug>`, under the guide page of the item's category,
  e.g. `/drinks-menu/handcrafted-lemonade`, `/sides/crinkle-fries`, `/catering-menu/chicken-fingerz-platter`.
  Sections and the categories in each are set in `menuSections` in `menu.config.mjs`; an item only in
  Featured / Limited Time goes to `/specials`. A new category in an export stops the import until it is
  added to a section. An item that leaves the export 404s after the next build.
- **Redirects (decided 2026-12-01):** only for URLs that were live and then changed. Item pages went live
  on 2026-12-01 with the site still noindex, so the earlier `/menu/<slug>`, numbered and catering-copy
  URLs (never live) have no redirects. From now on the import records changes and `next.config.mjs`
  301s them (see the two exceptions below).
- **Fixed URLs (decided 2026-11-30):** an item's URL slug and section are set the first time it is imported
  and never change, even if Zaxby's renames the item, its page_slug, or moves it to another category.
  `data/menu-slugs.json` (committed, never wiped) maps each item `key` to its slug and section; the import
  reports renames and moves. A removed item keeps its entry, so it gets the same URL if it returns.
  Two exceptions (decided 2026-12-01), both 301-redirected: a slug that only carried the item key to
  tell same-name items apart (e.g. `gallon-of-tea-576116`) takes the export's clean page_slug once it
  has one (`previous` in menu-slugs.json), and an item that had its own page and is later merged into
  another (`mergedInto` + `redirect`) redirects to that item.
- **Catering copies (decided 2026-12-01):** Zaxby's sells some items again as separate catering
  products. A copy that is only in catering categories, with the same name and price as one regular
  item, gets no page of its own: catering listings link to the regular item, and if anything about the copy differs (options, calories or description; e.g. Tater Chips Zax
  Packz with Fries at +$0.50 seasoning on the catering menu), the item page shows "<Category> menu /
  Catering menu" tabs; the catering tab notes its own calories and description when they differ. The
  export's identical copies (`merged_keys` + `merged_items`) are handled the same way.
- **Suspicious guide data:** `data/allergenReview.js` lists items whose nutrition-guide entry doesn't fit
  the item (e.g. Fried Cheesecake Bites with 0 g fat and no milk); their nutrition and allergens show as
  "not confirmed" instead of "No".
- **Item SEO:** title, description, intro and FAQs are generated from the item's data (`lib/itemSeo.js`);
  other search names per item live in `data/itemKeywords.js`.
- **Rules (from the guide):** never invent data (missing reads "Not listed", never `$0.00`); keep the
  brand's names and order; the last-updated date is `scraped_at`; prices are from one store, with the
  store note near prices; nutrition comes from Zaxby's guide and says so; `menu.json` never ships to the browser.

```
data/menu.js            -> categories, allItems, getItem(page_slug), formatPrice/formatCalories (from the import)
data/categoryContent.js -> our intro, short name, icon and page link per category slug
data/site.js            -> site name, lastUpdated (= scraped_at), price store, nav, footer, socials
data/author.js          -> author profile
data/deals.js           -> offers, rewards, birthday, gift card
data/faqs.js            -> FAQs per page
data/combos.js          -> meals vs. à-la-carte parts for the Price / Deal Calculator
```

---

## 10. SEO Requirements

- Every page uses the Next.js Metadata API: title, description, canonical URL, Open Graph, and Twitter card.
- `app/sitemap.js` and `app/robots.js`.
- JSON-LD schema:
  - `WebSite` and `Organization` (our site, not Zaxby's)
  - `BreadcrumbList`
  - `Article` with `dateModified`
  - `FAQPage`
  - `Person` (author)
- Exactly one H1 per page and a clean H2/H3 hierarchy.
- Last-updated date shown on the page and used in the schema.
- Internal links between the home sections and their dedicated pages.
- Performance target: Lighthouse 90+ on mobile; LCP image preloaded; lazy-load everything below the fold.

---

## 11. Folder Structure (proposed)

```
app/
  layout.js            # Navbar, Footer, fonts, global metadata
  page.js              # Home
  globals.css          # Tailwind v4 (@import "tailwindcss"; @theme tokens)
  sitemap.js
  robots.js
  [slug]/page.js       # All content pages (menu, info, deals, about, legal) from data/pages/*
  menu/[slug]/page.js  # One page per menu item (page_slug), from data/menu-data/items
  calorie-calculator/page.js
  price-calculator/page.js
  author/[slug]/page.js
  menu-print/page.js   # Print layout used to generate the menu PDF (noindex)
components/
  layout/   (Navbar, Footer, MobileMenu)
  home/     (Hero, CategoryNav, MenuSection, PdfSection, HealthySection, DealsSection, ToolsSection, BrandInfo)
  ui/       (MenuItemCard, Carousel, FAQAccordion, AuthorBox, AuthorByline, DisclaimerNote, Breadcrumbs, LastUpdatedBadge)
  tools/    (CalorieCalculator, PriceCalculator)
data/
public/images, public/pdf
```

---

## 12. Build Phases

1. **Setup:** Next.js (latest) + Tailwind v4, brand tokens, fonts, layout, Navbar, Footer.
2. **Data:** import the menu export with `npm run menu:update` (section 9).
3. **Home page:** every section from section 6.
4. **Tools:** Calorie Calculator and Price / Deal Calculator.
5. **Inner pages:** menu, info, deals, birthday reward, author, and legal pages.
6. **SEO:** metadata, schema, sitemap, robots, image optimization.
7. **QA:** mobile testing, Lighthouse, link check, deploy (Vercel).

---

## 13. Open Items

| # | Item | Status |
|---|---|---|
| 1 | Brand info section | **Decided:** competitor blocks and text for now (6.10); rewrite text before going live |
| 2 | Hero and other images | **Decided:** brand-themed placeholder SVGs for now; user provides final images later |
| 3 | Real author details | Replace the placeholder later |
| 4 | Make the category quick nav sticky? | **Decided:** yes, sticky with active-category highlight |
| 5 | Final brand color hex values | Confirm at design phase |
| 6 | Content for inner pages (other than home) | To be planned page by page |
| 7 | Customer service emails and social handles | TBD (hidden on the competitor's page) |
| 8 | Rewrite all copied competitor text in our own words | **Done (2026-10-19):** brand info, FAQs, hours intro rewritten; `docs/brand-info-reference.md` kept only as reference |
