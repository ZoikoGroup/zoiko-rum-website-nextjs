"use client";

import React, { useState, useEffect } from "react";

export default function OnThisPageNavigation() {
  const [activeId, setActiveId] = useState<string>("faq");

  const navItems = [
    { id: "categories", label: "Categories" },
    { id: "category-detail", label: "Category detail" },
    { id: "registry", label: "Registry" },
    { id: "handoff", label: "Handoff" },
    { id: "jurisdiction", label: "Jurisdiction" },
    { id: "need-help", label: "Need help?" },
    { id: "faq", label: "FAQ" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200;

      for (const item of navItems) {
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

  const scrollToSection = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string,
  ) => {
    e.preventDefault();
    setActiveId(id);

    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    } else {
      // Fallback anchor navigation if element is on another page
      if (typeof window !== "undefined") {
        window.history.pushState(null, "", `#${id}`);
      }
    }
  };

  return (
    <nav
      aria-label="On this page navigation"
      className="w-full bg-[#FFFFFF] border-y border-[#E6E2D8] py-3.5 px-6 md:px-12 sticky top-0 z-40 backdrop-blur-md bg-opacity-90 font-sans antialiased"
    >
      <div className="max-w-7xl mx-auto flex items-center gap-6 sm:gap-8 overflow-x-auto no-scrollbar scroll-smooth">
        {/* On This Page Label */}
        <div className="flex items-center gap-2 flex-shrink-0">
          <span className="font-mono text-[10px] text-[#777777] font-semibold uppercase tracking-[0.2em] whitespace-nowrap">
            ON THIS PAGE
          </span>
        </div>

        {/* Vertical Divider */}
        <div className="w-[1px] h-3.5 bg-[#E6E2D8] flex-shrink-0 hidden sm:block" />

        {/* Navigation Links */}
        <ul className="flex items-center gap-6 sm:gap-8 flex-shrink-0">
          {navItems.map((item) => {
            const isActive = activeId === item.id;

            return (
              <li key={item.id} className="flex-shrink-0">
                <a
                  href={`#${item.id}`}
                  onClick={(e) => scrollToSection(e, item.id)}
                  className={`text-xs sm:text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
                    isActive
                      ? "text-[#1A1A1A] font-bold border-b-2 border-[#0A6660] pb-1"
                      : "text-[#555555] hover:text-[#0A6660]"
                  }`}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
