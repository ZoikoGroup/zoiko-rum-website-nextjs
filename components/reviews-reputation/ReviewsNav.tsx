"use client";

import React from "react";
import Link from "next/link";

interface NavItem {
  label: string;
  href: string;
}

const NAV_ITEMS: NavItem[] = [
  { label: "Meaning", href: "#meaning" },
  { label: "How to read", href: "#how-to-read" },
  { label: "Review states", href: "#review-states" },
  { label: "No reviews yet", href: "#no-reviews-yet" },
  { label: "For buyers", href: "#for-buyers" },
  { label: "For professionals", href: "#for-professionals" },
  { label: "Integrity", href: "#integrity" },
  { label: "Contested feedback", href: "#contested-feedback" },
  { label: "Enterprise", href: "#enterprise" },
  { label: "FAQ", href: "#faq" },
] as const;

export default function ReviewsNav() {
  return (
    <nav className="w-full bg-white border-b border-black/15 py-3.5 px-4 md:px-8 lg:px-12 antialiased">
      <div className="max-w-7xl mx-auto flex items-center gap-6 sm:gap-8 overflow-x-auto scrollbar-none whitespace-nowrap">
        {/* Section Label Prefix */}
        <span className="text-[10px] font-mono font-bold tracking-widest text-[#9CA3AF] uppercase shrink-0">
          ON THIS PAGE
        </span>

        {/* Anchor Links */}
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
