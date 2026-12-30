"use client";

import { useState } from "react";
import Link from "next/link";
import SwipeHint from "@/components/ui/SwipeHint";

// Allergen table for every item with "hide items that contain..." filters.
// rows: [{ slug, name, href, category, basis, a: "ynso-…" }] where each letter is one allergen:
// y = contains, s = some versions/choices, n = not listed, - = no data.

const cellStyle = {
  y: ["Yes", "bg-brand-red text-white"],
  s: ["Some", "bg-amber-100 text-amber-900"],
  n: ["No", "bg-emerald-50 text-emerald-800"],
  "-": ["?", "bg-black/5 text-ink/50"],
};

export default function AllergenFilter({ rows, allergens }) {
  const [avoid, setAvoid] = useState([]);
  const toggle = (i) => setAvoid((prev) => (prev.includes(i) ? prev.filter((x) => x !== i) : [...prev, i]));

  // An avoided allergen hides items that contain it, may contain it, or have no data
  const visible = rows.filter((row) => avoid.every((i) => row.a[i] === "n"));

  return (
    <div>
      <fieldset className="rounded-2xl bg-cream p-4">
        <legend className="sr-only">Hide items that contain</legend>
        <p className="mb-3 font-display font-bold text-brand-navy">Hide items that contain:</p>
        <div className="flex flex-wrap gap-2">
          {allergens.map((label, i) => (
            <button
              key={label}
              type="button"
              aria-pressed={avoid.includes(i)}
              onClick={() => toggle(i)}
              className={`rounded-full border-2 px-3 py-1 text-sm font-semibold transition ${
                avoid.includes(i) ? "border-brand-red bg-brand-red text-white" : "border-black/10 bg-white text-brand-navy hover:border-brand-yellow"
              }`}
            >
              {label}
            </button>
          ))}
          {avoid.length > 0 && (
            <button type="button" onClick={() => setAvoid([])} className="px-2 text-sm font-semibold text-brand-red hover:underline">
              Clear
            </button>
          )}
        </div>
        <p className="mt-3 text-sm text-ink/70" aria-live="polite">
          Showing {visible.length} of {rows.length} items.
          {avoid.length > 0 && " Items that may contain it, or that Zaxby's guide doesn't list, are hidden too."}
        </p>
      </fieldset>

      <div className="mt-4">
        <SwipeHint />
      </div>
      <div className="overflow-x-auto rounded-2xl bg-white shadow-sm ring-1 ring-black/5">
        <table className="w-full min-w-[44rem] text-left text-sm">
          <thead className="bg-brand-navy text-white">
            <tr>
              <th scope="col" className="sticky left-0 bg-brand-navy px-3 py-3 font-semibold">Item</th>
              {allergens.map((label) => (
                <th key={label} scope="col" className="px-1.5 py-3 text-center text-xs font-semibold">{label}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-black/5">
            {visible.map((row) => (
              <tr key={row.slug}>
                <th scope="row" className="sticky left-0 bg-white px-3 py-2 font-medium">
                  <Link href={row.href} className="text-brand-navy hover:text-brand-red">{row.name}</Link>
                  <span className="block text-xs font-normal text-ink/55">
                    {row.category}
                    {row.review
                      ? " · guide data looks incomplete, ask your store"
                      : row.basis === "parts"
                        ? " · listed by part"
                        : !row.basis && " · not in nutrition guide"}
                  </span>
                </th>
                {[...row.a].map((code, i) => (
                  <td key={allergens[i]} className="px-1 py-2 text-center">
                    <span className={`inline-block min-w-9 rounded-full px-1.5 py-0.5 text-[11px] font-bold ${cellStyle[code][1]}`}>
                      {cellStyle[code][0]}
                    </span>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
