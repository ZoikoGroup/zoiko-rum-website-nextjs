"use client";

import { useEffect, useState } from "react";

const NAV_ITEMS = [
  { label: "Signals", id: "signals" },
  { label: "Context", id: "context" },
  { label: "Record", id: "record" },
  { label: "Reviews", id: "reviews" },
  { label: "Owner preview", id: "owner-preview" },
  { label: "Firms", id: "firms" },
  { label: "Corrections", id: "corrections" },
  { label: "FAQ", id: "faq" },
] as const;

export default function TrustProfileNav() {
  const [activeId, setActiveId] = useState<string>("signals");

  useEffect(() => {
    const onScroll = () => {
      const position = window.scrollY + 140;
      for (let i = NAV_ITEMS.length - 1; i >= 0; i -= 1) {
        const item = NAV_ITEMS[i];
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= position) {
          setActiveId(item.id);
          break;
        }
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className="sticky top-0 z-30 w-full border-y border-[#E2DDD3] bg-white/94 backdrop-blur-[6px]">
      <div className="mx-auto flex max-w-[1344px] items-center gap-1 overflow-x-auto px-4 py-1 sm:px-8 lg:px-12 no-scrollbar">
        <span className="mr-2.5 shrink-0 font-mono text-[11px] uppercase tracking-[0.1em] text-[#6B717A]">
          On this page
        </span>
        {NAV_ITEMS.map((item) => {
          const isActive = activeId === item.id;
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={() => setActiveId(item.id)}
              className={`shrink-0 rounded-md px-3 py-2.5 text-[14px] leading-[21.7px] whitespace-nowrap transition-colors ${
                isActive
                  ? "font-semibold text-[#141A21]"
                  : "font-normal text-[#565D67] hover:text-[#141A21]"
              }`}
            >
              {item.label}
            </a>
          );
        })}
      </div>
    </nav>
  );
}
