// Placeholder shown after a click to a page that hasn't loaded yet (components/layout/NavigationProgress.jsx).
// Same navy header and layout as the real pages, so the switch to the real page looks seamless.
// Only ever seen in the browser after a click: crawlers and first visits get the full page HTML.

const Bar = ({ className = "" }) => <div className={`rounded-full motion-safe:animate-pulse ${className}`} />;

function CardRow() {
  return (
    <div className="flex gap-4 overflow-hidden">
      {Array.from({ length: 5 }, (_, i) => (
        <div key={i} className="w-40 shrink-0 overflow-hidden rounded-2xl bg-white ring-1 ring-black/5 sm:w-48">
          <div className="aspect-[3/2] bg-cream motion-safe:animate-pulse" />
          <div className="space-y-2 p-3">
            <Bar className="h-3.5 w-4/5 bg-ink/10" />
            <Bar className="h-4 w-1/3 bg-brand-red/15" />
          </div>
        </div>
      ))}
    </div>
  );
}

// Guide pages (/drinks-menu, /catering-menu, …): header, a few paragraphs, a row of menu cards
export function ContentPageSkeleton() {
  return (
    <div role="status" aria-label="Loading page">
      <section className="bg-brand-navy pb-14 pt-10">
        <div className="mx-auto max-w-7xl space-y-5 px-4 sm:px-6">
          <Bar className="h-3.5 w-40 bg-white/15" />
          <Bar className="h-6 w-44 bg-white/10" />
          <Bar className="h-10 w-full max-w-2xl bg-white/20 sm:h-12" />
          <Bar className="h-4 w-full max-w-xl bg-white/10" />
        </div>
      </section>
      <div className="mx-auto max-w-4xl space-y-3 px-4 py-10 sm:px-6">
        <Bar className="h-7 w-2/3 bg-ink/10" />
        <Bar className="h-4 w-full bg-ink/5" />
        <Bar className="h-4 w-full bg-ink/5" />
        <Bar className="h-4 w-4/5 bg-ink/5" />
      </div>
      <div className="mx-auto max-w-7xl px-4 pb-16 sm:px-6">
        <CardRow />
      </div>
    </div>
  );
}

// Item pages (/drinks-menu/handcrafted-lemonade): picture + name + price/calories, then the option steps
export function ItemPageSkeleton() {
  return (
    <div role="status" aria-label="Loading page">
      <section className="bg-brand-navy pb-14 pt-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Bar className="h-3.5 w-56 bg-white/15" />
          <div className="mt-8 grid items-center gap-10 lg:grid-cols-[1fr_1.1fr]">
            <div className="order-last aspect-[3/2] rounded-[2rem] bg-white/10 motion-safe:animate-pulse lg:order-first" />
            <div className="space-y-4">
              <Bar className="h-6 w-44 bg-white/10" />
              <Bar className="h-11 w-full max-w-md bg-white/20" />
              <Bar className="h-4 w-full max-w-lg bg-white/10" />
              <Bar className="h-4 w-4/5 max-w-lg bg-white/10" />
              <div className="grid max-w-lg grid-cols-2 gap-3 pt-3">
                <div className="h-16 rounded-2xl bg-white/10 motion-safe:animate-pulse" />
                <div className="h-16 rounded-2xl bg-white/10 motion-safe:animate-pulse" />
              </div>
            </div>
          </div>
        </div>
      </section>
      <div className="mx-auto max-w-5xl space-y-4 px-4 py-12 sm:px-6">
        <Bar className="h-7 w-1/2 bg-ink/10" />
        {Array.from({ length: 2 }, (_, i) => (
          <div key={i} className="rounded-2xl bg-white p-5 ring-1 ring-black/5">
            <Bar className="h-5 w-48 bg-ink/10" />
            <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
              {Array.from({ length: 4 }, (_, j) => (
                <div key={j} className="h-16 rounded-xl bg-cream motion-safe:animate-pulse" />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
