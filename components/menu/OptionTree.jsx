"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { menuImageBase } from "@/menu.config.mjs";
import { saveForCalculator } from "@/lib/calculatorHandoff";

// The item's customization tree as one flat, numbered list of steps. Nothing is hidden or nested:
// when a choice brings its own steps (e.g. "Fried" -> "Pick first dressing"), those steps appear
// right after it with a small "for Fried" tag, and disappear when the choice changes.
// Options are picture cards (Zaxby's own option photos) so it is obvious what each choice is;
// a step whose options have no photos falls back to compact chips. A summary at the end lists
// everything currently picked. Starts from the brand's defaults. Receives only this item's tree.

const money = (n) => `$${n.toFixed(2)}`;
const LONG_LIST = 8; // steps with more options show the first few and a "+N more" tile
const SHORT_COUNT = 6;

// What choosing an option does to the item's price:
//   { kind: "set", value }  replaces the price (an "absolute" price, e.g. 5 Fingerz = $13.19)
//   { kind: "add", value }  adds to it (an "addon", e.g. Large Fries +$0.30)
// The export's price_type is not reliable in both directions: some meal upgrades are marked
// "absolute" although they are upcharges (a $1.00 handcrafted lemonade inside a $11.79 plate), and
// some full prices are marked "addon" ("Sandwich Only" $7.09, the Honey Chipotle plate's $12.79).
// So when the item has a price, the size decides: half the item's price or more replaces it,
// anything smaller is added. Checked against every item's size prices in the export.
function optionCharge(option, basePrice) {
  if (typeof option.price !== "number" || option.price <= 0) return null;
  const replaces = basePrice ? option.price >= basePrice * 0.5 : option.priceType !== "addon";
  return { kind: replaces ? "set" : "add", value: option.price };
}

// Label on an option. "display_price" carries a price from a nested choice when price is null, and
// Go Big shows its group cost; both are hints only, the nested choices carry the real charge.
// A zero or missing price shows nothing (never "$0.00").
function optionPrice(option, group, basePrice) {
  const charge = optionCharge(option, basePrice);
  if (charge) return charge.kind === "add" ? `+${money(charge.value)}` : money(charge.value);
  if (typeof option.displayPrice === "number" && option.displayPrice > 0)
    return option.displayPriceType === "addon" ? `+${money(option.displayPrice)}` : money(option.displayPrice);
  if (group.goBig?.cost > 0 && /go big/i.test(option.name)) return `+${money(group.goBig.cost)}`;
  return null;
}

function groupRule(group) {
  if (group.choice === "multi") {
    if (group.max && group.min) return group.min === group.max ? `Pick ${group.max}` : `Pick ${group.min}–${group.max}`;
    if (group.max) return `Pick up to ${group.max}`;
    return "Pick any (optional)";
  }
  return group.required === false ? "Pick 1 (optional)" : "Pick 1";
}

const heatDot = { MILD: "bg-emerald-500", MEDIUM: "bg-amber-500", HOT: "bg-red-600" };
const heatName = (heat) => heat.charAt(0) + heat.slice(1).toLowerCase();

const initialSelection = (group) => {
  const defaults = group.options.flatMap((option, i) => (option.default && !option.unavailable ? [i] : []));
  return group.choice === "single" ? defaults.slice(0, 1) : defaults;
};

const caloriesText = (calories) =>
  !calories ? null : calories.min === calories.max ? `${calories.min.toLocaleString("en-US")} cal` : `${calories.min.toLocaleString("en-US")}–${calories.max.toLocaleString("en-US")} cal`;

const photo = (image) => `${menuImageBase}/${image}`;

// Zaxby's health warning on an option (the importer turns its "Nutrition Alert" step into `alert`)
const alertLabels = { "HIGH SUGAR": "High sugar" };
const alertLabel = (alert) => alertLabels[alert] || alert.charAt(0) + alert.slice(1).toLowerCase();

function AlertBadge({ alert, inverted }) {
  return (
    <span
      className={`inline-flex w-fit shrink-0 items-center gap-1 whitespace-nowrap rounded-full px-1.5 py-px text-[10px] font-bold ${
        inverted ? "bg-white/20 text-white" : "bg-brand-navy text-white"
      }`}
    >
      <span aria-hidden="true">▲</span>
      {alertLabel(alert)}
    </span>
  );
}

