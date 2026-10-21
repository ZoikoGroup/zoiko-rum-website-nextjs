"use client";

import { useEffect, useState } from "react";

const MONO = "font-[family-name:var(--font-geist-mono)]";

const ITEMS = [
  { id: "separation", label: "Separation" },
  { id: "how-it-works", label: "How it works" },
  { id: "eligibility", label: "Eligibility" },
  { id: "review", label: "Review" },
  { id: "states", label: "States" },
  { id: "professionals", label: "Professionals" },
  { id: "holds", label: "Holds" },
  { id: "enterprise", label: "Enterprise" },
  { id: "records", label: "Records" },
  { id: "faq", label: "FAQ" },
] as const;

// Mobile-only sticky section nav. Hidden from lg up, where the design has none.
export default function ReleasesOnThisPage() {
  const [activeId, setActiveId] = useState<string>("");

  useEffect(() => {
    const sections = ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null
    );

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) setActiveId(visible[0].target.id);
      },
      { rootMargin: "-130px 0px -55% 0px" }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <nav
      aria-label="On this page"
      className="sticky top-16 z-40 border-y border-[#e2ddd3] bg-white/[0.94] backdrop-blur-[6px] sm:top-20 lg:hidden"
    >
      <div className="no-scrollbar flex h-[52px] min-h-[52px] items-center overflow-x-auto">
        <span
          className={`${MONO} shrink-0 whitespace-nowrap pl-5 pr-[10px] text-[11px] uppercase leading-[17px] tracking-[1.1px] text-[#6b717a]`}
        >
          On this page
        </span>
        {ITEMS.map((item) => {
          const active = item.id === activeId;
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              aria-current={active ? "location" : undefined}
              className={`flex min-h-[44px] shrink-0 items-center whitespace-nowrap rounded-lg px-3 text-[14px] leading-[21.7px] ${
                active ? "font-semibold text-[#141a21]" : "text-[#565d67]"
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
