"use client";

import { useEffect, useState } from "react";

const NAV_ITEMS = [
  { id: "direct-answer", label: "Direct answer" },
  { id: "destinations", label: "Destinations" },
  { id: "start-here", label: "Start here" },
  { id: "modes", label: "Modes" },
  { id: "enterprise", label: "Enterprise" },
  { id: "currentness", label: "Currentness" },
  { id: "boundaries", label: "Boundaries" },
  { id: "status-support", label: "Status & support" },
  { id: "faq", label: "FAQ" },
] as const;

export default function DevelopersSubNav() {
  const [activeId, setActiveId] = useState<string>("");

  // Highlight the section currently under the top of the viewport.
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY + 140;
      let current = "";
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= y) current = item.id;
      }
      setActiveId(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      aria-label="On this page"
      className="w-full border-y border-[#E7E4DA] bg-white"
    >
      <div className="mx-auto flex max-w-[1440px] items-center gap-7 overflow-x-auto px-5 py-3.5 [scrollbar-width:none] sm:px-10 lg:px-20">
        <span className="shrink-0 font-mono text-[11px] uppercase tracking-[0.16em] text-[#6B7280]">
          On this page
        </span>
        {NAV_ITEMS.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            aria-current={activeId === item.id ? "location" : undefined}
            className={`shrink-0 whitespace-nowrap text-sm transition-colors ${
              activeId === item.id
                ? "font-semibold text-[#12181D]"
                : "text-[#6B7280] hover:text-[#12181D]"
            }`}
          >
            {item.label}
          </a>
        ))}
      </div>
    </nav>
  );
}
