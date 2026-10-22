"use client"
import React, { useState, useEffect } from "react";

interface NavItem {
  id: string;
  label: string;
}

const NAV_ITEMS: NavItem[] = [
  { id: "how-it-works", label: "How it works" },
  { id: "workspace", label: "Workspace" },
  { id: "availability", label: "Availability" },
  { id: "geography", label: "Geography" },
  { id: "pricing-display", label: "Pricing display" },
  { id: "diagnostics", label: "Diagnostics" },
  { id: "firms", label: "Firms" },
  { id: "faq", label: "FAQ" },
] as const;

export default function AvailabilityOnThisPageNav() {
  const [activeId, setActiveId] = useState<string>("faq");

  // Intersection Observer to highlight active link as user scrolls
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200;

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

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string,
  ) => {
    e.preventDefault();
    setActiveId(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <nav
      aria-label="On this page navigation"
      className="sticky top-0 z-40 w-full bg-white border-b border-black/10 py-4 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-start overflow-x-auto no-scrollbar gap-6 sm:gap-8">
        {/* Label Prefix */}
        <span className="text-[10px] font-bold tracking-widest text-[#9CA3AF] uppercase font-mono shrink-0">
          ON THIS PAGE
        </span>

        {/* Navigation Items */}
        <div className="flex items-center gap-6 sm:gap-8 shrink-0">
          {NAV_ITEMS.map((item) => {
            const isActive = item.id === activeId;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => scrollToSection(e, item.id)}
                className={`text-xs sm:text-sm transition-all duration-200 whitespace-nowrap ${
                  isActive
                    ? "font-bold text-[#111827]"
                    : "font-normal text-[#565D67] hover:text-[#111827]"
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