function Check() {
  return (
    <span aria-hidden="true" className="grid size-5 place-items-center rounded-full bg-brand-red text-[11px] font-bold text-white shadow">
      ✓
    </span>
  );
}

// Picture card: small photo on the left, name, heat, price and calories on the right
function OptionCard({ option, price, selected, single, disabled, onToggle }) {
  const calories = caloriesText(option.calories);
  return (
    <button
      type="button"
      role={single ? "radio" : "checkbox"}
      aria-checked={selected}
      disabled={disabled}
      onClick={onToggle}
      className={`flex min-h-16 items-center gap-2 rounded-xl border-2 bg-white p-1.5 text-left transition ${
        selected ? "border-brand-red bg-brand-red/5 shadow-sm" : "border-black/10 hover:border-brand-yellow"
      } ${disabled ? "cursor-not-allowed opacity-45" : ""}`}
    >
      <span className="relative size-12 shrink-0 overflow-hidden rounded-lg bg-cream sm:size-14">
        {/* Fixed 56px (not fill + sizes): a 1x/2x srcset instead of every width, on every option card */}
        {option.image && <Image src={photo(option.image)} alt={option.name} width={56} height={56} className="absolute inset-0 h-full w-full object-cover" />}
        {selected && <span className="absolute right-0.5 top-0.5"><Check /></span>}
      </span>
      <span className="flex min-w-0 flex-col gap-0.5">
        <span className={`line-clamp-2 text-[13px] font-semibold leading-snug text-brand-navy sm:text-sm ${option.unavailable ? "line-through" : ""}`}>
          {option.name}
        </span>
        {option.alert && <AlertBadge alert={option.alert} />}
        {(price || calories || option.heat) && (
          <span className="flex flex-wrap items-center gap-x-1.5 text-[11px] sm:text-xs">
            {option.heat && (
              <span className="inline-flex items-center gap-1 font-semibold text-ink/70">
                <span className={`size-1.5 rounded-full ${heatDot[option.heat] || "bg-ink/40"}`} />
                {heatName(option.heat)}
              </span>
            )}
            {price && <span className="font-bold tabular-nums text-brand-red">{price}</span>}
            {calories && <span className="text-ink/55">{calories}</span>}
          </span>
        )}
      </span>
    </button>
  );
}

// Compact chip, for steps without photos (e.g. a single fixed sauce, or "No ice")
function OptionChip({ option, price, selected, single, disabled, onToggle }) {
  const calories = caloriesText(option.calories);
  return (
    <button
      type="button"
      role={single ? "radio" : "checkbox"}
      aria-checked={selected}
      disabled={disabled}
      onClick={onToggle}
      className={`inline-flex max-w-full items-center gap-1.5 rounded-full border-2 px-3 py-1.5 text-left text-sm transition ${
        selected ? "border-brand-red bg-brand-red text-white" : "border-black/10 bg-white text-brand-navy hover:border-brand-yellow"
      } ${disabled ? "cursor-not-allowed opacity-45" : ""}`}
    >
      {selected && <span aria-hidden="true" className="text-xs">✓</span>}
      {option.heat && <span className={`size-2 shrink-0 rounded-full ${heatDot[option.heat] || "bg-ink/40"}`} />}
      <span className={`font-medium ${option.unavailable ? "line-through" : ""}`}>{option.name}</span>
      {option.alert && <AlertBadge alert={option.alert} inverted={selected} />}
      {option.heat && <span className="sr-only">({heatName(option.heat)} heat)</span>}
      {price && <span className={`font-bold tabular-nums ${selected ? "text-white" : "text-brand-red"}`}>{price}</span>}
      {calories && <span className={`text-xs ${selected ? "text-white/80" : "text-ink/55"}`}>{calories}</span>}
    </button>
  );
}

