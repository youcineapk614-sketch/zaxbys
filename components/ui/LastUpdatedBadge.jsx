import { formatDate } from "@/lib/format";

export default function LastUpdatedBadge({ date }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-brand-yellow/40 bg-brand-yellow/15 px-4 py-1.5 text-xs font-semibold text-brand-yellow backdrop-blur-sm">
      <span className="relative flex size-2">
        <span className="absolute inline-flex size-full animate-ping rounded-full bg-brand-yellow opacity-75" />
        <span className="relative inline-flex size-2 rounded-full bg-brand-yellow" />
      </span>
      Last updated: <time dateTime={date}>{formatDate(date)}</time>
    </span>
  );
}
