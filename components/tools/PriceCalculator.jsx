"use client";

import { useState } from "react";
import ItemPicker from "./ItemPicker";
import useSelection from "./useSelection";
import MobileBar from "./MobileBar";
import { combos } from "@/data/combos";
import { formatCalories, formatPrice } from "@/data/menu";

const round = (n) => Math.round(n * 100) / 100;

export default function PriceCalculator() {
  const { quantities, setQuantities, setQty, removeLine, reset, selected, itemCount, itemsById } = useSelection({ withCustom: true });
  const [taxRate, setTaxRate] = useState("");
  const [people, setPeople] = useState(1);

  const subtotal = round(selected.reduce((sum, item) => sum + item.price * item.qty, 0));
  const rate = Math.min(Math.max(parseFloat(taxRate) || 0, 0), 20);
  const tax = round((subtotal * rate) / 100);
  const total = round(subtotal + tax);
  // Items without listed calories add nothing here (the total is labeled approximate)
  const calories = selected.reduce(
    (sum, item) => sum + (item.calories ? ((item.calories.min + item.calories.max) / 2) * item.qty : 0),
    0
  );

  // Find official meals whose components are all in the selection and cost less than buying separately.
  // A combo whose meal or parts left the menu (or lost their price) is skipped.
  const priced = (id) => typeof itemsById[id]?.price === "number";
  const savings = combos
    .filter(({ comboId, components }) => priced(comboId) && Object.keys(components).every(priced))
    .filter(({ components }) => Object.entries(components).every(([id, qty]) => (quantities[id] || 0) >= qty))
    .map(({ comboId, components }) => {
      const separateCost = Object.entries(components).reduce((sum, [id, qty]) => sum + itemsById[id].price * qty, 0);
      return { combo: itemsById[comboId], components, saving: round(separateCost - itemsById[comboId].price) };
    })
    .filter(({ saving }) => saving > 0)
    .sort((a, b) => b.saving - a.saving);

  const applyCombo = ({ combo, components }) =>
    setQuantities((prev) => {
      const next = { ...prev };
      Object.entries(components).forEach(([id, qty]) => {
        next[id] -= qty;
        if (next[id] <= 0) delete next[id];
      });
      next[combo.id] = (next[combo.id] || 0) + 1;
      return next;
    });

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[1.5fr_1fr]">
      <ItemPicker
        quantities={quantities}
        onChange={setQty}
        renderMeta={(item) => formatPrice(item.price)}
        include={(item) => typeof item.price === "number"}
      />

      <aside id="deal-summary" className="min-w-0 scroll-mt-20 rounded-3xl bg-brand-navy p-6 text-white shadow-2xl ring-1 ring-white/15 lg:sticky lg:top-20" aria-live="polite">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-xl font-bold text-white">Your custom deal</h2>
          {itemCount > 0 && (
            <button type="button" onClick={reset} className="text-sm font-semibold text-brand-yellow hover:underline">
              Reset
            </button>
          )}
        </div>

        {selected.length > 0 ? (
          <ul className="mt-4 max-h-60 space-y-2 overflow-y-auto">
            {selected.map((item) => (
              <li key={item.key} className="flex items-start justify-between gap-3 text-sm">
                <span className="text-white/85">
                  <span className="font-bold text-brand-yellow">{item.qty}×</span> {item.name}
                  {item.custom && (
                    <span className="mt-0.5 block text-xs text-white/55">
                      Customized{item.details.length ? `: ${item.details.join(", ")}` : ""}
                    </span>
                  )}
                </span>
                <span className="flex shrink-0 items-center gap-2">
                  <span className="font-semibold tabular-nums">{formatPrice(item.price * item.qty)}</span>
                  <button
                    type="button"
                    onClick={() => removeLine(item)}
                    className="grid size-6 place-items-center rounded-full bg-white/10 text-xs hover:bg-brand-red"
                    aria-label={`Remove ${item.name}`}
                  >
                    ✕
                  </button>
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-4 rounded-2xl bg-white/5 p-4 text-sm text-white/70">
            Add items with the <strong className="text-white">+</strong> button to build your deal.
          </p>
        )}

        {savings.map((offer) => (
          <div key={offer.combo.id} className="mt-4 rounded-2xl bg-emerald-500/15 p-4 ring-1 ring-emerald-400/40">
            <p className="text-sm text-white">
              💡 You could save <strong className="text-emerald-300">{formatPrice(offer.saving)}</strong> with the{" "}
              <strong>{offer.combo.name}</strong> ({formatPrice(offer.combo.price)}).
            </p>
            <button
              type="button"
              onClick={() => applyCombo(offer)}
              className="mt-2 text-sm font-semibold text-emerald-300 hover:underline"
            >
              Swap to this meal →
            </button>
          </div>
        ))}

        <div className="mt-6 grid grid-cols-2 gap-3 border-t border-white/10 pt-4">
          <label className="text-xs text-white/70">
            Sales tax (%)
            <input
              type="number"
              inputMode="decimal"
              min="0"
              max="20"
              step="0.1"
              value={taxRate}
              onChange={(e) => setTaxRate(e.target.value)}
              placeholder="0"
              className="mt-1 w-full rounded-xl border border-white/15 bg-white/10 px-3 py-2 text-base text-white outline-none focus:border-brand-yellow"
            />
          </label>
          <label className="text-xs text-white/70">
            Split between
            <select
              value={people}
              onChange={(e) => setPeople(Number(e.target.value))}
              className="mt-1 w-full rounded-xl border border-white/15 bg-white/10 px-3 py-2 text-base text-white outline-none focus:border-brand-yellow"
            >
              {Array.from({ length: 10 }, (_, i) => i + 1).map((n) => (
                <option key={n} value={n} className="text-ink">
                  {n} {n === 1 ? "person" : "people"}
                </option>
              ))}
            </select>
          </label>
        </div>

        <dl className="mt-5 space-y-2 text-sm">
          <div className="flex justify-between">
            <dt className="text-white/70">Subtotal</dt>
            <dd className="tabular-nums">{formatPrice(subtotal)}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-white/70">Tax ({rate}%)</dt>
            <dd className="tabular-nums">{formatPrice(tax)}</dd>
          </div>
          <div className="flex items-end justify-between border-t border-white/10 pt-3">
            <dt className="font-semibold">Total</dt>
            <dd className="font-display text-4xl font-extrabold text-brand-yellow tabular-nums">{formatPrice(total)}</dd>
          </div>
          {people > 1 && (
            <div className="flex justify-between">
              <dt className="text-white/70">Per person</dt>
              <dd className="font-semibold tabular-nums">{formatPrice(round(total / people))}</dd>
            </div>
          )}
          {itemCount > 0 && (
            <div className="flex justify-between">
              <dt className="text-white/70">Approx. calories</dt>
              <dd className="tabular-nums">{formatCalories([Math.round(calories), Math.round(calories)])}</dd>
            </div>
          )}
        </dl>

        <p className="mt-6 text-xs text-white/50">
          Prices come from one Zaxby&apos;s store&apos;s online menu and vary by location. Items added here use base prices; customized items from an item page include the options you picked.
        </p>
      </aside>

      {itemCount > 0 && <MobileBar label="Deal total" value={formatPrice(total)} target="#deal-summary" />}
    </div>
  );
}