function Step({ number, group, forOption, selected, basePrice, onChange }) {
  const [showAll, setShowAll] = useState(false);
  const single = group.choice !== "multi";
  const atMax = !single && group.max && selected.length >= group.max;
  const withPhotos = group.options.some((o) => o.image);
  const Option = withPhotos ? OptionCard : OptionChip;

  const toggle = (index) => {
    if (selected.includes(index)) {
      if (group.required && single) return;
      onChange(selected.filter((i) => i !== index));
    } else if (single) onChange([index]);
    else if (!atMax) onChange([...selected, index]);
  };

  const long = group.options.length > LONG_LIST;
  const indexes = group.options.map((_, i) => i);
  // A shortened list still shows any chosen option
  // Photo grids show one fewer so the "+N more" tile completes the row (2 columns on phones)
  const count = withPhotos ? SHORT_COUNT - 1 : SHORT_COUNT;
  const shown = long && !showAll ? indexes.filter((i) => i < count || selected.includes(i)) : indexes;
  const moreLabel = showAll ? "Show fewer" : `+${group.options.length - shown.length} more`;
  const picked = selected.map((i) => group.options[i]?.name).filter(Boolean);

  return (
    <li className="rounded-2xl bg-white p-3 shadow-sm ring-1 ring-black/5 sm:p-5">
      <div className="flex items-start gap-3">
        <span className="grid size-7 shrink-0 place-items-center rounded-full bg-brand-navy font-display text-sm font-extrabold text-white">
          {number}
        </span>
        <div className="min-w-0 flex-1">
          <p className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <span className="font-display text-base font-bold text-brand-navy">{group.name}</span>
            {forOption && (
              <span className="rounded-full bg-brand-yellow/30 px-2 py-0.5 text-[11px] font-semibold text-brand-navy">for {forOption}</span>
            )}
            <span className="text-xs font-semibold uppercase tracking-wide text-ink/50">{groupRule(group)}</span>
          </p>
          {group.description && <p className="mt-1 text-sm text-ink/60">{group.description}</p>}
          {group.goBig?.cost > 0 && <p className="mt-1 text-xs font-semibold text-brand-red">Go Big available: +{money(group.goBig.cost)}</p>}
          <p className="mt-1 text-sm text-ink/70">
            <span className="font-semibold text-brand-navy">Your pick:</span> {picked.length ? picked.join(", ") : "nothing yet"}
          </p>
        </div>
      </div>

      <div
        role={single ? "radiogroup" : "group"}
        aria-label={group.name}
        className={withPhotos ? "mt-3 grid grid-cols-1 gap-2 min-[360px]:grid-cols-2 sm:grid-cols-3 lg:grid-cols-4" : "mt-3 flex flex-wrap gap-2"}
      >
        {shown.map((i) => (
          <Option
            key={`${group.options[i].name}-${i}`}
            option={group.options[i]}
            price={optionPrice(group.options[i], group, basePrice)}
            selected={selected.includes(i)}
            single={single}
            disabled={group.options[i].unavailable || (atMax && !selected.includes(i))}
            onToggle={() => toggle(i)}
          />
        ))}
        {long && (
          <button
            type="button"
            onClick={() => setShowAll((v) => !v)}
            className={
              withPhotos
                ? "grid min-h-16 place-items-center rounded-xl border-2 border-dashed border-brand-red/40 p-2 text-center text-sm font-bold text-brand-red hover:bg-brand-red/5"
                : "px-2 text-sm font-semibold text-brand-red hover:underline"
            }
          >
            {moreLabel}
          </button>
        )}
      </div>
      {group.options.some((o) => o.alert === "HIGH SUGAR") && (
        <p className="mt-3 rounded-lg bg-cream px-3 py-2 text-xs leading-relaxed text-ink/70">
          <span className="font-bold text-brand-navy">▲ High sugar:</span> Zaxby&apos;s marks drinks whose added sugar is at or above the daily
          limit of 50 g for a 2,000-calorie diet. Over time, a lot of added sugar can raise the risk of type 2 diabetes, weight gain and tooth decay.
        </p>
      )}
    </li>
  );
}

