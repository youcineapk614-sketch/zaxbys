// /careers: job finder + careers guide. Every number about openings, pay, benefits and shifts comes
// from data/jobs/summary.json (npm run jobs:update), so a new job export refreshes the page.
// Indeed figures (employee ratings and reported pay) are written in our own words; no review text
// is quoted. No JobPosting or rating schema: these aren't our jobs and the ratings are Indeed's.
import summary from "@/data/jobs/summary.json";
import { formatDate } from "@/lib/format";
import { site } from "@/data/site";

const checked = formatDate(summary.checked);
const n = (value) => Number(value).toLocaleString("en-US");
const money = (value) => (value >= 1000 ? `$${n(Math.round(value))}` : `$${Number.isInteger(value) ? value : value.toFixed(2)}`);
const range = (s) => (s.typicalLow === s.typicalHigh ? `About ${money(s.typicalLow)}` : `${money(s.typicalLow)} to ${money(s.typicalHigh)}`);
const { pay, benefits, shifts, crewPay } = summary;
const indeed = summary.indeed || {};
const indeedPay = (job) => indeed.salaries?.find((s) => s.job === job);

const stateList = summary.states.map((s) => s.name);
const listWords = (words) => (words.length > 1 ? `${words.slice(0, -1).join(", ")} and ${words.at(-1)}` : words[0] || "");

const payRows = [
  ["Cashier / front counter", pay.cashier, "an hour"],
  ["Cook / kitchen", pay.cook, "an hour"],
  ["Team member (front and back)", pay.team, "an hour"],
  ["Shift leader", pay.shift, "an hour"],
  ["Assistant manager (hourly)", pay.asstHourly, "an hour"],
  ["Assistant manager (salaried)", pay.asstSalary, "a year"],
  ["General manager and up", pay.gmSalary, "a year"],
]
  .filter(([, s]) => s)
  .map(([job, s, unit]) => [job, `${range(s)} ${unit}`, `${money(s.min)} to ${money(s.max)}`, n(s.n)]);

const stateRows = summary.states
  .filter((s) => s.crewStart != null && s.crewStartN >= 5)
  .sort((a, b) => b.crewStart - a.crewStart || b.crewStartN - a.crewStartN)
  .map((s) => [s.name, money(s.crewStart), n(s.crewStartN)]);

const benefitRows = [
  ["Employee meal discount", "Employee discount"],
  ["Flexible schedule", "Flexible schedule"],
  ["Paid training", "Paid training"],
  ["Health insurance", "Health insurance"],
  ["Dental insurance", "Dental insurance"],
  ["Vision insurance", "Vision insurance"],
  ["Paid time off", "Paid time off"],
  ["401(k) match", "401(k) matching"],
  ["Referral bonus", "Referral program"],
].map(([label, key]) => [label, `${benefits.crew[key] || 0}%`, `${benefits.managers[key] || 0}%`]);

const share = (p) => (p >= 75 ? "about 4 in 5" : p >= 55 ? "about 3 in 5" : p >= 45 ? "about half" : p >= 35 ? "about 2 in 5" : p >= 25 ? "about 1 in 4" : "few");

const ratings = indeed.category_ratings || {};
const indeedRows = [
  ["Cashier", "Cashier"],
  ["Cook", "Cook"],
  ["Team member", "Team Member"],
  ["Shift manager", "Shift Manager"],
  ["Assistant manager", "Assistant Manager"],
  ["General manager", "General Manager"],
]
  .map(([label, job]) => [label, indeedPay(job)])
  .filter(([, s]) => s)
  .map(([label, s]) => [label, `${money(s.avg)} ${s.unit === "year" ? "a year" : "an hour"}`, n(s.reports)]);

