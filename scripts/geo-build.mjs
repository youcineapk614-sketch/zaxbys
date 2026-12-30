// Build the offline ZIP / city lookup used by the job finder on /careers.
//
//   npm run geo:build
//
// Input (research/geo, gitignored): the US Census Gazetteer files, public domain:
//   2024_Gaz_zcta_national.txt   https://www2.census.gov/geo/docs/maps-data/data/gazetteer/2024_Gazetteer/2024_Gaz_zcta_national.zip
//   2024_Gaz_place_national.txt  https://www2.census.gov/geo/docs/maps-data/data/gazetteer/2024_Gazetteer/2024_Gaz_place_national.zip
// Output (committed):
//   public/geo/zip/<first 2 digits>.json   { "30144": [34.031, -84.667], ... }
//   public/geo/places/<ST>.json             [["kennesaw", "Kennesaw", 34.026, -84.616], ...]
// The browser fetches only the one small file it needs, so a visitor's ZIP or city never leaves
// their device. Rarely needs re-running (the Census updates these once a year).
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const inDir = path.join(root, "research", "geo");
const outDir = path.join(root, "public", "geo");

const readTsv = (name) => {
  const file = path.join(inDir, name);
  if (!fs.existsSync(file)) {
    console.error(`Missing ${file}. Download and unzip it first (see the top of this script).`);
    process.exit(1);
  }
  const [head, ...lines] = fs.readFileSync(file, "utf8").split(/\r?\n/).filter((l) => l.trim());
  const cols = head.split("\t").map((c) => c.trim());
  return lines.map((line) => Object.fromEntries(line.split("\t").map((v, i) => [cols[i], v.trim()])));
};

const round = (n) => Math.round(Number(n) * 1000) / 1000;

fs.rmSync(outDir, { recursive: true, force: true });
fs.mkdirSync(path.join(outDir, "zip"), { recursive: true });
fs.mkdirSync(path.join(outDir, "places"), { recursive: true });

// ZIP code tabulation areas -> centroid
const zipChunks = {};
for (const row of readTsv("2024_Gaz_zcta_national.txt")) {
  const zip = row.GEOID;
  (zipChunks[zip.slice(0, 2)] ||= {})[zip] = [round(row.INTPTLAT), round(row.INTPTLONG)];
}
for (const [prefix, zips] of Object.entries(zipChunks)) {
  fs.writeFileSync(path.join(outDir, "zip", `${prefix}.json`), JSON.stringify(zips));
}

// Places -> plain name ("Kennesaw city" -> "Kennesaw"). Consolidated cities such as
// "Nashville-Davidson metropolitan government (balance)" also get their short name ("Nashville").
// Same for "Macon-Bibb County", "Lexington-Fayette urban county" and "Louisville/Jefferson County ...".
const SUFFIX = /\s+(city and borough|urban county|city|town|village|borough|municipality|CDP|plantation|township|corporation|comunidad|zona urbana)$/;
const BALANCE = /\s+(unified|metropolitan|metro|consolidated)\s+government\s+\(balance\)$|\s+\(balance\)$/;
const placeChunks = {};
for (const row of readTsv("2024_Gaz_place_national.txt")) {
  const name = row.NAME.replace(BALANCE, "").replace(SUFFIX, "").trim();
  const names = [name];
  if ((row.LSAD === "00" || row.LSAD === "UC") && /[-/]/.test(name)) names.push(name.split(/[-/]/)[0].trim());
  const list = (placeChunks[row.USPS] ||= []);
  // Incorporated places (FUNCSTAT A) first, so "Columbus" finds the city before a same-name CDP.
  for (const n of names) list.push({ key: n.toLowerCase(), name: n, lat: round(row.INTPTLAT), lng: round(row.INTPTLONG), rank: row.FUNCSTAT === "A" ? 0 : 1 });
}
let placeCount = 0;
for (const [state, list] of Object.entries(placeChunks)) {
  list.sort((a, b) => a.rank - b.rank);
  const seen = new Set();
  const rows = [];
  for (const p of list) {
    if (seen.has(p.key)) continue;
    seen.add(p.key);
    rows.push([p.key, p.name, p.lat, p.lng]);
  }
  rows.sort((a, b) => a[0].localeCompare(b[0]));
  placeCount += rows.length;
  fs.writeFileSync(path.join(outDir, "places", `${state}.json`), JSON.stringify(rows));
}

const size = (dir) => fs.readdirSync(dir).reduce((sum, f) => sum + fs.statSync(path.join(dir, f)).size, 0);
console.log(`ZIPs: ${Object.values(zipChunks).reduce((n, c) => n + Object.keys(c).length, 0)} in ${Object.keys(zipChunks).length} files, ${Math.round(size(path.join(outDir, "zip")) / 1024)} KB`);
console.log(`Places: ${placeCount} in ${Object.keys(placeChunks).length} files, ${Math.round(size(path.join(outDir, "places")) / 1024)} KB`);
