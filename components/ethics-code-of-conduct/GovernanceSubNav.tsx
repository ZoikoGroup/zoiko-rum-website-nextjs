"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";

interface NavItem {
  id: string;
  label: string;
  href: string;
}

const NAV_ITEMS: NavItem[] = [
  { id: "what-it-governs", label: "What it governs", href: "#what-it-governs" },
  { id: "principles", label: "Principles", href: "#principles" },
  { id: "by-actor", label: "By actor", href: "#by-actor" },
  { id: "independence", label: "Independence", href: "#independence" },
  { id: "where-to-go", label: "Where to go", href: "#where-to-go" },
  { id: "fair-process", label: "Fair process", href: "#fair-process" },
  { id: "handoffs", label: "Handoffs", href: "#handoffs" },
  { id: "faq", label: "FAQ", href: "#faq" },
];

export default function GovernanceSubNav() {
  const [activeId, setActiveId] = useState<string>("faq");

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

  return (
    <nav
      aria-label="On this page navigation"
      className="sticky top-0 z-40 w-full bg-white border-b border-black/10 py-4 px-4 md:px-8 lg:px-12 antialiased transition-all"
    >
      <div className="max-w-7xl mx-auto flex items-center gap-6 md:gap-8 overflow-x-auto no-scrollbar">
        {/* Eyebrow Label */}
        <span className="text-[10px] sm:text-xs font-mono font-semibold tracking-widest text-gray-400 uppercase shrink-0">
          ON THIS PAGE
        </span>

        {/* Navigation Items Horizontal Bar */}
        <div className="flex items-center gap-6 md:gap-8 shrink-0">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;

            return (
              <Link
                key={item.id}
                href={item.href}
                onClick={() => setActiveId(item.id)}
                className={`text-xs sm:text-sm font-medium transition-all whitespace-nowrap cursor-pointer ${
                  isActive
                    ? "text-[#111827] font-bold"
                    : "text-[#6B7280] hover:text-[#111827]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
