// Import the newest Zaxby's job export into the site (the job finder and the numbers on /careers).
//
//   npm run jobs:update            newest research/zaxbys-jobs-*.json
//   npm run jobs:update -- <file>  a specific export
//
// Reads the export (never edits it) and writes:
//   public/data/jobs.json     the openings the job finder searches (only the fields it shows)
//   data/jobs/summary.json    counts, pay, benefits and shift figures quoted in the /careers content
// Ads older than MAX_AGE_DAYS on the day of the export are dropped. Pay that the employer clearly
// mistyped (pay_suspect, or an hourly figure over $100) is shown as "Pay not listed".
// Store coordinates come from the store's ZIP code (public/geo, built by npm run geo:build).
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const MAX_AGE_DAYS = 45;
const OLD_AFTER_DAYS = 30; // the finder labels these "may be filled"

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const researchDir = path.join(root, "research");

const exportFile = process.argv[2]
  ? path.resolve(process.argv[2])
  : fs
      .readdirSync(researchDir)
      .filter((f) => /^zaxbys-jobs-.*\.json$/.test(f))
      .map((f) => path.join(researchDir, f))
      .sort((a, b) => fs.statSync(b).mtimeMs - fs.statSync(a).mtimeMs)[0];
if (!exportFile || !fs.existsSync(exportFile)) {
  console.error("No zaxbys-jobs-*.json found in research/.");
  process.exit(1);
}
const data = JSON.parse(fs.readFileSync(exportFile, "utf8"));
const checked = String(data.scraped_at || "").slice(0, 10);
if (!/^\d{4}-\d{2}-\d{2}$/.test(checked) || !Array.isArray(data.jobs)) {
  console.error(`${path.basename(exportFile)} has no scraped_at date or jobs list.`);
  process.exit(1);
}

// ---- Groups: the finder's job-type filter and the pay table rows. Order matters.
// "Closing Cashier - Night Shift" is a cashier, "Maintenance Assistant" is not an assistant manager.
const groups = [
  ["asst", /assistant[- ]?(general |restaurant )?manager|asst\.? manager|\bagm\b/i],
  ["gm", /general manager|\bgm\b|director|district manager|restaurant manager/i],
  ["shift", /shift (lead|leader|manager|team manager|crew leader)|crew (shift|lead)|crew\/ ?shift|team lead|manager on duty|kitchen manager/i],
  ["cook", /cook|boh|kitchen|back of house|chicken master/i],
  ["cashier", /cashier|foh|front of house|lobby/i],
  ["team", /team ?member|crew|late night|\bam\b|\bpm\b/i],
];
const groupOf = (title) => groups.find(([, re]) => re.test(title))?.[0] || "other";
const CREW = ["cashier", "cook", "team"];
const MANAGERS = ["shift", "asst", "gm"];

// ---- Coordinates from the store ZIP (or, failing that, its city)
const geoDir = path.join(root, "public", "geo");
if (!fs.existsSync(path.join(geoDir, "zip"))) {
  console.error("public/geo is missing. Run npm run geo:build first.");
  process.exit(1);
}
const zipCache = {};
const zipPoint = (zip) => {
  if (!/^\d{5}$/.test(zip || "")) return null;
  const prefix = zip.slice(0, 2);
  const file = path.join(geoDir, "zip", `${prefix}.json`);
  zipCache[prefix] ??= fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, "utf8")) : {};
  return zipCache[prefix][zip] || null;
};
const placeCache = {};
const cityPoint = (city, state) => {
  const file = path.join(geoDir, "places", `${state}.json`);
  placeCache[state] ??= fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, "utf8")) : [];
  const row = placeCache[state].find((p) => p[0] === String(city).toLowerCase().trim());
  return row ? [row[2], row[3]] : null;
};

// ---- Pay, written our own way: "$13–$16/hr", "From $17/hr", "Up to $15/hr", "$60,000–$70,000/yr"
const money = (n, unit) => (unit === "year" ? `$${Math.round(n).toLocaleString("en-US")}` : `$${Number.isInteger(n) ? n : n.toFixed(2)}`);
const payOk = (j) =>
  !j.pay_suspect &&
  Number.isFinite(j.pay_min) &&
  ((j.pay_unit === "hour" && j.pay_min >= 7 && (j.pay_max ?? j.pay_min) <= 100) || (j.pay_unit === "year" && j.pay_min >= 20000));
