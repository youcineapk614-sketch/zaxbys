import Link from "next/link";

// Our own logo (public/brand, made from "ZaxbyMenu Chicken Swoosh Logo.png") — not the official Zaxby's logo.
// `light`: the version with white "Zaxby" lettering, for the navy navbar and footer.
// The file is already sized for the 44px-high slot (96px tall for sharp screens), so no image optimizer.
export default function Logo({ light = false }) {
  return (
    <Link href="/" className="flex shrink-0 items-center" aria-label="Zaxby's Menu home">
      {/* eslint-disable-next-line @next/next/no-img-element -- pre-sized logo, see above */}
      <img
        src={light ? "/brand/logo-light.webp" : "/brand/logo.webp"}
        alt="ZaxbyMenu"
        width={435}
        height={96}
        decoding="async"
        className="h-10 w-auto sm:h-11"
      />
    </Link>
  );
}
