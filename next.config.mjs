import fs from "node:fs";
import os from "node:os";

// Item URLs that once had a live page and changed, all 301 to the item's current page
// (/<section>/<slug>), from data/menu-slugs.json:
//   /<section>/<previous slug>   the slug changed (`previous`, set by the import)
//   a copy merged into another item that had its own page before (`mergedInto` + `redirect`)
// URLs from before the 2026-12-01 launch of item pages never went live, so they have no redirects.
// Removed items simply 404.
const itemSlugs = JSON.parse(fs.readFileSync(new URL("./data/menu-slugs.json", import.meta.url), "utf8"));
const currentPath = (entry) => `/${entry.section}/${entry.slug}`;
const oldItemRedirects = Object.values(itemSlugs).flatMap((entry) => {
  if (entry.mergedInto && !entry.redirect) return [];
  const target = entry.mergedInto ? itemSlugs[entry.mergedInto] : entry;
  if (!entry.section || !target?.section) return [];
  const destination = currentPath(target);
  const sources = new Set([...(entry.mergedInto ? [entry.slug] : []), ...(entry.previous || [])].map((slug) => `/${entry.section}/${slug}`));
  sources.delete(destination);
  return [...sources].map((source) => ({ source, destination, statusCode: 301 }));
});

// This PC's current LAN IPs, so a phone on the same Wi-Fi can use the dev server (dev only).
// Worked out at startup because the IP changes from one network to another.
const lanIps = Object.values(os.networkInterfaces())
  .flat()
  .filter((net) => net && net.family === "IPv4" && !net.internal)
  .map((net) => net.address);

// Same switch as data/site.js: indexed unless NEXT_PUBLIC_NOINDEX=true.
const noindex = process.env.NEXT_PUBLIC_NOINDEX === "true";

/** @type {import('next').NextConfig} */
const nextConfig = {
  // URLs have no trailing slash: /chicken-fingers (Next 308s /chicken-fingers/ to it).
  trailingSlash: false,
  poweredByHeader: false,
  // Let phones on the same Wi-Fi load the dev server (dev only).
  allowedDevOrigins: lanIps,
  // SVGs are served as-is (Next skips the optimizer for .svg); raster images get AVIF/WebP.
  images: {
    formats: ["image/avif", "image/webp"],
  },
  // www -> apex, one hop. Static files that bypass Next get the same rule in public/.htaccess.
  // ":path*" drops a trailing slash, so www.../chicken-fingers/ lands on /chicken-fingers in one hop.
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.zaxbymenu.com" }],
        destination: "https://zaxbymenu.com/:path*",
        statusCode: 301,
      },
      ...oldItemRedirects,
    ];
  },
  async headers() {
    const security = [
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "X-Frame-Options", value: "SAMEORIGIN" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      // geolocation=(self): the "Use my location" button of the job finder on /careers
      { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(self)" },
    ];
    if (noindex) security.push({ key: "X-Robots-Tag", value: "noindex, nofollow" });

    return [
      { source: "/:path*", headers: security },
      {
        source: "/images/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=2592000, stale-while-revalidate=86400" }],
      },
      // ZIP / city lookup for the job finder: changes about once a year
      {
        source: "/geo/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=2592000, stale-while-revalidate=86400" }],
      },
      // Job list: replaced on every jobs import, so browsers recheck it often
      {
        source: "/data/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=3600, stale-while-revalidate=86400" }],
      },
      {
        source: "/pdf/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=86400" }],
      },
      // RFC 8288 Link header: points AI tools at the Markdown summary of the site (app/llms.txt)
      {
        source: "/",
        headers: [{ key: "Link", value: '</llms.txt>; rel="describedby"; type="text/markdown"' }],
      },
    ];
  },
};

export default nextConfig;
