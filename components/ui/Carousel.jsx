import { Children } from "react";
import CarouselControls from "./CarouselControls";

// Horizontal scroll-snap carousel. Desktop: one row with arrows (4–5 visible).
// Mobile: swipe, 2 cards + a peek of the third, progress bar. No autoplay.
// Server component: only the arrows and progress bar (CarouselControls) hydrate.
export default function Carousel({ id, label, children }) {
  const trackId = `${id}-track`;

  return (
    <div className="relative" role="region" aria-roledescription="carousel" aria-label={label}>
      <ul
        id={trackId}
        tabIndex={0}
        className="-mx-4 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 pb-2 outline-none [scrollbar-width:none] sm:-mx-6 sm:scroll-px-6 sm:gap-4 sm:px-6 lg:mx-0 lg:scroll-px-0 lg:px-0 [&::-webkit-scrollbar]:hidden"
      >
        {Children.map(children, (child) => (
          <li className="w-[38%] shrink-0 snap-start sm:w-[30%] lg:w-[calc((100%-3rem)/4)] xl:w-[calc((100%-4rem)/5)]">
            {child}
          </li>
        ))}
      </ul>

      <CarouselControls trackId={trackId} />
    </div>
  );
}