export default function OptionTree({ groups, basePrice, itemSlug, itemName }) {
  // Selections by step path, e.g. "0" (first step) or "0.2.1" (step 1 under option 2 of step 0)
  const [selections, setSelections] = useState({});

  // Walk the tree along the current choices and list every step that applies, in order
  const steps = [];
  const collect = (list, prefix, forOption) => {
    list.forEach((group, gi) => {
      const key = prefix ? `${prefix}.${gi}` : `${gi}`;
      const selected = selections[key] ?? initialSelection(group);
      steps.push({ key, group, forOption, selected });
      for (const oi of selected) {
        const option = group.options[oi];
        if (option?.groups?.length) collect(option.groups, `${key}.${oi}`, option.name);
      }
    });
  };
  collect(groups, "", null);

  // Everything currently picked, for the summary (skips steps with a single fixed option)
  const picks = steps.flatMap((step) =>
    step.group.options.length < 2 ? [] : step.selected.map((i) => ({ key: `${step.key}:${i}`, step: step.group.name, option: step.group.options[i] }))
  ).filter((p) => p.option);

  // Price: start from the item's price, let a chosen "absolute" option replace it (the deepest one
  // wins, since nested steps come after their parent), then add every chosen add-on.
  let base = typeof basePrice === "number" ? basePrice : null;
  let baseLabel = "Item price";
  const extras = [];
  for (const step of steps) {
    for (const i of step.selected) {
      const option = step.group.options[i];
      const charge = option && optionCharge(option, basePrice);
      if (!charge) continue;
      if (charge.kind === "set") {
        base = charge.value;
        // A one-option step is no choice (e.g. a bundle's own price line): keep "Item price"
        const names = [step.forOption, option.name].filter(Boolean);
        baseLabel =
          step.group.options.length < 2
            ? "Item price"
            : (names.length === 2 && names[0].toLowerCase() === names[1].toLowerCase() ? names.slice(1) : names).join(", ");
      } else extras.push({ key: `${step.key}:${i}`, name: option.name, step: step.group.name, value: charge.value });
    }
  }
  const total = base == null ? null : Math.round((base + extras.reduce((sum, e) => sum + e.value, 0)) * 100) / 100;

  const [added, setAdded] = useState(false);
  const addToCalculator = () => {
    saveForCalculator({ id: itemSlug, name: itemName, price: total, details: picks.map((p) => p.option.name) });
    setAdded(true);
  };

  return (
    <div>
      <ol className="space-y-2 sm:space-y-3">
        {steps.map((step, i) => (
          <Step
            key={step.key}
            number={i + 1}
            group={step.group}
            forOption={step.forOption}
            selected={step.selected}
            basePrice={basePrice}
            onChange={(next) => setSelections((prev) => ({ ...prev, [step.key]: next }))}
          />
        ))}
      </ol>

      <div className="mt-3 rounded-2xl bg-brand-navy p-4 text-white sm:p-5" aria-live="polite">
        <p className="font-display text-base font-bold">Your order so far</p>
        {picks.length > 0 && (
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            {picks.map((p) => (
              <li key={p.key} className="flex items-center gap-2.5">
                <span className="relative size-10 shrink-0 overflow-hidden rounded-lg bg-white/10">
                  {p.option.image && <Image src={photo(p.option.image)} alt={p.option.name} width={40} height={40} className="absolute inset-0 h-full w-full object-cover" />}
                </span>
                <span className="min-w-0 text-sm leading-tight">
                  <span className="block text-[11px] uppercase tracking-wide text-white/60">{p.step}</span>
                  <span className="font-semibold">{p.option.name}</span>
                </span>
              </li>
            ))}
          </ul>
        )}

        {total != null ? (
          <>
            <dl className="mt-4 space-y-1 border-t border-white/15 pt-3 text-sm">
              <div className="flex justify-between gap-3">
                <dt className="text-white/70">{baseLabel}</dt>
                <dd className="tabular-nums">{money(base)}</dd>
              </div>
              {extras.map((e) => (
                <div key={e.key} className="flex justify-between gap-3">
                  <dt className="text-white/70">
                    {e.name} {e.step !== e.name && <span className="text-white/45">· {e.step}</span>}
                  </dt>
                  <dd className="tabular-nums">+{money(e.value)}</dd>
                </div>
              ))}
              <div className="flex items-end justify-between gap-3 border-t border-white/15 pt-2">
                <dt className="font-semibold">Estimated total</dt>
                <dd className="font-display text-3xl font-extrabold tabular-nums text-brand-yellow">{money(total)}</dd>
              </div>
            </dl>
            <p className="mt-2 text-xs text-white/55">Before tax, using the prices on Zaxby&apos;s online menu for one store. Your restaurant&apos;s price may differ.</p>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <Link
                href="/price-calculator"
                onClick={addToCalculator}
                className="rounded-full bg-brand-yellow px-5 py-2.5 text-sm font-bold text-brand-navy hover:bg-white"
              >
                {added ? "Added! Opening calculator…" : "Add to Price Calculator"}
              </Link>
              <span className="text-xs text-white/60">Combine it with other items, add tax and split the bill.</span>
            </div>
          </>
        ) : (
          <p className="mt-3 text-sm text-white/70">Zaxby&apos;s menu doesn&apos;t list a price for this item, so we can&apos;t total it.</p>
        )}
      </div>
    </div>
  );
}
