import { Bricolage_Grotesque, Inter } from "next/font/google";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import NavigationProgress from "@/components/layout/NavigationProgress";
import Analytics from "@/components/layout/Analytics";
import JsonLd from "@/components/ui/JsonLd";
import { site, socials } from "@/data/site";
import { ogImage } from "@/lib/ogImage";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Zaxby's Menu With Prices & Pictures",
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  robots: site.noindex
    ? { index: false, follow: false, googleBot: { index: false, follow: false } }
    : { index: true, follow: true, "max-image-preview": "large" },
  openGraph: {
    siteName: site.name,
    type: "website",
    locale: "en_US",
    images: [ogImage("home", "Zaxby's Menu With Prices & Pictures")],
  },
  twitter: { card: "summary_large_image", site: "@zaxbymenu" },
};

// Site-wide structured data: our own site and publisher (not Zaxby's).
const siteSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      name: site.name,
      url: site.url,
      description: site.description,
      inLanguage: "en-US",
      publisher: { "@id": `${site.url}/#organization` },
    },
    {
      "@type": "Organization",
      "@id": `${site.url}/#organization`,
      name: site.name,
      url: site.url,
      logo: `${site.url}/brand/icon-512.png`,
      email: site.email,
      sameAs: socials.filter((s) => s.href !== "#").map((s) => s.href),
    },
  ],
};

// Runs before the page renders. On a #anchor load, or a click on any #link, render every
// .defer-render block for real first, so the browser scrolls to the right spot (see globals.css).
const anchorFix = `(function(){var d=document.documentElement;function off(){d.classList.add("cv-off")}
if(location.hash)off();
document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest('a[href*="#"]');if(a)off()},true);})();`;

export const viewport = {
  themeColor: "#0b2545",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${bricolage.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: anchorFix }} />
      </head>
      <body className="flex min-h-dvh flex-col">
        <NavigationProgress />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <JsonLd data={siteSchema} />
        <Analytics />
      </body>
    </html>
  );
}
