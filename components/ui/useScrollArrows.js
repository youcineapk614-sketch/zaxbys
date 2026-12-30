"use client";

import { useEffect, useState } from "react";

// Tracks a horizontal scroller's position for prev/next arrows and a progress bar.
export default function useScrollArrows(ref) {
  const [state, setState] = useState({ atStart: true, atEnd: false, progress: 0 });

  useEffect(() => {
    const el = ref.current;
    const update = () => {
      const max = el.scrollWidth - el.clientWidth;
      setState({
        atStart: el.scrollLeft <= 4,
        atEnd: el.scrollLeft >= max - 4,
        progress: max > 0 ? el.scrollLeft / max : 1,
      });
    };
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [ref]);

  const scroll = (direction) =>
    ref.current.scrollBy({ left: direction * ref.current.clientWidth * 0.8, behavior: "smooth" });

  return { ...state, scroll };
}
