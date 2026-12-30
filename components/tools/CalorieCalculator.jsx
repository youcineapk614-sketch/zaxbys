"use client";

import ItemPicker from "./ItemPicker";
import useSelection from "./useSelection";
import MobileBar from "./MobileBar";
import { calorieRange, formatCalories } from "@/data/menu";

const DAILY_CALORIES = 2000;

export default function CalorieCalculator() {
  const { quantities, setQty, reset, selected, itemCount } = useSelection();

  const totalMin = selected.reduce((sum, item) => sum + item.calories.min * item.qty, 0);
  const totalMax = selected.reduce((sum, item) => sum + item.calories.max * item.qty, 0);
  const average = (totalMin + totalMax) / 2;
  const dailyPercent = Math.round((average / DAILY_CALORIES) * 100);
  const barColor = dailyPercent > 100 ? "bg-brand-red" : dailyPercent > 50 ? "bg-brand-yellow" : "bg-emerald-500";

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[1.5fr_1fr]">
      <ItemPicker
        quantities={quantities}
        onChange={setQty}
        renderMeta={(item) => formatCalories(item.calories)}
        include={(item) => Boolean(calorieRange(item.calories))}
      />

      <aside id="calorie-summary" className="min-w-0 scroll-mt-20 rounded-3xl bg-brand-navy p-6 text-white shadow-2xl ring-1 ring-white/15 lg:sticky lg:top-20" aria-live="polite">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-xl font-bold text-white">Your meal</h2>
          {itemCount > 0 && (
            <button type="button" onClick={reset} className="text-sm font-semibold text-brand-yellow hover:underline">
              Reset
            </button>
          )}
        </div>

        <p className="mt-6 text-sm uppercase tracking-wider text-white/60">Total calories</p>
        <p className="font-display text-5xl font-extrabold text-brand-yellow tabular-nums">
          {totalMin === totalMax ? totalMin.toLocaleString() : `${totalMin.toLocaleString()}–${totalMax.toLocaleString()}`}
        </p>
        <p className="mt-1 text-sm text-white/60">
          {itemCount} item{itemCount === 1 ? "" : "s"} selected
        </p>

        <div className="mt-6">
          <div className="flex justify-between text-sm">
            <span className="text-white/75">Of a 2,000-calorie day</span>
            <span className="font-bold">{dailyPercent}%</span>
          </div>
          <div className="mt-2 h-3 overflow-hidden rounded-full bg-white/10">
            <div className={`h-full rounded-full transition-all ${barColor}`} style={{ width: `${Math.min(dailyPercent, 100)}%` }} />
          </div>
        </div>

        {selected.length > 0 ? (
          <ul className="mt-6 max-h-72 space-y-2 overflow-y-auto border-t border-white/10 pt-4">
            {selected.map((item) => (
              <li key={item.id} className="flex items-start justify-between gap-3 text-sm">
                <span className="text-white/85">
                  <span className="font-bold text-brand-yellow">{item.qty}×</span> {item.name}
                </span>
                <span className="flex shrink-0 items-center gap-2">
                  <span className="whitespace-nowrap text-white/60">
                    {formatCalories([item.calories.min * item.qty, item.calories.max * item.qty])}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQty(item.id, 0)}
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
          <p className="mt-6 rounded-2xl bg-white/5 p-4 text-sm text-white/70">
            Add items from the menu with the <strong className="text-white">+</strong> button to see your total.
          </p>
        )}

        <p className="mt-6 text-xs text-white/50">
          Values are approximate. Ranges depend on size, sauce, and flavor choices. Items without listed calories are left out.
        </p>
      </aside>

      {itemCount > 0 && <MobileBar label="Total" value={`${Math.round(average).toLocaleString()} cal`} target="#calorie-summary" />}
    </div>
  );
}
