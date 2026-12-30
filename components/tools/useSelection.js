"use client";

import { useEffect, useState } from "react";
import { allItems } from "@/data/menu";
import { takeForCalculator } from "@/lib/calculatorHandoff";

const itemsById = Object.fromEntries(allItems.map((item) => [item.id, item]));

// Shared calculator state: { [itemId]: quantity } plus the selected items as a list.
// `withCustom` also picks up customized items sent from an item page ("Add to Price Calculator"):
// each is its own line with the price of the chosen options, kept apart from the plain quantities.
export default function useSelection({ withCustom = false } = {}) {
  const [quantities, setQuantities] = useState({});
  const [custom, setCustom] = useState([]);

  useEffect(() => {
    if (!withCustom) return;
    const lines = takeForCalculator()
      .filter((line) => itemsById[line?.id] && typeof line.price === "number" && line.price > 0 && line.price < 1000)
      .map((line, i) => ({
        ...itemsById[line.id],
        key: `custom-${Date.now()}-${i}`,
        custom: true,
        price: line.price,
        details: Array.isArray(line.details) ? line.details.filter((d) => typeof d === "string").slice(0, 30) : [],
        qty: 1,
      }));
    // Reading sessionStorage can only happen after mount, so this state update belongs in the effect
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (lines.length) setCustom((prev) => [...prev, ...lines]);
  }, [withCustom]);

  const setQty = (id, qty) =>
    setQuantities((prev) => {
      const next = { ...prev };
      if (qty > 0) next[id] = Math.min(qty, 99);
      else delete next[id];
      return next;
    });

  const removeLine = (line) => (line.custom ? setCustom((prev) => prev.filter((l) => l.key !== line.key)) : setQty(line.id, 0));

  const reset = () => {
    setQuantities({});
    setCustom([]);
  };

  const selected = [...Object.entries(quantities).map(([id, qty]) => ({ ...itemsById[id], key: id, qty })), ...custom];
  const itemCount = selected.reduce((sum, item) => sum + item.qty, 0);

  return { quantities, setQuantities, setQty, removeLine, reset, selected, itemCount, itemsById };
}
