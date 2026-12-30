import Script from "next/script";
import { site } from "@/data/site";

// Google Analytics 4. Loads after the page is interactive, so it doesn't delay the first paint.
// Page changes inside the site are counted by GA4's "page changes based on browser history events"
// (enhanced measurement, on by default), so no extra code is needed per page.
// Only the live domain reports: localhost, previews and copies of the site send nothing.
export default function Analytics() {
  if (!site.gaId) return null;
  const id = site.gaId;
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${id}`} strategy="afterInteractive" />
      <Script id="ga-init" strategy="afterInteractive">
        {`if (location.hostname !== ${JSON.stringify(site.analyticsHost)}) window["ga-disable-${id}"] = true;
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag("js", new Date());
gtag("config", ${JSON.stringify(id)});`}
      </Script>
    </>
  );
}
