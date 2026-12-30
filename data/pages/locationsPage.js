// Locations page (includes the merged Near Me section). Counts, cities, and expansion news are
// third-party / announced figures as of 2026 and change often.
// TODO: verify state counts, city counts, and expansion announcements before going live.
import { customerService } from "@/data/brandInfo";
import { topStates } from "@/data/locations";
import { posts } from "@/data/blog";

// Blog posts about new restaurants, newest first: linked from "Latest Zaxby's Openings" below.
const openingPosts = posts.filter((post) => post.category === "New Locations").slice(0, 4);

const hq = customerService.contacts.find((c) => c.label === "Headquarters").value;

export const locationsPage = {
  slug: "locations",
  title: "Zaxby's Locations Near Me: Map, States & Store Locator",
  description:
    "Zaxby's locations by state and city on a map, typical hours, states with no Zaxby's yet, new openings for 2026, and how to find the closest Zaxby's near you.",
  intro:
    "Zaxby's has more than 1,000 restaurants, most of them in the Southeast. Here's where they are, which cities have the most, and how to find the one nearest you.",
  blocks: [
    {
      type: "text",
      heading: "Where Zaxby's Is Located",
      paragraphs: [
        "Zaxby's started in Statesboro, Georgia, and the South is still home base. Georgia alone has roughly a quarter of all restaurants, and the next five states — Florida, North Carolina, South Carolina, Tennessee, and Alabama — make up most of the rest.",
        "Outside the Southeast the map gets thinner. There are smaller clusters in Kentucky, Virginia, Arkansas, and Mississippi, a growing presence in the Midwest and Texas, and only a handful of restaurants (or none yet) in the West and Northeast.",
      ],
    },
    {
      type: "stateMap",
      heading: "Map of Zaxby's Locations",
      intro: "Each square is a state. The darker the color, the more Zaxby's restaurants it has — tap one to see its count, hours, and any upcoming openings.",
    },
    {
      type: "table",
      heading: "Zaxby's Locations by State",
      intro: "The ten states with the most Zaxby's restaurants, with each state's share of all locations and typical opening hours.",
      columns: ["State", "Restaurants", "Share", "Typical hours"],
      rows: topStates.map((s) => [s.name, String(s.count), s.share, s.hours]),
      note: "Approximate counts from 2026 location data. Hours are typical for each state; individual restaurants set their own.",
    },
    {
      type: "cards",
      heading: "Other States With Zaxby's",
      items: [
        { title: "South & Southwest", text: "Louisiana, Texas, and Oklahoma, with Texas listed as a key growth market for 2026." },
        { title: "Midwest", text: "Missouri, Indiana, Ohio, Michigan, and Illinois, including the first Chicago-area restaurant in Plainfield, IL, and the Ohio debut in Liberty Township on November 30, 2026." },
        { title: "Headquarters", text: hq },
        { title: "Total footprint", text: "Zaxby's says it has more than 1,000 restaurants in 22 states, and new markets keep opening." },
      ],
    },
    {
      type: "table",
      heading: "Cities With the Most Zaxby's Restaurants",
      intro: "Big Southern metro areas have the most restaurants. This snapshot comes from mid-2026 location data and changes as stores open, close, or move.",
      columns: ["City", "State", "Restaurants"],
      rows: [
        ["Jacksonville", "Florida", "16"],
        ["Greenville", "South Carolina", "11"],
        ["Atlanta", "Georgia", "10"],
        ["Lexington", "Kentucky", "10"],
        ["Columbia", "South Carolina", "9"],
        ["Fayetteville", "North Carolina", "8"],
        ["Orlando", "Florida", "8"],
        ["Marietta", "Georgia", "8"],
        ["Knoxville", "Tennessee", "8"],
      ],
      note: "Tallahassee and Ocala (Florida) and Louisville (Kentucky) also have about 7 restaurants each.",
    },
    {
      type: "cards",
      heading: "States With No Zaxby's Yet",
      items: [
        { title: "West & Mountain", text: "Washington, Oregon, Idaho, Wyoming, Colorado, and Minnesota" },
        { title: "Northeast & Mid-Atlantic", text: "Maine, Vermont, New Hampshire, Connecticut, New Jersey, Delaware, West Virginia, and Washington, D.C." },
        { title: "Upper Midwest", text: "Wisconsin" },
        { title: "U.S. territories", text: "Guam and American Samoa" },
      ],
    },
    {
      type: "callout",
      title: "Coming soon",
      text: "New York's first two restaurants (the Bronx and Manhattan) were announced for summer 2026, Arizona's first is in Tempe, and Pennsylvania and New Jersey are on the expansion list. Check the official locator to see whether a restaurant is actually open yet.",
    },
    {
      type: "text",
      heading: "New Zaxby's Locations in 2026",
      paragraphs: [
        "Zaxby's said in early 2026 that it had passed 1,000 restaurants, and it named Florida, Illinois, Indiana, Kentucky, Michigan, Ohio, Tennessee, Texas, and Virginia as key growth markets for the year.",
        "The biggest news is new territory. The brand announced its first two New York restaurants, in the Bronx and Manhattan, and signed a seven-restaurant development deal for the Chicagoland area after opening in Plainfield, Illinois. Other announced projects include ten restaurants planned for Philadelphia over five years and a new store in New Smyrna Beach, Florida.",
        "In Maryland, the first Zaxby's opened in Waldorf in November 2025, and new restaurants followed in 2026 in Rosedale, Easton and Timonium.",
        "Keep in mind that an announced deal isn't the same as an open restaurant. Projects can be planned, under construction, or delayed, so confirm a location in the Zaxby's app before you drive there.",
      ],
    },
    ...(openingPosts.length
      ? [
          {
            type: "cards",
            heading: "Latest Zaxby's Openings",
            items: openingPosts.map((post) => ({ title: post.title, text: post.excerpt, href: `/blog/${post.slug}` })),
          },
        ]
      : []),
    {
      type: "list",
      heading: "How Zaxby's Is Growing",
      items: [
        { title: "Franchise-led", text: "About 85% of restaurants are franchised, and the company runs the rest." },
        { title: "Incentives for new markets", text: "Its Select Market Incentives program offers lower royalties and fee refunds to franchisees opening in target areas." },
        { title: "New kinds of locations", text: "College campuses, military bases, and travel hubs are part of the plan, not just standalone restaurants." },
        { title: "Updated design", text: "Newer restaurants use a farmhouse-style look with warm lighting and rustic seating." },
      ],
    },
    // Near Me (merged from the former /near-me/ page)
    {
      type: "steps",
      id: "near-me",
      heading: "How to Find a Zaxby's Near You",
      items: [
        { title: "Use the Zaxby's app", text: "Allow location access and the app lists the nearest restaurants with hours and ordering." },
        { title: "Use the official locator", text: "Pick your state on the Zaxby's locations page, then your city. Each store page shows the address, phone, directions, and pickup and drive-thru hours." },
        { title: "Search on maps", text: "Search \"Zaxby's near me\" in Google Maps or Apple Maps for directions and live busy times. Double-check hours against the official page." },
        { title: "Check delivery apps", text: "DoorDash, Uber Eats, and Grubhub show Zaxby's restaurants that deliver to you." },
      ],
    },
    {
      type: "text",
      heading: "Order Ahead From the Closest Store",
      paragraphs: [
        "Once you've found your restaurant, ordering ahead in the Zaxby's app is the quickest way to eat. You can choose in-store pickup, curbside, or the drive-thru lane for app orders where available, and your order earns rewards points.",
        "Delivery apps are handy when you can't go out, but menu prices are usually higher there and fees are added on top. For a group, compare the delivery total with picking up a Zax Packz yourself.",
      ],
    },
    {
      type: "text",
      heading: "No Zaxby's Near You?",
      paragraphs: [
        "If you live in one of the states without a Zaxby's, the closest restaurant may be a road trip away. Check the coming-soon list above, and plan your order with our menu prices before your next trip south.",
      ],
    },
    {
      type: "list",
      heading: "Before You Go",
      items: [
        "Confirm the address and today's hours — store details change and map listings can lag behind.",
        "Order ahead in the app to skip the line, especially at lunch.",
        "Look for curbside pickup if you'd rather not go inside.",
      ],
    },
    {
      type: "links",
      heading: "See the Restaurants Closest to You",
      items: [{ label: "Open Zaxby's near me in Google Maps", href: "https://www.google.com/maps/search/Zaxby's+near+me" }],
    },
    {
      type: "links",
      heading: "Related",
      items: [
        { label: "Full Menu", href: "/" },
        { label: "Price Calculator", href: "/price-calculator" },
        { label: "Zaxby's Blog", href: "/blog" },
      ],
    },
  ],
  faqs: [
    { q: "How many Zaxby's locations are there?", a: "More than 1,000 restaurants in 22 states. Zaxby's passed the 1,000-restaurant mark in early 2026." },
    { q: "Which state has the most Zaxby's restaurants?", a: "Georgia, with about 256 restaurants — roughly a quarter of all Zaxby's locations." },
    { q: "Which city has the most Zaxby's?", a: "Jacksonville, Florida, has the most, with around 16 restaurants, followed by Greenville, SC, and Atlanta and Lexington." },
    { q: "Is there a Zaxby's in New York or California?", a: "Zaxby's announced its first two New York restaurants, in the Bronx and Manhattan, for summer 2026. There are no Zaxby's in California or the Pacific Northwest yet." },
    { q: "Are Zaxby's restaurants franchised?", a: "Most are. About 85% of Zaxby's restaurants are run by franchisees, which is why hours and prices can differ between stores." },
    { q: "Do all Zaxby's locations have milkshakes?", a: "Most do, but not every restaurant serves them. Check the menu for your store in the Zaxby's app." },
    { q: "How do I find a Zaxby's near me?", a: "Use the Zaxby's app or the official locator, or search \"Zaxby's near me\" in Google Maps or Apple Maps." },
    { q: "Is there a late-night Zaxby's near me?", a: "Some locations keep the drive-thru open until 11 PM, especially on Fridays and Saturdays. None are open 24 hours." },
    { q: "Does Zaxby's have curbside pickup?", a: "Many locations offer curbside pickup for app and website orders." },
  ],
};
