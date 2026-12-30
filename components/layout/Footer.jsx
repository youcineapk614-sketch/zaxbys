import Link from "next/link";
import Logo from "./Logo";
import SocialIcon from "./SocialIcon";
import { footerColumns, site, socials } from "@/data/site";

export default function Footer() {
  const year = new Date(site.lastUpdated).getFullYear();

  return (
    <footer className="bg-brand-navy text-white/80 print:hidden">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-[1.3fr_3fr]">
          <div className="space-y-4">
            <Logo light />
            <p className="max-w-sm text-sm leading-relaxed">{site.description}</p>
            {/* Placeholder links ("#") stay hidden until real profiles are added in data/site.js */}
            <ul className="flex flex-wrap gap-2">
              {socials.filter((s) => s.href !== "#").map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    aria-label={`Zaxby's Menu on ${s.label}`}
                    title={s.label}
                    className="grid size-10 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-brand-red focus-visible:bg-brand-red"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <SocialIcon name={s.label} />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {footerColumns.map((col) => (
              <div key={col.title}>
                <h2 className="mb-4 font-display text-sm font-bold uppercase tracking-wider text-brand-yellow">
                  {col.title}
                </h2>
                <ul className="space-y-2">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link href={link.href} className="text-sm hover:text-white hover:underline">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 text-xs leading-relaxed text-white/60">
          <p className="mb-2">{site.disclaimer}</p>
          <p>
            © {year} {site.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
