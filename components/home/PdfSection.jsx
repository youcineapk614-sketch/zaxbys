import Image from "@/components/ui/Img";
import { site } from "@/data/site";
import { categories } from "@/data/menu";
import { formatMonthYear } from "@/lib/format";

export default function PdfSection() {
  return (
    <section id="menu-pdf" className="bg-brand-navy py-16 text-white" aria-labelledby="pdf-heading">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 md:grid-cols-[1fr_320px]">
        <div>
          <h2 id="pdf-heading" className="text-3xl font-extrabold text-white sm:text-4xl">
            Zaxby&apos;s Menu PDF ({formatMonthYear(site.modified)})
          </h2>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-white/75">
            Save the full menu with prices and calories to your phone, or print it for the office
            lunch run. Every category on this page, in one printable file.
          </p>
          <ul className="mt-6 grid max-w-md grid-cols-2 gap-3 text-sm text-white/80">
            {[`All ${categories.length} categories`, "Prices & calories", "Catering menu", "Printable A4/Letter"].map((point) => (
              <li key={point} className="flex items-center gap-2">
                <span className="grid size-5 place-items-center rounded-full bg-brand-yellow text-[11px] font-bold text-brand-navy">✓</span>
                {point}
              </li>
            ))}
          </ul>
          <a
            href="/pdf/zaxbys-menu-with-prices.pdf"
            download
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-brand-yellow px-7 py-3.5 font-bold text-brand-navy shadow-lg transition hover:bg-white"
          >
            <svg className="size-5" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
              <path d="M10.75 2.75a.75.75 0 00-1.5 0v8.614L6.295 8.235a.75.75 0 10-1.09 1.03l4.25 4.5a.75.75 0 001.09 0l4.25-4.5a.75.75 0 00-1.09-1.03l-2.955 3.129V2.75z" />
              <path d="M3.5 12.75a.75.75 0 00-1.5 0v2.5A2.75 2.75 0 004.75 18h10.5A2.75 2.75 0 0018 15.25v-2.5a.75.75 0 00-1.5 0v2.5c0 .69-.56 1.25-1.25 1.25H4.75c-.69 0-1.25-.56-1.25-1.25v-2.5z" />
            </svg>
            Download PDF
          </a>
        </div>

        {/* Screenshot of the PDF's first page; replace it when the PDF design changes */}
        <a
          href="/pdf/zaxbys-menu-with-prices.pdf"
          target="_blank"
          rel="noopener"
          aria-label="Open the Zaxby's menu PDF"
          className="group relative mx-auto block w-60 rotate-3 transition hover:rotate-0 md:w-full"
        >
          <div className="absolute inset-0 translate-x-3 translate-y-3 rounded-2xl bg-brand-red" />
          <Image
            src="/images/pdf/zaxbys-menu-pdf-with-prices-and-calories.webp"
            alt="Zaxby's menu PDF with prices and calories: Specials, Chicken Fingerz & Wings meals, Kids Meals and Treats"
            width={634}
            height={522}
            sizes="(min-width: 768px) 320px, 240px"
            className="relative rounded-2xl bg-white ring-4 ring-white"
          />
          <span className="absolute bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-brand-navy/90 px-3 py-1 text-xs font-bold text-white opacity-0 transition group-hover:opacity-100">
            4 pages · Open PDF
          </span>
        </a>
      </div>
    </section>
  );
}
