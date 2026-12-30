"use client";

import { useState } from "react";
import Image from "next/image";
import QtyStepper from "./QtyStepper";
import { categories } from "@/data/menu";

// Category filter + search + item list with quantity steppers. Shared by both calculators.
// `include(item)` hides items the calculator can't use (e.g. no calories listed).
export default function ItemPicker({ quantities, onChange, renderMeta, include = () => true }) {
  const [activeCategory, setActiveCategory] = useState("all");
  const [query, setQuery] = useState("");

  const search = query.trim().toLowerCase();
  // One item can sit in several categories; in the "All" view each item is listed once (first category).
  const shown = new Set();
  const visibleCategories = categories
    .filter((category) => activeCategory === "all" || category.id === activeCategory)
    .map((category) => ({
      ...category,
      items: category.items.filter((item) => {
        if (!include(item) || (search && !item.name.toLowerCase().includes(search))) return false;
        if (activeCategory !== "all") return true;
        if (shown.has(item.id)) return false;
        shown.add(item.id);
        return true;
      }),
    }))
    .filter((category) => category.items.length);

  const chipClass = (active) =>
    `shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition ${
      active ? "bg-brand-navy text-white" : "bg-cream text-brand-navy hover:bg-brand-yellow/30"
    }`;

  return (
    // min-w-0 stops the chip row from stretching the grid column
    <div className="min-w-0 rounded-3xl bg-white p-4 shadow-sm ring-1 ring-black/5 sm:p-6">
      <label className="relative block">
        <span className="sr-only">Search menu items</span>
        <svg className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-ink/40" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
          <path fillRule="evenodd" d="M9 3.5a5.5 5.5 0 100 11 5.5 5.5 0 000-11zM2 9a7 7 0 1112.45 4.39l3.08 3.08a.75.75 0 11-1.06 1.06l-3.08-3.08A7 7 0 012 9z" clipRule="evenodd" />
        </svg>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search items, e.g. fingerz, shake, zalad"
          className="w-full rounded-full border border-black/10 bg-cream/50 py-3 pl-12 pr-4 text-sm outline-none focus:border-brand-red focus:ring-2 focus:ring-brand-red/20"
        />
      </label>

      <div className="-mx-4 mt-4 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:-mx-6 sm:px-6 [&::-webkit-scrollbar]:hidden">
        <button type="button" className={chipClass(activeCategory === "all")} onClick={() => setActiveCategory("all")}>
          All
        </button>
        {categories.map((category) => (
          <button
            key={category.id}
            type="button"
            className={chipClass(activeCategory === category.id)}
            onClick={() => setActiveCategory(category.id)}
          >
            {category.shortName}
          </button>
        ))}
      </div>

      <div className="mt-4 max-h-[36rem] space-y-6 overflow-y-auto pr-1">
        {visibleCategories.length === 0 && (
          <p className="py-10 text-center text-ink/60">No items match &ldquo;{query}&rdquo;.</p>
        )}
        {visibleCategories.map((category) => (
          <div key={category.id}>
            <h2 className="sticky top-0 z-10 bg-white py-2 font-display text-sm font-bold uppercase tracking-wider text-brand-red">
              {category.name}
            </h2>
            <ul className="divide-y divide-black/5">
              {category.items.map((item) => {
                const qty = quantities[item.id] || 0;
                return (
                  <li key={item.id} className={`flex items-center gap-3 rounded-xl px-2 py-2.5 ${qty ? "bg-brand-yellow/10" : ""}`}>
                    <Image src={item.image} alt={item.name} width={60} height={40} className="h-10 w-[3.75rem] shrink-0 rounded-lg bg-cream object-contain" />
                    <div className="min-w-0 flex-1">
                      <p className="line-clamp-2 font-medium leading-snug text-brand-navy">{item.name}</p>
                      <p className="text-xs text-ink/60">{renderMeta(item)}</p>
                    </div>
                    <QtyStepper value={qty} label={item.name} onChange={(next) => onChange(item.id, next)} />
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