export const careersPage = {
  slug: "careers",
  updated: [site.modified, summary.checked].sort().at(-1),
  metaTitle: "Zaxby's Careers 2026: Jobs Near You, Pay, Benefits & Hiring Age",
  title: "Zaxby's Careers: Jobs Near You, Pay and How to Apply",
  description:
    "Find Zaxby's jobs near your ZIP code, see what cashiers, cooks and managers are paid, which benefits are offered, how old you need to be and how to apply.",
  intro: `Zaxby's is hiring cashiers, cooks and managers right now, and this page helps you find the openings closest to you. Here's the short version from ${n(summary.openings)} current job ads, with the details further down.`,
  // Fact boxes under the intro; each one jumps to the section that explains it
  headerFacts: [
    { value: n(summary.openings), label: `open jobs in ${summary.states.length} states`, href: "#find-jobs" },
    { value: `${money(crewPay.typicalLow)}–${money(crewPay.typicalHigh)}`, label: "an hour for crew jobs like cashier and cook", href: "#pay" },
    ...(pay.gmSalary ? [{ value: `$${Math.round(pay.gmSalary.typicalLow / 1000)}K–$${Math.round(pay.gmSalary.typicalHigh / 1000)}K`, label: "a year for general managers", href: "#pay" }] : []),
    { value: `${benefits.crew["Employee discount"] || 0}%`, label: "of crew jobs include a meal discount", href: "#benefits" },
  ],
  blocks: [
    {
      type: "text",
      paragraphs: [
        "Zaxby's has more than 1,000 restaurants, most of them in the South, and the numbers above come straight from the job ads those restaurants have posted.",
        "Most Zaxby's restaurants belong to local franchise owners. The owner, not Zaxby's corporate, sets the pay, the schedule and the benefits, so two stores in the same city can offer different deals. Treat the numbers here as a guide and confirm the details with the restaurant.",
        `**Jobs and pay checked ${checked}.** We are an independent site and we don't hire for Zaxby's.`,
      ],
    },
    {
      type: "jobFinder",
      id: "find-jobs",
      heading: "Find Zaxby's Jobs Near You",
      checked: summary.checked,
      note: `This list holds ${n(summary.openings)} openings at ${n(summary.stores)} restaurants in ${summary.states.length} states (${listWords(stateList)}). It isn't every Zaxby's job: owners who use a different hiring system, including many in Florida, Indiana and Louisiana, don't show up here. If your area is missing, check the careers link on [zaxbys.com](https://www.zaxbys.com) or ask at the restaurant.`,
    },
    {
      type: "table",
      heading: "Zaxby's at a Glance",
      columns: ["Fact", "Details"],
      rows: [
        ["Restaurants", "1,000+ in more than 20 states"],
        ["Headquarters", "Brookhaven, Georgia (Atlanta area)"],
        ["Most-posted jobs", "Assistant manager, cashier, cook, general manager, shift leader"],
        ["States with the most openings", listWords(stateList.slice(0, 5))],
        ["Typical starting pay for crew", `${range(crewPay)} an hour`],
        ...(indeed.overall_rating ? [["Employee rating (Indeed)", `${indeed.overall_rating} out of 5 from about ${n(Math.round(indeed.review_count / 100) * 100)} reviews`]] : []),
        ["Who hires you", "Usually the local franchise owner"],
      ],
    },
    {
      type: "table",
      id: "pay",
      heading: "How Much Does Zaxby's Pay?",
      intro: "The middle of what Zaxby's restaurants advertise in their job ads. Half of the ads offer less than the first number and half offer more than the second.",
      columns: ["Job", "Typical advertised pay", "Lowest and highest seen", "Ads with pay"],
      rows: payRows,
      note: `From ${n(summary.openings)} job ads checked ${checked}. Pay depends on the restaurant, the owner, your experience and your state's minimum wage.`,
    },
    {
      type: "table",
      level: 3,
      heading: "Starting Pay for Crew by State",
      intro: "Typical starting pay advertised for cashiers, cooks and team members.",
      columns: ["State", "Typical start", "Ads"],
      rows: stateRows,
      note: "States with fewer than 10 ads are a rough guide only.",
    },
    ...(indeedRows.length
      ? [
          {
            type: "table",
            level: 3,
            heading: "What Employees Report on Indeed",
            intro: "Indeed collects pay from people who work or worked at Zaxby's. These averages run a little below the job ads, partly because they include older pay.",
            columns: ["Job", "Average reported pay", "Reports"],
            rows: indeedRows,
            note: "Only about a quarter of employees who answered Indeed's survey felt they were paid fairly, and most said they had never had a raise. Ask how raises work during your interview.",
          },
        ]
      : []),
    {
      type: "cards",
      heading: "Jobs at Zaxby's and What They Involve",
      items: [
        { title: "Cashier (front of house)", text: "Take orders at the counter and drive-thru, handle payments, pour drinks, bag food and keep the dining room tidy. Lunch and dinner rushes are the busiest part of the day." },
        { title: "Cook (back of house)", text: "Bread and fry chicken, build sandwiches and Zalads, toast the Texas toast and follow food safety rules. Many ads say no experience is needed." },
        { title: "Team member", text: "A mix of both. Some stores train you on every station and pay a little more if you can work front and back." },
        { title: "Shift leader", text: "Run the restaurant for your shift: place people on stations, sort out guest problems, count the cash and keep standards up." },
        { title: "Assistant manager", text: "Back up the general manager with hiring, training, ordering and scheduling, and still work the floor when it gets busy. It's the most-posted job right now." },
        { title: "General manager", text: "Responsible for the whole restaurant: the team, the schedule, food cost, cleanliness and sales. Some owners also hire district managers who look after several stores." },
        { title: "Closing and daytime shifts", text: "Some ads are for a set shift, such as \"closing cook\" or \"daytime team member\". Closing jobs end after the restaurant shuts and include cleaning down the kitchen." },
        { title: "Office and support jobs", text: "A few ads are for catering sales, marketing, payroll or maintenance roles with a franchise group, and Zaxby's corporate hires at its Georgia headquarters." },
      ],
    },
    {
      type: "table",
      id: "benefits",
      heading: "Zaxby's Employee Benefits",
      intro: "How often each benefit appears in the job ads. Each franchise owner chooses its own benefits.",
      columns: ["Benefit", "Crew ads (cashier, cook, team member)", "Manager ads (shift leader and up)"],
      rows: benefitRows,
    },
    {
      type: "text",
      paragraphs: [
        `Two things stand out. Crew jobs almost always come with a meal discount and flexible hours, but health insurance and paid time off are mostly for managers. And even when an ad lists insurance, employees on Indeed say you often need full-time hours, and sometimes a waiting period, before you qualify.`,
      ],
    },
    {
      type: "list",
      heading: "Ask Before You Say Yes",
      items: [
        "Which of these benefits does this restaurant actually offer?",
        "How many hours a week do I need to get them?",
        "How long do I have to work here first?",
        "Are meals free on shift, or discounted?",
      ],
    },
    {
      type: "steps",
      id: "apply",
      heading: "How to Apply at Zaxby's",
      items: [
        { title: "Find an opening", text: "Use the job search above, the careers link on zaxbys.com or a job board, and search by ZIP code." },
        { title: "Apply online", text: "Don't worry if the link opens Workstream, Paylocity or another hiring site instead of zaxbys.com: franchise owners use these systems to hire. Some stores still take walk-ins, but online is usually faster." },
        { title: "Watch your phone", text: "Many restaurants text to set up the interview, sometimes the same day or the next." },
        { title: "Interview at the restaurant", text: "Usually short and in person, with the general manager or a shift leader." },
        { title: "Get an answer", text: "Some people are hired on the spot; others hear back in a few days. A slow week can stretch it to two or three weeks." },
        { title: "Orientation and paperwork", text: "If they ask your shirt size and set an orientation date, you're in. Bring ID and the documents they ask for." },
        { title: "First shift", text: "Usually within a week of being hired." },
      ],
    },
    {
      type: "list",
      heading: "Interview Tips",
      items: [
        { title: "Know your availability", text: `Have the exact days and hours you can work ready. Weekends and evenings are the hardest shifts to fill, and ${share(shifts.weekend)} ads ask for weekend availability.` },
        { title: "Dress neat and casual", text: "Dark pants and a clean shirt are a safe choice." },
        { title: "Expect the usual questions", text: "Working fast, handling a rude customer and working as a team come up a lot." },
        { title: "Show you're dependable", text: "School, sports or another job where you turn up on time count for a lot." },
        { title: "Ask your own questions", text: "Ask about pay, training, meals and when you'd start." },
        { title: "Follow up", text: "If nobody calls back within a few days, call the restaurant in a quiet hour (2 to 4 p.m.) and ask for the manager." },
      ],
    },
    {
      type: "callout",
      tone: "warning",
      title: "Watch out for job scams",
      text: "A real Zaxby's job never costs money. Don't pay for an application, training or a uniform up front, and don't give bank or Social Security details until you have an offer and are filling in hiring paperwork with the restaurant. Fake \"recruiters\" on social media and texts from unknown numbers are the usual warning signs.",
    },
    {
      type: "text",
      id: "hiring-age",
      heading: "How Old Do You Have to Be to Work at Zaxby's?",
      paragraphs: [
        "Usually 16, but some restaurants hire at 15, and a few at 14. It depends on the owner, the job and your state.",
        "If you're under 16, federal law limits how many hours you can work on school days and keeps you away from most cooking equipment, so you'll likely start at the front counter. Some states also ask for a work permit for anyone under 18, which your school counselor can help with. Manager jobs normally require you to be 18 or older.",
      ],
    },
    {
      type: "table",
      level: 3,
      heading: "Background Checks, Drug Tests and Rehiring",
      columns: ["Question", "What employees report", "Our advice"],
      rows: [
        ["Background check", "Many say no, some say yes, especially for managers", "Expect one for shift leader and above"],
        ["Drug test", "Most say no, a few say yes", "Varies by owner"],
        ["Criminal record", "Some say a record didn't stop them being hired", "Be honest and ask the manager"],
        ["Rehire after leaving", "Depends on the general manager", "Ask the store you left"],
      ],
    },
    {
      type: "table",
      id: "dress-code",
      heading: "Zaxby's Dress Code",
      intro: "Your restaurant gives you the details, but employees describe roughly this:",
      columns: ["Item", "Usual rule"],
      rows: [
        ["Shirt", "Zaxby's uniform shirt, often free"],
        ["Pants", "Blue jeans without rips"],
        ["Shoes", "Black, non-slip, closed-toe (no Crocs)"],
        ["Belt", "Yes"],
        ["Hat", "Worn facing forward"],
        ["Facial piercings", "Usually not allowed"],
        ["Tattoos", "Often fine if not offensive; face and neck tattoos may not be"],
        ["Nails", "Some stores ban long or painted nails"],
      ],
      note: "Buy non-slip shoes before your first shift. They're the item new hires most often get sent home for.",
    },
    {
      type: "list",
      heading: "Hours, Shifts and Pay Days",
      items: [
        "Most restaurants open around 10:30 a.m. and close at 10 p.m., later on weekends at some stores. Morning shifts can start around 8 a.m. for prep.",
        "Shifts are often 6 to 8 hours. Some manager ads mention 10-hour shifts.",
        `About ${shifts.night}% of ads mention night shifts and ${shifts.day}% mention day shifts. Closing shifts end after the doors lock.`,
        `${share(shifts.fullAndPart).replace(/^./, (c) => c.toUpperCase())} ads offer both full-time and part-time hours, so you can usually ask for either.`,
        "Pay usually comes every two weeks; some owners pay weekly. Your first paycheck may skip a pay period.",
      ],
    },
    ...(indeed.overall_rating
      ? [
          {
            type: "table",
            id: "reviews",
            heading: "What Employees Say About Working at Zaxby's",
            intro: `Indeed rates Zaxby's ${indeed.overall_rating} out of 5 overall from about ${n(Math.round(indeed.review_count / 100) * 100)} reviews. Recent reviews are tougher than the long-term average: the yearly score slipped from about 3.1 in 2023 to 2.8 in 2026.`,
            columns: ["Category", "Rating out of 5"],
            rows: [
              ["Work-life balance", ratings.work_life_balance],
              ["Culture", ratings.culture],
              ["Management", ratings.management],
              ["Job security and advancement", ratings.job_security],
              ["Pay and benefits", ratings.pay_benefits],
            ]
              .filter(([, r]) => r != null)
              .map(([label, r]) => [label, String(r)]),
          },
        ]
      : []),
    {
      type: "cards",
      items: [
        { title: "What people like", text: "Friendly coworkers, even in otherwise critical reviews. A good first job for students, with hours that fit around school. Work that's easy to learn once you know the menu, busy shifts that go by fast, and supportive managers at some stores." },
        { title: "What people complain about", text: "Managers who play favorites, shout or don't communicate. Low pay and rare raises. Being put to work with little training, short-staffed shifts, and schedules that change at short notice or hours that get cut." },
      ],
    },
    {
      type: "callout",
      title: "Our take",
      text: "Whether you'll like it depends mostly on the store and its manager. Before you accept, visit during a lunch rush, see how the team works together and read recent reviews for that location.",
    },
    {
      type: "text",
      heading: "Training After You're Hired",
      paragraphs: [
        "New hires learn station by station next to a trainer, plus short online lessons on food safety and service through Zaxby's University, the brand's internal training system. Team members who do well can move into shift leader and manager training. [Read more about Zaxby's University](/university).",
      ],
    },
    {
      type: "callout",
      title: "Disclaimer",
      text: `This is an independent website. We aren't part of Zaxby's, we don't hire for any restaurant and we don't accept or see job applications. Job openings come from the hiring pages Zaxby's franchise owners publish on Workstream; employee ratings and reported pay come from Indeed. Everything was checked on ${checked} and can change at any time. Employee comments are opinions we haven't verified. Always confirm pay, hours and benefits with the restaurant.`,
    },
    { type: "links", heading: "Related", items: [{ label: "Zaxby's University", href: "/university" }, { label: "Zaxby's Locations", href: "/locations" }] },
  ],
  faqs: [
    { q: "Is Zaxby's hiring right now?", a: `Yes. We counted ${n(summary.openings)} openings in ${summary.states.length} states on ${checked}${indeed.total_openings ? `, and Indeed showed about ${n(Math.round(indeed.total_openings / 100) * 100)} across all its sources` : ""}. Assistant managers, cashiers and cooks are needed most.` },
    { q: "How much does Zaxby's pay an hour?", a: `Job ads for crew (cashiers, cooks and team members) usually offer ${range(crewPay)} an hour${pay.shift ? `, shift leaders ${range(pay.shift)}` : ""}${pay.asstHourly ? `, and hourly assistant managers ${range(pay.asstHourly)}` : ""}. It depends on the state and the owner.` },
    ...(pay.gmSalary ? [{ q: "How much does a Zaxby's general manager make?", a: `Most general manager ads offer ${range(pay.gmSalary)} a year, with a range of about ${money(pay.gmSalary.min)} to ${money(pay.gmSalary.max)}.` }] : []),
    { q: "How old do you have to be to work at Zaxby's?", a: "Usually 16. Some restaurants hire at 15 or even 14 for front-counter jobs, depending on state law." },
    { q: "How do I apply at Zaxby's?", a: "Search for openings near your ZIP code, apply online through the link in the ad, then watch for a text or call about an interview." },
    { q: "Why did the application open Workstream instead of Zaxby's?", a: "Many franchise owners use Workstream or similar hiring systems. It's a normal part of applying, not a scam, as long as nobody asks you for money." },
    { q: "Can I apply in person at Zaxby's?", a: "Some restaurants accept walk-ins, but most prefer online applications. Ask a manager during a quiet hour." },
    { q: "How fast does Zaxby's hire?", a: "Often within a few days. Some people are interviewed the day after applying and hired on the spot." },
    { q: "What should I wear to a Zaxby's interview?", a: "Something neat and casual, such as dark pants and a clean shirt." },
    { q: "Does Zaxby's drug test?", a: "Most employees say no, but some locations do. Ask if it matters to you." },
    { q: "Does Zaxby's do background checks?", a: "Some locations do, especially for manager jobs." },
    { q: "Do Zaxby's employees get free food?", a: `About ${benefits.crew["Employee discount"] || 0}% of crew ads list an employee meal discount. Some stores give a free meal on shift; others give a percentage off.` },
    { q: "Does Zaxby's offer health insurance?", a: `About ${benefits.managers["Health insurance"] || 0}% of manager ads list it, but only about ${benefits.crew["Health insurance"] || 0}% of crew ads. Full-time hours and a waiting period are often required.` },
    { q: "Does Zaxby's have part-time jobs?", a: "Yes. Most ads offer part-time hours, and many offer full-time too." },
    { q: "When do Zaxby's employees get paid?", a: "Usually every two weeks, sometimes weekly, depending on the owner." },
    { q: "What shoes do I need for Zaxby's?", a: "Black, non-slip, closed-toe work shoes." },
    { q: "Can you have tattoos or piercings at Zaxby's?", a: "Tattoos are often fine if they aren't offensive. Facial piercings usually aren't allowed." },
    { q: "Can you move up at Zaxby's?", a: "Yes. Ads encourage promotion from crew to shift leader and manager, though employees say it depends a lot on the store." },
    { q: "Is Zaxby's a good first job?", a: "For many students, yes: the work is easy to learn and hours are flexible. It's busy, and the manager makes a big difference." },
    { q: "What is Zaxby's University?", a: "It's the internal training system for Zaxby's employees and franchise owners. You get access after you're hired." },
  ],
};
