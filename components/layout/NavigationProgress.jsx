"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { ContentPageSkeleton, ItemPageSkeleton } from "@/components/ui/PageSkeleton";

// Instant feedback when moving to another page of this site:
// - a thin bar at the top of the screen as soon as a link is clicked;
// - if the page takes longer than ~0.35s (not prefetched, slow network), a skeleton of the page
//   being opened covers the content until it arrives.
// Client-only on purpose: the prerendered HTML stays the full page for crawlers and first visits
// (a loading.js file would put its skeleton first in that HTML and stream the content after it).
export default function NavigationProgress() {
  const pathname = usePathname();
  // The page a navigation started from and where it goes; while we're still on `from`, it's loading.
  const [nav, setNav] = useState({ from: null, to: null, id: 0 });
  const loading = nav.from !== null && nav.from === pathname;
  const finishing = nav.from !== null && nav.from !== pathname;

  useEffect(() => {
    const onClick = (event) => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = event.target.closest?.("a[href]");
      if (!link || (link.target && link.target !== "_self") || link.hasAttribute("download")) return;
      const url = new URL(link.href, location.href);
      // Other sites, and links within this page (#anchors), don't load a page
      if (url.origin !== location.origin || url.pathname === location.pathname) return;
      setNav((n) => ({ from: location.pathname, to: url.pathname, id: n.id + 1 }));
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  if (!loading && !finishing) return null;
  // /drinks-menu/handcrafted-lemonade is an item page; /drinks-menu, /price-calculator are not
  const depth = (nav.to || "").split("/").filter(Boolean).length;
  const Skeleton = depth >= 2 ? ItemPageSkeleton : depth === 1 ? ContentPageSkeleton : null;

  return (
    <>
      <div
        key={nav.id}
        role="progressbar"
        aria-label="Loading page"
        aria-busy={loading}
        className={`pointer-events-none fixed inset-x-0 top-0 z-[100] h-[3px] origin-left bg-brand-yellow ${
          loading ? "nav-progress-run" : "nav-progress-done"
        }`}
      />
      {loading && Skeleton && (
        <div className="nav-skeleton fixed inset-x-0 bottom-0 top-16 z-40 overflow-hidden bg-white">
          <Skeleton />
        </div>
      )}
    </>
  );
}