const payLabel = (j) => {
  if (!payOk(j)) return null;
  const unit = j.pay_unit === "year" ? "/yr" : "/hr";
  const lo = j.pay_min;
  const hi = j.pay_max ?? lo;
  if (hi > lo) return `${money(lo, j.pay_unit)}–${money(hi, j.pay_unit)}${unit}`;
  if (/^up to/i.test(j.pay_text || "")) return `Up to ${money(hi, j.pay_unit)}${unit}`;
  if (/^(starting|from)/i.test(j.pay_text || "")) return `From ${money(lo, j.pay_unit)}${unit}`;
  return `${money(lo, j.pay_unit)}${unit}`;
};

const tidyTitle = (t) => String(t).replace(/\s*\(\s*/g, " (").replace(/\s*\)/g, ")").replace(/\s+/g, " ").trim();

// ---- Filter and shape
const seen = new Set();
const dropped = { old: 0, dup: 0, noPlace: [] };
const kept = [];
for (const j of data.jobs) {
  if (!j.id || seen.has(j.id)) {
    dropped.dup++;
    continue;
  }
  seen.add(j.id);
  if (j.posted_days_ago != null && j.posted_days_ago > MAX_AGE_DAYS) {
    dropped.old++;
    continue;
  }
  const point = zipPoint(j.zip) || cityPoint(j.city, j.state);
  if (!point) {
    dropped.noPlace.push(`${j.title} — ${j.city}, ${j.state} ${j.zip || ""}`);
    continue;
  }
  kept.push({ raw: j, point });
}

// Benefit and shift names repeat on every ad, so jobs.json stores them once and each job keeps
// indexes into these lists. Apply links drop the shared Workstream prefix (`up`).
const benefitNames = [...new Set(kept.flatMap(({ raw }) => raw.benefits || []))].filter((b) => b !== "Other");
const shiftNames = [...new Set(kept.flatMap(({ raw }) => raw.shift || []))].filter((s) => s !== "Other");
const URL_PREFIX = "https://www.workstream.us/j/";

const jobs = kept
  .map(({ raw: j, point }) => ({
    id: j.id,
    t: tidyTitle(j.title),
    g: groupOf(j.title),
    a: j.address || null,
    c: j.city,
    s: j.state,
    z: j.zip || null,
    ll: point,
    p: payLabel(j),
    ft: (j.job_type || []).includes("Full-time"),
    pt: (j.job_type || []).includes("Part-time"),
    sh: (j.shift || []).map((s) => shiftNames.indexOf(s)).filter((i) => i >= 0),
    b: (j.benefits || []).map((b) => benefitNames.indexOf(b)).filter((i) => i >= 0),
    d: j.date_posted || null,
    u: j.apply_url?.startsWith(URL_PREFIX) ? j.apply_url.slice(URL_PREFIX.length) : j.apply_url,
  }))
  .sort((x, y) => x.s.localeCompare(y.s) || x.c.localeCompare(y.c) || x.t.localeCompare(y.t));

// ---- Figures for the page (all from the openings the finder shows)
const median = (values) => {
  const v = values.filter(Number.isFinite).sort((a, b) => a - b);
  if (!v.length) return null;
  const mid = v.length >> 1;
  return v.length % 2 ? v[mid] : (v[mid - 1] + v[mid]) / 2;
};
const pct = (part, whole) => (whole ? Math.round((part / whole) * 100) : 0);
const rawKept = kept.map((k) => k.raw);

const payStats = (list, unit) => {
  const withPay = list.filter((j) => payOk(j) && j.pay_unit === unit);
  if (!withPay.length) return null;
  return {
    n: withPay.length,
    typicalLow: median(withPay.map((j) => j.pay_min)),
    typicalHigh: median(withPay.map((j) => j.pay_max ?? j.pay_min)),
    min: Math.min(...withPay.map((j) => j.pay_min)),
    max: Math.max(...withPay.map((j) => j.pay_max ?? j.pay_min)),
  };
};
const byGroup = Object.fromEntries(["cashier", "cook", "team", "shift", "asst", "gm", "other"].map((g) => [g, rawKept.filter((j) => groupOf(j.title) === g)]));
const crew = CREW.flatMap((g) => byGroup[g]);
const managers = MANAGERS.flatMap((g) => byGroup[g]);

const benefitShare = (list) => {
  const counts = {};
  for (const j of list) for (const b of new Set(j.benefits || [])) counts[b] = (counts[b] || 0) + 1;
  return Object.fromEntries(Object.entries(counts).map(([b, n]) => [b, pct(n, list.length)]));
};

