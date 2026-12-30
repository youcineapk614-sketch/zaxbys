// Prints /menu-print to public/pdf/zaxbys-menu-with-prices.pdf using headless Edge or Chrome.
// Usage: start the site (`npm run dev` or `npm start`), then `npm run pdf`.
// Optional: BASE_URL=http://localhost:3001 npm run pdf
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync } from "node:fs";
import { resolve } from "node:path";

const baseUrl = process.env.BASE_URL || "http://localhost:3000";
const output = resolve("public/pdf/zaxbys-menu-with-prices.pdf");

const browsers = [
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
];
const browser = browsers.find((path) => existsSync(path));
if (!browser) {
  console.error("No Edge/Chrome found. Install one or add its path in scripts/build-pdf.mjs.");
  process.exit(1);
}

mkdirSync(resolve("public/pdf"), { recursive: true });
execFileSync(browser, [
  "--headless=new",
  "--disable-gpu",
  "--no-pdf-header-footer",
  `--print-to-pdf=${output}`,
  `${baseUrl}/menu-print`,
]);
console.log(`PDF saved to ${output}`);
