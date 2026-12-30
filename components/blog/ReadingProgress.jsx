"use client";

import { useEffect, useRef } from "react";

// Thin bar under the navbar that fills as the reader moves through the article.
// Writes the width straight to the DOM (no React state), so scrolling never re-renders the page.
export default function ReadingProgress({ targetId }) {
  const bar = useRef(null);

  useEffect(() => {
    const target = document.getElementById(targetId);
    if (!target) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const { top, height } = target.getBoundingClientRect();
      const total = height - window.innerHeight;
      const done = total > 0 ? Math.min(1, Math.max(0, -top / total)) : 1;
      if (bar.current) bar.current.style.transform = `scaleX(${done})`;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [targetId]);

  return (
    <div className="pointer-events-none fixed inset-x-0 top-16 z-40 h-1 print:hidden" aria-hidden="true">
      <div ref={bar} className="h-full origin-left scale-x-0 bg-brand-yellow" />
    </div>
  );
}
