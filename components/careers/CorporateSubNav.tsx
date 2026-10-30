"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";

interface NavItem {
  label: string;
  href: string;
}

const NAV_ITEMS: NavItem[] = [
  { label: "Direct answer", href: "#direct-answer" },
  { label: "Open roles", href: "#open-roles" },
  { label: "Why the work matters", href: "#why-the-work-matters" },
  { label: "Hiring process", href: "#hiring-process" },
  { label: "Benefits", href: "#benefits" },
  { label: "Privacy & safety", href: "#privacy-and-safety" },
  { label: "Other routes", href: "#other-routes" },
  { label: "FAQ", href: "#faq" },
];

export default function CorporateSubNav() {
  const [activeHash, setActiveHash] = useState<string>("#direct-answer");

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 120;

      for (const item of NAV_ITEMS) {
        const targetId = item.href.replace("#", "");
        const element = document.getElementById(targetId);

        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;

          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveHash(item.href);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      id="corporate-sub-nav"
      aria-label="On this page navigation"
      className="sticky top-0 z-40 w-full bg-[#FFFFFF] border-b border-black/10 py-3.5 px-4 md:px-8 lg:px-12 antialiased transition-all"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-start gap-6 overflow-x-auto no-scrollbar scroll-smooth">
        {/* On This Page Label */}
        <div className="flex items-center gap-2 shrink-0 pr-2 border-r border-black/10">
          <span className="font-mono text-[11px] font-bold tracking-widest text-[#6B7280] uppercase">
            ON THIS PAGE
          </span>
        </div>

        {/* Dynamic Section Navigation Links */}
        <div className="flex items-center gap-1 sm:gap-2 shrink-0">
          {NAV_ITEMS.map((item) => {
            const isActive = activeHash === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setActiveHash(item.href)}
                className={`px-3 py-1.5 rounded-lg text-xs sm:text-[13px] transition-all whitespace-nowrap cursor-pointer ${
                  isActive
                    ? "font-bold text-[#111827] bg-white"
                    : "font-normal text-[#4B5563] hover:text-[#111827] hover:bg-black/5"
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
