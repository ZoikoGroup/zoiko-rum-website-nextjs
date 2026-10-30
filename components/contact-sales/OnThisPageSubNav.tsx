"use client";

import React, { useState, useEffect } from "react";

interface NavLink {
  id: string;
  label: string;
}

const NAV_LINKS: NavLink[] = [
  { id: "choose-your-path", label: "Choose your path" },
  { id: "sales-inquiry", label: "Sales inquiry" },
  { id: "what-happens-next", label: "What happens next" },
  { id: "evidence", label: "Evidence" },
  { id: "not-sales", label: "Not Sales?" },
  { id: "faq", label: "FAQ" },
];

export default function OnThisPageSubNav() {
  const [activeId, setActiveId] = useState<string>("faq");

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 120;

      for (const link of NAV_LINKS) {
        const element = document.getElementById(link.id);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;

          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveId(link.id);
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
      const elementPosition =
        element.getBoundingClientRect().top + window.pageYOffset;
      window.scrollTo({
        top: elementPosition - offset,
        behavior: "smooth",
      });
    }
  };

  return (
    <nav
      id="on-this-page-subnav"
      className="sticky top-0 z-40 w-full bg-[#FFFFFF] border-y border-black/10 py-3.5 px-4 md:px-8 lg:px-12 antialiased select-none"
      aria-label="On this page navigation"
    >
      <div className="max-w-7xl mx-auto flex items-center gap-6 sm:gap-8 overflow-x-auto no-scrollbar whitespace-nowrap text-xs font-mono">
        {/* Label */}
        <span className="text-gray-400 font-semibold tracking-widest uppercase shrink-0">
          ON THIS PAGE
        </span>

        {/* Links Stack */}
        <div className="flex items-center gap-6 sm:gap-8 grow">
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id;

            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => scrollToSection(e, link.id)}
                className={`transition-colors py-0.5 cursor-pointer shrink-0 ${
                  isActive
                    ? "font-bold text-[#111827]"
                    : "font-normal text-gray-500 hover:text-[#111827]"
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
