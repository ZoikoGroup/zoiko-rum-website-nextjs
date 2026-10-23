import React from "react";

interface NavItem {
  label: string;
  href: string;
}

const NAV_ITEMS: NavItem[] = [
  { label: "Service areas", href: "#service-areas" },
  { label: "Search & compare", href: "#search-compare" },
  { label: "Evidence", href: "#evidence" },
  { label: "Post a requirement", href: "#post-requirement" },
  { label: "Engagement", href: "#engagement" },
  { label: "Specialist work", href: "#specialist-work" },
  { label: "Reviews", href: "#reviews" },
  { label: "Enterprise", href: "#enterprise" },
  { label: "FAQ", href: "#faq" },
] as const;

export default function TechNav() {
  return (
    <nav className="w-full bg-white py-4 px-4 md:px-8 lg:px-12 border-b border-black/10 sticky top-0 z-40 bg-opacity-95">
      <div className="max-w-7xl mx-auto flex items-center gap-6 overflow-x-auto scrollbar-none whitespace-nowrap text-xs">
        {/* Kicker Label */}
        <span className="font-mono text-[10px] font-bold tracking-widest text-[#6B7280] uppercase">
          ON THIS PAGE
        </span>

        <div className="h-4 w-[1px] bg-black/10" />

        {/* Anchor Links */}
        <div className="flex items-center gap-6">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-medium text-[#4B5563] hover:text-[#0E5A44] transition-colors"
            >
              {item.label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}
