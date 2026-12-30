"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "./Logo";
import { navLinks } from "@/data/site";

function Chevron({ open }) {
  return (
    <svg
      className={`size-4 transition-transform ${open ? "rotate-180" : ""}`}
      viewBox="0 0 20 20"
      fill="currentColor"
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        d="M5.23 7.21a.75.75 0 011.06.02L10 11.06l3.71-3.83a.75.75 0 111.08 1.04l-4.25 4.39a.75.75 0 01-1.08 0L5.21 8.27a.75.75 0 01.02-1.06z"
        clipRule="evenodd"
      />
    </svg>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const [openDropdown, setOpenDropdown] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileGroup, setMobileGroup] = useState(null);
  const [lastPathname, setLastPathname] = useState(pathname);
  const navRef = useRef(null);

  // Close menus on route change (reset during render, not in an effect)
  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    setOpenDropdown(null);
    setMobileOpen(false);
    setMobileGroup(null);
  }

  // Close on outside click and Escape
  useEffect(() => {
    function onClick(e) {
      if (navRef.current && !navRef.current.contains(e.target)) setOpenDropdown(null);
    }
    function onKey(e) {
      if (e.key === "Escape") {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    }
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  // Lock page scroll while the mobile drawer is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const isActive = (href) => href === pathname;

  // Same-page links (e.g. /#treats on the home page) don't change the pathname, so close menus on click too
  const closeMenus = () => {
    setOpenDropdown(null);
    setMobileOpen(false);
    setMobileGroup(null);
  };

  return (
    <header
      ref={navRef}
      className="sticky top-0 z-50 border-b border-white/10 bg-brand-navy text-white shadow-md print:hidden"
    >
      <nav
        className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6"
        aria-label="Main"
      >
        <Logo light />

        {/* Desktop links */}
        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map((item, index) =>
            item.children ? (
              <li
                key={item.label}
                className="relative"
                onMouseEnter={() => setOpenDropdown(item.label)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <button
                  type="button"
                  className="flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-semibold hover:bg-white/10"
                  aria-expanded={openDropdown === item.label}
                  aria-haspopup="true"
                  onClick={() =>
                    setOpenDropdown(openDropdown === item.label ? null : item.label)
                  }
                >
                  {item.label}
                  <Chevron open={openDropdown === item.label} />
                </button>
                {/* Always in the HTML so crawlers see the links. display:none when closed so it
                    takes no layout space; dropdowns near the right edge align right to stay on screen. */}
                <div
                  className={`absolute top-full pt-2 ${index >= navLinks.length - 3 ? "right-0" : "left-0"} ${
                    openDropdown === item.label ? "block" : "hidden"
                  }`}
                >
                    <ul className="min-w-56 rounded-2xl bg-white p-2 text-ink shadow-xl ring-1 ring-black/5">
                      {item.children.map((child) => (
                        <li key={child.label}>
                          <Link
                            href={child.href}
                            onClick={closeMenus}
                            className={`block rounded-lg px-3 py-2 text-sm font-medium hover:bg-cream hover:text-brand-red ${
                              isActive(child.href) ? "text-brand-red" : ""
                            }`}
                          >
                            {child.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
              </li>
            ) : (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className={`rounded-lg px-3 py-2 text-sm font-semibold hover:bg-white/10 ${
                    isActive(item.href) ? "text-brand-yellow" : ""
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            )
          )}
        </ul>

        {/* Mobile toggle */}
        <button
          type="button"
          className="grid size-10 place-items-center rounded-lg hover:bg-white/10 lg:hidden"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          <svg className="size-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            {mobileOpen ? (
              <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile drawer: always in the HTML, hidden with CSS when closed */}
      <div
        className={`h-[calc(100dvh-4rem)] overflow-y-auto border-t border-white/10 bg-brand-navy px-4 pb-8 lg:hidden ${
          mobileOpen ? "" : "hidden"
        }`}
      >
          <ul className="divide-y divide-white/10">
            {navLinks.map((item) =>
              item.children ? (
                <li key={item.label}>
                  <button
                    type="button"
                    className="flex w-full items-center justify-between py-4 text-base font-semibold"
                    aria-expanded={mobileGroup === item.label}
                    onClick={() =>
                      setMobileGroup(mobileGroup === item.label ? null : item.label)
                    }
                  >
                    {item.label}
                    <Chevron open={mobileGroup === item.label} />
                  </button>
                  <ul className={`mb-3 space-y-1 rounded-2xl bg-white/5 p-2 ${mobileGroup === item.label ? "" : "hidden"}`}>
                      {item.children.map((child) => (
                        <li key={child.label}>
                          <Link
                            href={child.href}
                            onClick={closeMenus}
                            className="block rounded-lg px-3 py-2 text-sm text-white/90 hover:bg-white/10 hover:text-brand-yellow"
                          >
                            {child.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                </li>
              ) : (
                <li key={item.label}>
                  <Link href={item.href} onClick={closeMenus} className="block py-4 text-base font-semibold">
                    {item.label}
                  </Link>
                </li>
              )
            )}
          </ul>
        </div>
    </header>
  );
}
