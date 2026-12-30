import { site } from "@/data/site";

export default function manifest() {
  return {
    name: site.name,
    short_name: "Zaxby's Menu",
    description: site.description,
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#0b2545",
    // From "ZaxbyMenu Rooster Logo.png" (public/brand)
    icons: [
      { src: "/brand/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/brand/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
