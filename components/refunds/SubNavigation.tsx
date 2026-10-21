"use client"
import React, { useState, useEffect } from "react";

interface NavLinkItem {
  label: string;
  id: string;
}

const SUB_NAV_ITEMS: NavLinkItem[] = [
  { label: "Inputs", id: "inputs" },
  { label: "What changes", id: "what-changes" },
  { label: "How it works", id: "how-it-works" },
  { label: "Impact preview", id: "impact-preview" },
  { label: "Request", id: "request" },
  { label: "Refund", id: "refund" },
  { label: "Both sides", id: "both-sides" },
  { label: "Boundaries", id: "boundaries" },
  { label: "Records", id: "records" },
  { label: "FAQ", id: "faq" },
] as const;

export default function SubNavigation(): React.JSX.Element {
  const [activeId, setActiveId] = useState<string>("faq");

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 120;

      for (let i = SUB_NAV_ITEMS.length - 1; i >= 0; i--) {
        const item = SUB_NAV_ITEMS[i];
        const element = document.getElementById(item.id);
        if (element && element.offsetTop <= scrollPosition) {
          setActiveId(item.id);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className="w-full bg-[#FFFFFF] border-y border-black/5 py-3.5 px-4 md:px-8 antialiased">
      <div className="max-w-7xl mx-auto flex items-center gap-6 overflow-x-auto scrollbar-none">
        {/* Kicker Label */}
        <span className="text-[10px] font-bold tracking-widest text-[#9CA3AF] uppercase font-mono shrink-0 select-none">
          ON THIS PAGE
        </span>

        {/* Navigation Links List */}
        <div className="flex items-center gap-6 sm:gap-8 shrink-0">
          {SUB_NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setActiveId(item.id)}
                className={`text-xs sm:text-sm transition-colors whitespace-nowrap ${
                  isActive
                    ? "font-bold text-[#111827]"
                    : "font-normal text-[#6B7280] hover:text-[#111827]"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
