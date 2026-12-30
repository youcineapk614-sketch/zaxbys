"use client";

import { useState } from "react";
import OptionTree from "@/components/menu/OptionTree";

// An item sold on both the regular and the catering menu with different choices (e.g. a Zax Packz
// that comes with Fries on the catering menu): one tab per menu, each with its own option tree.
// Switching tabs starts that menu's options from its defaults.
export default function MenuVersions({ versions, basePrice, itemSlug, itemName }) {
  const [active, setActive] = useState(0);
  const version = versions[active];

  return (
    <div>
      <div role="tablist" aria-label="Which menu are you ordering from?" className="mb-3 inline-flex rounded-full bg-cream p-1 ring-1 ring-black/5">
        {versions.map((v, i) => (
          <button
            key={v.label}
            type="button"
            role="tab"
            aria-selected={i === active}
            onClick={() => setActive(i)}
            className={`rounded-full px-4 py-2 text-sm font-bold transition ${
              i === active ? "bg-brand-navy text-white shadow" : "text-brand-navy hover:bg-white"
            }`}
          >
            {v.label}
          </button>
        ))}
      </div>
      {version.note && <p className="mb-4 text-sm text-ink/70">{version.note}</p>}
      <OptionTree key={active} groups={version.groups} basePrice={basePrice} itemSlug={itemSlug} itemName={itemName} />
    </div>
  );
}
