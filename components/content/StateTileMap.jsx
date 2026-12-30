"use client";

import { useState } from "react";
import { states } from "@/data/locations";

// Tile-grid map of the US: one square per state, colored by how many Zaxby's restaurants it has.
// Tap a state to see its details below the map.

const tier = (state) => {
  if (state.status === "coming") return "coming";
  if (state.status === "none") return "none";
  if (state.count >= 100) return "large";
  if (state.count >= 30) return "medium";
  return "small";
};

const tierStyles = {
  large: "bg-brand-red text-white",
  medium: "bg-brand-navy text-white",
  small: "bg-brand-yellow text-brand-navy",
  coming: "bg-white text-brand-navy border-2 border-dashed border-brand-navy",
  none: "bg-black/5 text-ink/65",
};

const legend = [
  { tier: "large", label: "100+ restaurants" },
  { tier: "medium", label: "30–99" },
  { tier: "small", label: "Under 30" },
  { tier: "coming", label: "Coming soon" },
  { tier: "none", label: "None yet" },
];

function statusLine(state) {
  if (state.status === "coming") return "Coming soon — no restaurants open yet";
  if (state.status === "none") return "No Zaxby's restaurants yet";
  if (state.count) return `About ${state.count} restaurants (${state.share} of all Zaxby's)`;
  return "Has Zaxby's restaurants (smaller presence)";
}

export default function StateTileMap({ heading, intro }) {
  const [selected, setSelected] = useState("GA");
  const current = states.find((s) => s.code === selected);
  const openCount = states.filter((s) => s.status === "open").length;

  return (
    <div>
      {heading && <h2 className="mb-2 text-2xl font-extrabold sm:text-3xl">{heading}</h2>}
      {intro && <p className="mb-5 leading-relaxed text-ink/80">{intro}</p>}

      <div className="rounded-3xl bg-white p-3 shadow-sm ring-1 ring-black/5 sm:p-6">
        <div
          className="grid grid-cols-11 gap-1 sm:gap-1.5"
          role="group"
          aria-label={`Map of Zaxby's locations: ${openCount} states with restaurants`}
        >
          {states.map((state) => {
            const active = state.code === selected;
            return (
              <button
                key={state.code}
                type="button"
                onClick={() => setSelected(state.code)}
                aria-pressed={active}
                aria-label={`${state.code} (${state.name}): ${statusLine(state)}`}
                style={{ gridColumn: state.col + 1, gridRow: state.row + 1 }}
                className={`flex aspect-square flex-col items-center justify-center rounded-md font-display leading-none transition hover:scale-105 sm:rounded-lg ${
                  tierStyles[tier(state)]
                } ${active ? "ring-2 ring-brand-yellow ring-offset-2" : ""}`}
              >
                <span className="text-[10px] font-extrabold sm:text-sm">{state.code}</span>
                {state.count && <span className="mt-0.5 hidden text-[10px] font-semibold opacity-90 sm:block">{state.count}</span>}
              </button>
            );
          })}
        </div>

        <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-xs text-ink/75">
          {legend.map((item) => (
            <li key={item.tier} className="flex items-center gap-1.5">
              <span className={`inline-block size-3.5 rounded ${tierStyles[item.tier]}`} aria-hidden="true" />
              {item.label}
            </li>
          ))}
        </ul>

        <div className="mt-5 rounded-2xl bg-cream p-4 sm:p-5" aria-live="polite">
          <p className="text-xs font-bold uppercase tracking-[0.15em] text-brand-red">Selected state</p>
          <p className="mt-1 font-display text-xl font-bold text-brand-navy">{current.name}</p>
          <p className="mt-1 text-sm font-semibold text-ink/80">{statusLine(current)}</p>
          {current.hours && (
            <p className="mt-1 text-sm text-ink/75">
              <strong className="text-brand-navy">Typical hours:</strong> {current.hours}
            </p>
          )}
          {current.note && <p className="mt-1 text-sm text-ink/75">{current.note}</p>}
        </div>
      </div>
      <p className="mt-3 text-xs text-ink/65">Tap any state for details. Based on approximate 2026 location data.</p>
    </div>
  );
}
