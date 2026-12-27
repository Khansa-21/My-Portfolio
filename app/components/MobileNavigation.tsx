"use client";

import { useRef } from "react";
import { Menu } from "lucide-react";

type MobileNavigationProps = {
  items: ReadonlyArray<{ label: string; href: string }>;
};

export default function MobileNavigation({ items }: MobileNavigationProps) {
  const detailsRef = useRef<HTMLDetailsElement>(null);

  return (
    <details ref={detailsRef} className="mobile-nav relative lg:hidden">
      <summary
        aria-label="Toggle site navigation"
        className="flex h-9 cursor-pointer list-none items-center gap-2 border border-[#D9AE5A]/50 px-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#F0CE86] [&::-webkit-details-marker]:hidden"
      >
        <Menu size={16} aria-hidden="true" />
        <span className="hidden sm:inline">Menu</span>
      </summary>

      <nav
        aria-label="Mobile navigation"
        className="mobile-nav-panel absolute right-0 top-full z-50 mt-3 max-h-[calc(100dvh-6rem)] w-56 overflow-y-auto border border-[#D9AE5A]/35 bg-[#1A0C1E] p-3 shadow-2xl"
      >
        {items.map(({ label, href }) => (
          <a
            key={label}
            href={href}
            onClick={() => {
              if (detailsRef.current) detailsRef.current.open = false;
            }}
            className="nav-link block px-3 py-3"
          >
            {label}
          </a>
        ))}
      </nav>
    </details>
  );
}
