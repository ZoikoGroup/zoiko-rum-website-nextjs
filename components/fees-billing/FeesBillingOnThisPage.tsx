"use client";

import { useEffect, useState } from "react";

const MONO = "font-[family-name:var(--font-geist-mono)]";

const ITEMS = [
  { id: "pricing", label: "Pricing vs fees" },
  { id: "disclosure", label: "Disclosure" },
  { id: "estimate", label: "Estimate vs final" },
  { id: "records", label: "Records" },
  { id: "attribution", label: "Attribution" },
  { id: "taxes", label: "Taxes" },
  { id: "journey", label: "Journey" },
  { id: "professionals", label: "Professionals" },
  { id: "enterprise", label: "Enterprise" },
  { id: "adjustments", label: "Adjustments" },
  { id: "faq", label: "FAQ" },
] as const;

export default function FeesBillingOnThisPage() {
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
      className="sticky top-16 z-40 border-y border-[#e2ddd3] bg-white/[0.94] backdrop-blur-[6px] sm:top-20 lg:top-24 lg:px-12"
    >
      <div className="no-scrollbar mx-auto flex min-h-[52px] max-w-[1344px] items-center overflow-x-auto py-1 pl-5 lg:gap-1 lg:px-8">
        <span
          className={`${MONO} shrink-0 whitespace-nowrap pr-[10px] text-[11px] uppercase leading-[17px] tracking-[1.1px] text-[#6b717a]`}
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
