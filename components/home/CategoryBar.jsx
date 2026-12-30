"use client";

import { useEffect, useRef, useState } from "react";
import ScrollArrow from "@/components/ui/ScrollArrow";
import useScrollArrows from "@/components/ui/useScrollArrows";

// Sticky category bar: links to the menu sections and highlights the one in view.
// Only this bar hydrates; the sections themselves are server-rendered siblings.
// `categories` carry precomputed <img> props (see CategoryNav) so no next/image runs here.
// Top of the "active band" (navbar + this bar), matching the observer's rootMargin below.
const BAND_TOP = 180;

export default function CategoryBar({ categories }) {
  const [activeId, setActiveId] = useState(null);
  const scrollerRef = useRef(null);
  // Section a chip click is scrolling to: while set, the observer doesn't move the highlight
  // through every section the page passes on the way.
  const jumpRef = useRef(null);
  const settleRef = useRef(null);
  const { atStart, atEnd, scroll } = useScrollArrows(scrollerRef);

  useEffect(() => {
    const sections = categories
      .map((category) => document.getElementById(category.id))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        if (jumpRef.current) return;
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length) setActiveId(visible[0].target.id);
      },
      // Active band sits just below the navbar + category bar
      { rootMargin: `-${BAND_TOP}px 0px -55% 0px` }
    );

    sections.forEach((section) => observer.observe(section));

    // When a jump's scroll stops (or the user scrolls it somewhere else), highlight the section
    // that is actually under the bar.
    const onScroll = () => {
      if (!jumpRef.current) return;
      clearTimeout(settleRef.current);
      settleRef.current = setTimeout(() => {
        jumpRef.current = null;
        const current = sections.find((s) => {
          const r = s.getBoundingClientRect();
          return r.top <= BAND_TOP + 8 && r.bottom > BAND_TOP + 8;
        });
        if (current) setActiveId(current.id);
      }, 160);
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      clearTimeout(settleRef.current);
    };
  }, [categories]);

  // Chip click: scroll with JS instead of the browser's #anchor jump, so a second click while the
  // first scroll is still running goes to the new section (the anchor jump stopped at the first one).
  // The href stays, so the links work without JS too.
  const jumpTo = (event, id) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const section = document.getElementById(id);
    if (!section) return;
    event.preventDefault();
    // Real heights first (globals.css .cv-off), or the target is measured against 700px estimates
    document.documentElement.classList.add("cv-off");
    jumpRef.current = id;
    setActiveId(id);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    section.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    if (location.hash !== `#${id}`) history.pushState(history.state, "", `#${id}`);
    // A jump that doesn't scroll at all (already there) still needs releasing
    clearTimeout(settleRef.current);
    settleRef.current = setTimeout(() => {
      jumpRef.current = null;
    }, 1500);
  };

  // Keep the active chip visible inside the horizontal scroller
  useEffect(() => {
    if (!activeId || !scrollerRef.current) return;
    const chip = scrollerRef.current.querySelector(`[data-id="${activeId}"]`);
    if (!chip) return;
    const scroller = scrollerRef.current;
    const left = chip.offsetLeft - scroller.clientWidth / 2 + chip.clientWidth / 2;
    scroller.scrollTo({ left, behavior: "smooth" });
  }, [activeId]);

  const arrowClass = "absolute top-1/2 hidden size-9 -translate-y-1/2 md:grid";

  return (
    <nav
      aria-label="Menu categories"
      className="sticky top-16 z-40 mt-6 border-y border-black/5 bg-white/95 backdrop-blur"
    >
      <div className="relative mx-auto max-w-7xl md:px-10">
        <ScrollArrow direction="prev" onClick={() => scroll(-1)} disabled={atStart} label="Scroll categories left" className={`${arrowClass} left-1 sm:left-2`} />
        <div
          ref={scrollerRef}
          className="flex snap-x scroll-px-4 gap-2 overflow-x-auto px-4 py-3 [scrollbar-width:none] sm:scroll-px-6 sm:gap-4 sm:px-6 md:scroll-px-2 md:px-2 [&::-webkit-scrollbar]:hidden"
        >
          {categories.map((category) => {
            const active = category.id === activeId;
            return (
              <a
                key={category.id}
                href={`#${category.id}`}
                data-id={category.id}
                onClick={(event) => jumpTo(event, category.id)}
                aria-current={active ? "true" : undefined}
                className="group flex w-20 shrink-0 snap-start flex-col items-center gap-1.5 text-center"
              >
                <span
                  className={`relative size-14 overflow-hidden rounded-full ring-2 ring-offset-2 transition sm:size-16 ${
                    active ? "ring-brand-red" : "ring-transparent group-hover:ring-brand-yellow"
                  }`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text -- alt is in imgProps */}
                  <img {...category.imgProps} />
                </span>
                <span
                  className={`line-clamp-2 text-xs font-semibold leading-tight ${
                    active ? "text-brand-red" : "text-brand-navy"
                  }`}
                >
                  {category.shortName}
                </span>
              </a>
            );
          })}
        </div>
        <ScrollArrow direction="next" onClick={() => scroll(1)} disabled={atEnd} label="Scroll categories right" className={`${arrowClass} right-1 sm:right-2`} />
      </div>
    </nav>
  );
}
