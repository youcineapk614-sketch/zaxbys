"use client";

export default function QtyStepper({ value, onChange, label }) {
  const buttonClass =
    "grid size-8 place-items-center rounded-full text-lg font-bold transition disabled:opacity-30";

  return (
    <div className="flex items-center gap-1.5" role="group" aria-label={`Quantity for ${label}`}>
      <button
        type="button"
        className={`${buttonClass} bg-cream text-brand-navy hover:bg-brand-yellow/40`}
        onClick={() => onChange(value - 1)}
        disabled={value === 0}
        aria-label={`Remove one ${label}`}
      >
        −
      </button>
      <span className="w-6 text-center font-bold tabular-nums text-brand-navy" aria-live="polite">
        {value}
      </span>
      <button
        type="button"
        className={`${buttonClass} bg-brand-red text-white hover:bg-brand-red-dark`}
        onClick={() => onChange(value + 1)}
        disabled={value >= 99}
        aria-label={`Add one ${label}`}
      >
        +
      </button>
    </div>
  );
}
