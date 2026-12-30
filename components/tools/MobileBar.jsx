// Floating total on mobile; jumps to the summary panel.
export default function MobileBar({ label, value, target }) {
  return (
    <a
      href={target}
      className="fixed inset-x-4 bottom-4 z-40 flex items-center justify-between rounded-full bg-brand-red px-6 py-3.5 text-white shadow-xl lg:hidden"
    >
      <span className="text-sm font-semibold">{label}</span>
      <span className="font-display text-lg font-extrabold">{value} ↓</span>
    </a>
  );
}
