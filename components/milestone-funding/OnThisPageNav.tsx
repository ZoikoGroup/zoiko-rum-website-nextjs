"use client";

import React, { useState, useEffect } from "react";

const NAV_ITEMS = [
  { label: "Clarity", id: "clarity" },
  { label: "Meaning", id: "meaning" },
  { label: "How it works", id: "flow" },
  { label: "Workspace", id: "funding" },
  { label: "Perspectives", id: "payout" },
  { label: "Changes", id: "holds" },
  { label: "Failures", id: "refunds" },
  { label: "Records", id: "records" },
  { label: "FAQ", id: "faq" },
] as const;

export default function OnThisPageNav() {
  const [activeSection, setActiveSection] = useState<string>("clarity");

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200;

      for (const item of NAV_ITEMS) {
        const element = document.getElementById(item.id);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(item.id);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <nav className="w-full bg-[#FFFFFF] border-b border-gray-200/80 px-6 md:px-12 lg:px-20 py-4 overflow-x-auto">
      <div className="max-w-7xl mx-auto flex items-center space-x-8 whitespace-nowrap">
        <span className="text-xs font-mono font-bold tracking-widest text-gray-400 uppercase select-none">
          ON THIS PAGE
        </span>

        <div className="flex items-center space-x-6">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`text-xs md:text-sm font-semibold transition-colors cursor-pointer pb-1 border-b-2 ${
                  isActive
                    ? "text-[#0E2430] border-[#0B6657]"
                    : "text-gray-500 border-transparent hover:text-[#0E2430]"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
