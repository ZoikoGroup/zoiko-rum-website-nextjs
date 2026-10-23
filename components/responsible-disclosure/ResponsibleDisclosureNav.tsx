"use client";

import React from "react";
import Link from "next/link";

interface NavItem {
  label: string;
  href: string;
}

const NAV_ITEMS: NavItem[] = [
  { label: "Right route", href: "#right-route" },
  { label: "Scope", href: "#scope" },
  { label: "Testing", href: "#testing" },
  { label: "Report anatomy", href: "#report-anatomy" },
  { label: "Submit", href: "#submit" },
  { label: "Duplicates", href: "#duplicates" },
  { label: "Policy terms", href: "#policy-terms" },
  { label: "Privacy", href: "#privacy" },
  { label: "FAQ", href: "#faq" },
] as const;

export default function ResponsibleDisclosureNav() {
  return (
    <nav className="w-full bg-white border-b border-black/15 py-3.5 px-4 md:px-8 lg:px-12 antialiased">
      <div className="max-w-7xl mx-auto flex items-center gap-6 sm:gap-8 overflow-x-auto scrollbar-none whitespace-nowrap">
        {/* Label Prefix */}
        <span className="text-[10px] font-mono font-bold tracking-widest text-[#9CA3AF] uppercase shrink-0">
          ON THIS PAGE
        </span>

        {/* Navigation Links */}
        <div className="flex items-center gap-6 sm:gap-8">
          {NAV_ITEMS.map((item, idx) => (
            <Link
              key={idx}
              href={item.href}
              className="text-xs font-mono font-medium text-[#4B5563] hover:text-[#0E5A44] transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
