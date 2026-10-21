"use client";

import React, { useState, useEffect } from "react";

const NAV_ITEMS = [
  { label: "Meaning", id: "meaning" },
  { label: "Flow", id: "flow" },
  { label: "Funding", id: "funding" },
  { label: "Acceptance", id: "acceptance" },
  { label: "Payout", id: "payout" },
  { label: "Holds", id: "holds" },
  { label: "Refunds", id: "refunds" },
  { label: "Fees", id: "fees" },
  { label: "Professionals", id: "professionals" },
  { label: "Records", id: "records" },
  { label: "FAQ", id: "faq" },
] as const;

export default function OnThisPageNav() {
  const [activeSection, setActiveSection] = useState<string>("faq");

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 120;

      for (let i = NAV_ITEMS.length - 1; i >= 0; i--) {
        const item = NAV_ITEMS[i];
        const element = document.getElementById(item.id);
        if (element) {
          const top = element.offsetTop;
          if (scrollPosition >= top) {
            setActiveSection(item.id);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string,
  ) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
      setActiveSection(id);
    }
  };

  return (
    <div className="sticky top-0 z-40 w-full bg-[#FFFFFF] border-y border-gray-200/80 px-6 md:px-12 lg:px-20 py-4">
      <div className="max-w-7xl w-full mx-auto flex items-center overflow-x-auto no-scrollbar whitespace-nowrap">
        {/* Label Prefix */}
        <span className="text-xs font-semibold tracking-widest text-gray-400 uppercase mr-8 shrink-0 select-none">
          ON THIS PAGE
        </span>

        {/* Navigation Links */}
        <nav className="flex items-center space-x-6 sm:space-x-8 text-xs sm:text-sm font-medium">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => scrollToSection(e, item.id)}
                className={`transition-colors cursor-pointer shrink-0 ${
                  isActive
                    ? "text-[#0E2430] font-bold"
                    : "text-gray-500 hover:text-[#0E2430]"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
