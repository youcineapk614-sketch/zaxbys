import { ImageResponse } from "next/og";
import { site } from "@/data/site";
import { formatMonthYear } from "@/lib/format";

export const ogSize = { width: 1200, height: 630 };

// Metadata entry for the static OG image served by app/og/[slug]/route.js.
export const ogImage = (slug, alt) => ({ url: `/og/${slug}`, ...ogSize, alt, type: "image/png" });

// Loads the brand display font (TTF) from Google Fonts; falls back to the default font offline.
let fontPromise;
function loadDisplayFont() {
  fontPromise ??= (async () => {
    try {
      const css = await (await fetch("https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@800")).text();
      const url = css.match(/src: url\((.+?)\) format\('(?:opentype|truetype)'\)/)?.[1];
      return url ? await (await fetch(url)).arrayBuffer() : null;
    } catch {
      return null;
    }
  })();
  return fontPromise;
}

// Brand-styled 1200×630 social card shared by the site-wide and per-page OG images.
export async function renderOgImage({ title, eyebrow = "Menu, prices & calories" }) {
  const font = await loadDisplayFont();
  const fonts = font ? [{ name: "Bricolage", data: font, weight: 800, style: "normal" }] : [];
  const display = font ? "Bricolage" : undefined;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0b2545",
          color: "#fff",
          padding: "64px 72px",
          borderBottom: "24px solid #c8102e",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 16,
              background: "#c8102e",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 40,
              fontWeight: 800,
            }}
          >
            Z
          </div>
          <div style={{ display: "flex", fontSize: 36, fontWeight: 800, fontFamily: display }}>
            Zaxby&apos;s<span style={{ color: "#ffc72c" }}>Menu</span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ display: "flex", fontSize: 26, color: "#ffc72c", textTransform: "uppercase", letterSpacing: 4 }}>
            {eyebrow}
          </div>
          <div style={{ display: "flex", fontSize: title.length > 48 ? 60 : 72, fontWeight: 800, lineHeight: 1.08, fontFamily: display }}>
            {title}
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 24, color: "rgba(255,255,255,0.7)" }}>
          <span>Updated {formatMonthYear(site.modified)}</span>
          <span>Unofficial guide · Prices vary by location</span>
        </div>
      </div>
    ),
    { ...ogSize, fonts }
  );
}
