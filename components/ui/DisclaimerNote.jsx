import Link from "next/link";

export default function DisclaimerNote() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6">
      <aside className="-mt-8 relative z-10 flex flex-col gap-2 rounded-2xl border-l-4 border-brand-yellow bg-white px-5 py-4 text-sm text-ink/75 shadow-lg ring-1 ring-black/5 sm:flex-row sm:items-center sm:justify-between">
        <p>
          <strong className="text-brand-navy">Note:</strong> We are not affiliated with Zaxby&apos;s.
          Prices come from one Zaxby&apos;s store and may vary by location.
        </p>
        <Link
          href="/disclaimer"
          className="shrink-0 font-semibold text-brand-red hover:underline"
        >
          Read full disclaimer →
        </Link>
      </aside>
    </div>
  );
}
