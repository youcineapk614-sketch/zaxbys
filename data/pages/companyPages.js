// About, contact, and legal pages. Legal text reflects how this site actually works today
// (static site, no accounts, Google Analytics 4 since 2026-12-01, no ad cookies). Update Privacy + Terms if that changes.
import { author } from "@/data/author";
import { site } from "@/data/site";
import { customerService } from "@/data/brandInfo";
import { formatDate } from "@/lib/format";

const updated = formatDate(site.modified);
const zaxbysPhone = customerService.contacts.find((c) => c.type === "phone").value;
const zaxbysHq = customerService.contacts.find((c) => c.label === "Headquarters").value;

export const companyPages = [
  {
    slug: "about-us",
    title: "About Zaxby's Menu",
    description: `About ${site.name}: who runs this independent guide, how we research Zaxby's prices, how often we update, and how we keep the menu accurate.`,
    intro: "An independent guide to the Zaxby's menu — prices, calories, and deals in one place, checked by hand.",
    blocks: [
      {
        type: "text",
        heading: "Who We Are",
        paragraphs: [
          `${site.name} is an independent website that tracks the Zaxby's menu. We publish current prices, calories, and pictures for every item so you can plan your order before you get to the counter, and we explain the parts of Zaxby's that confuse people: rewards, catering sizes, allergens, and which combos are actually a deal.`,
          `Our research is led by ${author.name}, a food writer who has covered American fast-food chains for more than six years. Every price change and new item on this site is reviewed by a person before it goes live.`,
        ],
      },
      { type: "authorProfile", id: "author", heading: "Meet the Author" },
      {
        type: "text",
        heading: "Why This Site Exists",
        paragraphs: [
          "Zaxby's prices vary from one restaurant to the next, and the official app only shows prices for one store at a time. That makes simple questions — how much is a Chicken Finger Plate? is the family meal cheaper than three plates? — harder to answer than they should be. We built this site to answer them in one place, in plain language.",
        ],
      },
      {
        type: "cards",
        heading: "What You'll Find Here",
        items: [
          { title: "The full menu", text: "Every Zaxby's item with prices, calories, and pictures, grouped the way the restaurant groups them.", href: "/" },
          { title: "Free tools", text: "A calorie calculator and a price calculator that builds your own deal and checks for cheaper combos.", href: "/price-calculator" },
          { title: "Deals & rewards", text: "How the rewards program, birthday reward, and app offers actually work.", href: "/rewards" },
          { title: "Locations", text: "Where Zaxby's is, state by state, and how to find the closest restaurant.", href: "/locations" },
        ],
      },
      {
        type: "steps",
        heading: "How We Research Prices",
        items: [
          { title: "Collect", text: "We gather prices from public menus, the Zaxby's app, delivery apps, and in-store receipts readers send us." },
          { title: "Compare", text: "Prices are compared across locations; we publish a typical in-store price, not the highest delivery-app price." },
          { title: "Verify", text: "Big jumps or odd numbers are double-checked before they go on the site, and flagged if we can't confirm them." },
          { title: "Update", text: "The full menu is re-checked every month, and single items are fixed as soon as a correction comes in." },
        ],
      },
      {
        type: "list",
        heading: "Our Editorial Standards",
        items: [
          { title: "Plain answers first", text: "Every page starts with the answer most people are looking for, then the details." },
          { title: "Honest about limits", text: "When something varies by location or we can't confirm it, we say so instead of guessing." },
          { title: "No paid placements", text: "No restaurant or brand pays to change what we write about it." },
          { title: "Dated updates", text: "Each page shows when it was last updated, so you know how fresh the numbers are." },
          { title: "Corrections welcome", text: "Readers report price changes all the time, and we update the menu when they do." },
        ],
      },
      {
        type: "text",
        heading: "Independence & How the Site Is Funded",
        paragraphs: [
          "We're not owned by, paid by, or partnered with Zaxby's. The site is currently self-funded. If we add advertising in the future, ads will be clearly separated from the content and will never decide what we write or which items we recommend.",
        ],
      },
      { type: "callout", text: site.disclaimer },
      { type: "links", heading: "More", items: [{ label: "Contact Us", href: "/contact-us" }, { label: "Disclaimer", href: "/disclaimer" }] },
    ],
    faqs: [
      { q: "Is this the official Zaxby's website?", a: "No. We're an independent guide and aren't affiliated with Zaxby's. For orders, refunds, or rewards, use the official Zaxby's app or website." },
      { q: "How accurate are the prices?", a: "They're typical in-store prices checked every month. Your restaurant may charge a little more or less, and delivery apps usually charge more." },
      { q: "How often is the menu updated?", a: "We re-check the full menu monthly and fix individual items as soon as a reader reports a change." },
    ],
  },
  {
    slug: "contact-us",
    title: "Contact Us",
    description: `Contact ${site.name} to report a price change, a missing menu item, or a mistake, or to send feedback, privacy requests, and partnership inquiries.`,
    intro: "Spotted a price change or a mistake? Tell us — reader reports keep this menu accurate.",
    showAuthor: false,
    blocks: [
      { type: "contactForm", heading: "Send Us a Message" },
      {
        type: "cards",
        heading: "What You Can Contact Us About",
        items: [
          { title: "Price corrections", text: "Tell us the item, the price you paid, the date, and your city or ZIP. A receipt photo helps most." },
          { title: "Menu changes", text: "New items, discontinued items, or a limited-time special we haven't listed yet." },
          { title: "Mistakes on the site", text: "Wrong calories, broken links, or anything that looks off." },
          { title: "Privacy requests", text: "Ask what we hold about you or ask us to delete your messages. See our Privacy Policy." },
        ],
      },
      {
        type: "list",
        heading: "What Happens Next",
        items: [
          { title: "We read every message", text: `Messages go to ${site.email} and are read by a person.` },
          { title: "Reply time", text: "We usually reply within 2 business days. Price corrections are often live sooner." },
          { title: "Credit", text: "We don't publish your name or email when we use your correction." },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        title: "We're not Zaxby's customer service",
        text: "We can't help with orders, refunds, missing items from an order, gift card balances, or rewards accounts. For those, contact Zaxby's directly.",
      },
      {
        type: "table",
        heading: "Contacting Zaxby's Directly",
        columns: ["For", "Contact"],
        rows: [
          ["Orders, refunds, complaints", `Zaxby's guest support: ${zaxbysPhone}`],
          ["Support hours", "9 AM – 10:30 PM Eastern, 7 days a week"],
          ["Delivery orders from Zaxbys.com or the app", "Zaxby's delivery help line: 1-833-309-1149"],
          ["Email", "guestsupport@zaxbys.com (replies usually within 1–2 days)"],
          ["Rewards & app issues", "Help section of the Zaxby's app"],
          ["Corporate headquarters", zaxbysHq],
        ],
        note: "These are Zaxby's own contact details, listed for convenience.",
      },
    ],
    faqs: [
      { q: "How do I report a wrong price?", a: "Use the form above or email us with the item, the price you paid, the date, and your city or ZIP." },
      { q: "Can you help with my Zaxby's order?", a: `No, we're an independent site. Contact Zaxby's guest support at ${zaxbysPhone} or through the Zaxby's app.` },
      { q: "Do you accept guest posts or sponsored content?", a: "We don't publish sponsored reviews. For other partnership ideas, choose \"Partnership or advertising\" in the form." },
    ],
  },
  {
    slug: "disclaimer",
    title: "Disclaimer",
    description: `${site.name} disclaimer: an independent site not affiliated with Zaxby's. Prices, calories and allergen info are estimates; confirm with your restaurant.`,
    showAuthor: false,
    schema: false,
    blocks: [
      {
        type: "text",
        paragraphs: [
          `Last updated: ${updated}`,
          `This disclaimer explains the limits of the information on ${site.name} (the "site"). By using the site, you accept it.`,
        ],
      },
      {
        type: "text",
        heading: "Not Affiliated With Zaxby's",
        paragraphs: [
          `${site.name} is an independent informational website. We are not affiliated with, endorsed by, sponsored by, or officially connected to Zaxby's Franchising LLC or any of its subsidiaries, franchisees, or affiliates. "Zaxby's", "Zax Sauce", "Zalads", "Chicken Fingerz", "Nibblerz", "Zax Packz", and related names and logos are trademarks of their respective owners. We use them only to identify the products we write about.`,
        ],
      },
      {
        type: "text",
        heading: "Prices",
        paragraphs: [
          "Prices on this site are typical in-store prices collected from public sources and reader reports. Zaxby's restaurants are mostly franchised and set their own prices, so the price at your restaurant may be higher or lower. Delivery apps usually charge more than in-store prices. Prices also change over time, and a price may be out of date between our monthly checks. Always confirm the price in the Zaxby's app or at your restaurant.",
        ],
      },
      {
        type: "text",
        heading: "Nutrition, Calories & Allergens",
        paragraphs: [
          "Calorie figures are taken from publicly available nutrition information and shown as ranges where they depend on size, sauce, or flavor. They're for general guidance only.",
          "Our allergen information is general and is not a substitute for Zaxby's official allergen guide. Recipes and suppliers change, and shared fryers and prep areas mean cross-contact is possible with any item. If you have a food allergy or a medical condition, confirm with your restaurant before ordering.",
        ],
      },
      {
        type: "text",
        heading: "Not Professional Advice",
        paragraphs: [
          "Nothing on this site is medical, dietary, legal, or financial advice. Healthy-eating tips are general suggestions. Speak to a qualified professional about your own needs.",
        ],
      },
      {
        type: "text",
        heading: "Tools & Calculators",
        paragraphs: [
          "The Calorie Calculator and Price / Deal Calculator give estimates for planning only. Combo contents, tax rates, and prices at your restaurant may differ, so your actual total can be different.",
        ],
      },
      {
        type: "text",
        heading: "Images",
        paragraphs: ["Images and illustrations on this site are for reference and may not show the exact appearance, size, or contents of a menu item."],
      },
      {
        type: "text",
        heading: "Deals, Locations & Hours",
        paragraphs: [
          "Offers, rewards details, restaurant counts, locations, and hours are based on public information and can change without notice. Announced restaurant openings may be delayed or cancelled. Check the official Zaxby's app or website before relying on a deal or visiting a location.",
        ],
      },
      {
        type: "text",
        heading: "External Links",
        paragraphs: [
          "We link to other websites, such as Google Maps and Zaxby's own pages, for your convenience. We don't control those sites and aren't responsible for their content, availability, or privacy practices.",
        ],
      },
      {
        type: "text",
        heading: "Errors & Corrections",
        paragraphs: [
          `We work hard to keep the site accurate, but mistakes happen. If you spot one, tell us at ${site.email} or through our contact page and we'll fix it.`,
        ],
      },
      { type: "links", heading: "Related", items: [{ label: "Privacy Policy", href: "/privacy-policy" }, { label: "Terms and Conditions", href: "/terms-and-conditions" }, { label: "Contact Us", href: "/contact-us" }] },
    ],
  },
  {
    slug: "privacy-policy",
    title: "Privacy Policy",
    description: `How ${site.name} handles your information: what we collect, server logs, cookies, contact emails, your privacy rights, and how to reach us.`,
    showAuthor: false,
    schema: false,
    blocks: [
      {
        type: "text",
        paragraphs: [
          `Last updated: ${updated}`,
          `This Privacy Policy explains what information ${site.name} ("we", "us") collects when you visit this website, how we use it, and the choices you have. The short version: we don't ask you to create an account, we don't sell personal information, and we collect very little.`,
        ],
      },
      {
        type: "table",
        heading: "What We Collect",
        columns: ["Information", "How we get it", "Why"],
        rows: [
          ["Server logs (IP address, browser, pages visited, time)", "Automatically, by our hosting provider", "Keeping the site secure and working"],
          ["Usage statistics (pages viewed, how you found us, device and browser type, approximate location such as city or country)", "Google Analytics, through cookies", "Seeing which pages are useful and improving the site"],
          ["Messages you send us", "When you email us or use the contact form", "Replying and fixing the site"],
          ["Calculator selections", "Kept in your browser only while the page is open", "Showing your totals — never sent to us"],
        ],
        note: "We don't collect payment details, account logins, or precise location.",
      },
      {
        type: "text",
        heading: "Cookies & Analytics",
        paragraphs: [
          "We use Google Analytics 4 to understand how the site is used, for example which menu pages are visited most. It sets first-party cookies (such as _ga) that tell visits apart. Google Analytics 4 does not log or store IP addresses, and we don't use it to identify you or combine it with other data.",
          "You can block these cookies in your browser settings, or install Google's opt-out add-on at tools.google.com/dlpage/gaoptout. The site works the same without them. Google's own use of this data is described at policies.google.com/technologies/partner-sites.",
          "We don't use advertising cookies. Our fonts and images are served from our own domain. If we add advertising in the future, we'll update this policy first and offer a way to opt out where the law requires it.",
        ],
      },
      {
        type: "list",
        heading: "How We Use Information",
        items: [
          "To run, secure, and improve the website.",
          "To reply to your messages and act on corrections you send.",
          "To comply with legal obligations.",
        ],
      },
      {
        type: "text",
        heading: "Sharing",
        paragraphs: [
          "We don't sell or rent personal information. We share it only with service providers that help us run the site (our hosting and email providers, and Google for analytics), who process it on our behalf, or when the law requires it.",
        ],
      },
      {
        type: "text",
        heading: "Third-Party Links",
        paragraphs: [
          "Links to other sites, like Google Maps or Zaxby's, take you to services with their own privacy policies. We don't control what they collect once you leave our site.",
        ],
      },
      {
        type: "text",
        heading: "How Long We Keep It",
        paragraphs: [
          "Server logs are kept by our hosting provider for a limited time for security purposes. Google Analytics data is kept for the retention period set in our Analytics account, at most 14 months. Emails are kept as long as needed to handle your request and then deleted on request.",
        ],
      },
      {
        type: "list",
        heading: "Your Rights",
        intro: "Depending on where you live (for example, California under the CCPA/CPRA or the EU and UK under the GDPR), you may have the right to:",
        items: [
          "Know what personal information we hold about you.",
          "Ask us to correct or delete it.",
          "Ask us not to sell or share it — we don't, but you can still ask.",
          "Not be treated differently for using these rights.",
        ],
      },
      { type: "text", heading: "Children's Privacy", paragraphs: ["This site isn't directed at children under 13, and we don't knowingly collect their personal information. If you think a child has sent us information, contact us and we'll delete it."] },
      { type: "text", heading: "Changes to This Policy", paragraphs: ["We'll post any changes on this page and update the date at the top."] },
      { type: "text", heading: "Contact", paragraphs: [`For privacy questions or requests, email ${site.email} or use the "Privacy request" topic on our contact page.`] },
    ],
  },
  {
    slug: "terms-and-conditions",
    title: "Terms and Conditions",
    description: `The terms for using ${site.name}: permitted use, content ownership, accuracy of prices and nutrition info, third-party links, liability, and changes.`,
    showAuthor: false,
    schema: false,
    blocks: [
      { type: "text", paragraphs: [`Last updated: ${updated}`, `These Terms and Conditions ("Terms") apply to your use of ${site.name} (the "site"). By using the site, you agree to them. If you don't agree, please don't use the site.`] },
      {
        type: "text",
        heading: "What the Site Is",
        paragraphs: [
          "The site is a free, independent guide to the Zaxby's menu. It isn't a Zaxby's website, and you can't place orders, make payments, or manage rewards here.",
        ],
      },
      {
        type: "list",
        heading: "Acceptable Use",
        intro: "You may browse, use the calculators, and share links to our pages. You agree not to:",
        items: [
          "Copy, scrape, or republish our content, tables, or data in bulk without permission.",
          "Use the site for anything unlawful or to harm others.",
          "Try to break, overload, or gain unauthorized access to the site.",
          "Pretend to be us or suggest we endorse you.",
        ],
      },
      {
        type: "text",
        heading: "Our Content",
        paragraphs: [
          "The text, tables, tools, and design of the site belong to us unless stated otherwise. Short quotes with a link back to the original page are fine.",
          "Zaxby's names, logos, and menu item names are trademarks of their owners. Their use here doesn't mean we're affiliated with or endorsed by them.",
        ],
      },
      {
        type: "text",
        heading: "Accuracy of Information",
        paragraphs: [
          "We try to keep prices, calories, hours, and other details accurate, but we don't guarantee them. Restaurants set their own prices and hours, and information can change between our updates. Check with your restaurant before relying on anything you read here. See our Disclaimer for more.",
        ],
      },
      {
        type: "text",
        heading: "Your Messages",
        paragraphs: [
          "When you send us a correction or feedback, you allow us to use it to update the site. We won't publish your name or email.",
        ],
      },
      { type: "text", heading: "Third-Party Links", paragraphs: ["Links to other websites are provided for convenience. We aren't responsible for their content or how they handle your information."] },
      {
        type: "text",
        heading: "No Warranties",
        paragraphs: [
          "The site is provided \"as is\" and \"as available.\" To the fullest extent the law allows, we make no warranties about its accuracy, availability, or fitness for a particular purpose.",
        ],
      },
      {
        type: "text",
        heading: "Limitation of Liability",
        paragraphs: [
          `To the fullest extent the law allows, ${site.name} isn't liable for any loss or damage arising from your use of the site or reliance on its content, including price differences, allergic reactions, or wasted trips.`,
        ],
      },
      { type: "text", heading: "Changes", paragraphs: ["We may update these Terms at any time. The date at the top shows the latest version, and continued use of the site means you accept it."] },
      { type: "text", heading: "Contact", paragraphs: [`Questions about these Terms? Email ${site.email}.`] },
      { type: "links", heading: "Related", items: [{ label: "Disclaimer", href: "/disclaimer" }, { label: "Privacy Policy", href: "/privacy-policy" }] },
    ],
  },
];
