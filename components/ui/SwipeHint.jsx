// Shown above wide tables (nutrition, allergens) on phones and tablets: their item column stays put
// and the number columns scroll sideways, which isn't obvious without a hint.
export default function SwipeHint() {
  return (
    <p className="mb-2 flex items-center gap-1.5 text-xs font-medium text-ink/60 lg:hidden">
      <span aria-hidden="true">↔</span> Swipe the table sideways to see every column
    </p>
  );
}
