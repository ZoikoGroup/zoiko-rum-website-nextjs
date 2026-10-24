"use client";

import React, { useState, useEffect } from "react";

interface NavItem {
  id: string;
  label: string;
}

const NAV_ITEMS: NavItem[] = [
  { id: "what-it-covers", label: "What it covers" },
  { id: "report-flow", label: "Report flow" },
  { id: "privacy-fairness", label: "Privacy & fairness" },
  { id: "after-you-submit", label: "After you submit" },
  { id: "other-routes", label: "Other routes" },
  { id: "enterprise", label: "Enterprise" },
  { id: "faq", label: "FAQ" },
] as const;

export default function SubNavigationHeader() {
  const [activeId, setActiveId] = useState<string>("faq");

  // Smooth scroll to element and set active state
  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string,
  ) => {
    e.preventDefault();
    setActiveId(id);

    const targetElement = document.getElementById(id);
    if (targetElement) {
      targetElement.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
      // Update browser hash without page reload
      window.history.pushState(null, "", `#${id}`);
    }
  };

  // ScrollSpy observer to automatically update active state on scroll
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 120;

      for (const item of NAV_ITEMS) {
        const element = document.getElementById(item.id);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;

          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveId(item.id);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      aria-label="On this page navigation"
      className="w-full bg-[#FFFFFF] border-b border-black/10 py-3.5 px-4 md:px-8 lg:px-12 transition-all antialiased"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-start overflow-x-auto no-scrollbar scroll-smooth gap-6 sm:gap-8">
        {/* Label Tag */}
        <span className="text-[11px] font-mono font-semibold tracking-widest text-[#6B7280] uppercase shrink-0">
          ON THIS PAGE
        </span>

        {/* Navigation Items Link Bar */}
        <div className="flex items-center gap-6 sm:gap-8 shrink-0">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;

            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleNavClick(e, item.id)}
                className={`text-xs sm:text-sm font-normal whitespace-nowrap transition-colors cursor-pointer ${
                  isActive
                    ? "font-bold text-[#111827]"
                    : "text-[#6B7280] hover:text-[#111827]"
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