const stateNames = { AL: "Alabama", AR: "Arkansas", FL: "Florida", GA: "Georgia", IL: "Illinois", IN: "Indiana", KS: "Kansas", KY: "Kentucky", LA: "Louisiana", MD: "Maryland", MI: "Michigan", MO: "Missouri", MS: "Mississippi", NC: "North Carolina", NY: "New York", OH: "Ohio", OK: "Oklahoma", SC: "South Carolina", TN: "Tennessee", TX: "Texas", VA: "Virginia", WV: "West Virginia" };
const states = Object.entries(
  jobs.reduce((m, j) => ((m[j.s] = (m[j.s] || 0) + 1), m), {})
)
  .map(([code, count]) => {
    const crewPay = crew.filter((j) => j.state === code && payOk(j) && j.pay_unit === "hour").map((j) => j.pay_min);
    return { code, name: stateNames[code] || code, count, crewStart: median(crewPay), crewStartN: crewPay.length };
  })
  .sort((a, b) => b.count - a.count);

const summary = {
  checked,
  source: data.source || null,
  maxAgeDays: MAX_AGE_DAYS,
  oldAfterDays: OLD_AFTER_DAYS,
  openings: jobs.length,
  stores: new Set(jobs.map((j) => `${j.a}|${j.z}`)).size,
  cities: new Set(jobs.map((j) => `${j.c}|${j.s}`)).size,
  states,
  groupCounts: Object.fromEntries(Object.entries(byGroup).map(([g, list]) => [g, list.length])),
  pay: {
    cashier: payStats(byGroup.cashier, "hour"),
    cook: payStats(byGroup.cook, "hour"),
    team: payStats(byGroup.team, "hour"),
    shift: payStats(byGroup.shift, "hour"),
    asstHourly: payStats(byGroup.asst, "hour"),
    asstSalary: payStats(byGroup.asst, "year"),
    gmSalary: payStats(byGroup.gm, "year"),
    allSalary: payStats(rawKept, "year"),
  },
  crewPay: payStats(crew, "hour"),
  benefits: { crew: benefitShare(crew), managers: benefitShare(managers), crewN: crew.length, managersN: managers.length },
  shifts: {
    weekend: pct(rawKept.filter((j) => (j.shift || []).includes("Weekend availability")).length, rawKept.length),
    night: pct(rawKept.filter((j) => (j.shift || []).includes("Night shift")).length, rawKept.length),
    day: pct(rawKept.filter((j) => (j.shift || []).includes("Day shift")).length, rawKept.length),
    fullAndPart: pct(rawKept.filter((j) => (j.job_type || []).length === 2).length, rawKept.length),
  },
  indeed: data.stats || null,
};

fs.mkdirSync(path.join(root, "public", "data"), { recursive: true });
fs.mkdirSync(path.join(root, "data", "jobs"), { recursive: true });
fs.writeFileSync(path.join(root, "public", "data", "jobs.json"), JSON.stringify({ checked, maxAgeDays: MAX_AGE_DAYS, oldAfterDays: OLD_AFTER_DAYS, up: URL_PREFIX, benefits: benefitNames, shifts: shiftNames, jobs }));
fs.writeFileSync(path.join(root, "data", "jobs", "summary.json"), JSON.stringify(summary, null, 2) + "\n");

// ---- Report
const size = Math.round(fs.statSync(path.join(root, "public", "data", "jobs.json")).size / 1024);
console.log(`Export: ${path.basename(exportFile)} (checked ${checked}, ${data.jobs.length} ads)`);
console.log(`Kept ${jobs.length} openings at ${summary.stores} restaurants in ${summary.cities} cities, ${states.length} states (${size} KB)`);
console.log(`Dropped: ${dropped.old} older than ${MAX_AGE_DAYS} days, ${dropped.dup} duplicate ids, ${dropped.noPlace.length} with no location`);
for (const line of dropped.noPlace.slice(0, 10)) console.log(`  no location: ${line}`);
console.log(`Pay shown: ${jobs.filter((j) => j.p).length} · no pay: ${jobs.filter((j) => !j.p).length}`);
console.log(`Groups: ${Object.entries(summary.groupCounts).map(([g, n]) => `${g} ${n}`).join(", ")}`);
const others = [...new Set(rawKept.filter((j) => groupOf(j.title) === "other").map((j) => j.title))];
if (others.length) console.log(`Titles in "other": ${others.join(" / ")}`);
