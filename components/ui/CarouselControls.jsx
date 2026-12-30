"use client";

import { useMemo } from "react";
import ScrollArrow from "./ScrollArrow";
import useScrollArrows from "./useScrollArrows";

// Arrows + progress bar for a server-rendered Carousel track, found by id.
export default function CarouselControls({ trackId }) {
  // Read lazily: the track exists by the time effects and click handlers run.
  const trackRef = useMemo(
    () => ({
      get current() {
        return document.getElementById(trackId);
      },
    }),
    [trackId]
  );
  const { atStart, atEnd, progress, scroll } = useScrollArrows(trackRef);
  const arrowClass = "absolute top-[38%] hidden size-11 -translate-y-1/2 lg:grid";

  return (
    <>
      <ScrollArrow direction="prev" onClick={() => scroll(-1)} disabled={atStart} label="Previous items" className={`${arrowClass} -left-5`} />
      <ScrollArrow direction="next" onClick={() => scroll(1)} disabled={atEnd} label="Next items" className={`${arrowClass} -right-5`} />

      {/* Progress bar (mobile/tablet) */}
      {!(atStart && atEnd) && (
        <div className="mx-auto mt-3 h-1 w-24 overflow-hidden rounded-full bg-black/10 lg:hidden" aria-hidden="true">
          <div className="h-full rounded-full bg-brand-red transition-[width]" style={{ width: `${Math.max(progress * 100, 15)}%` }} />
        </div>
      )}
    </>
  );
}
