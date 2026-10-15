import React from "react";

export default function OnThisPage() {
  const navItems = [
    { label: "Value", href: "#" },
    { label: "When to use", href: "#" },
    { label: "Workflow", href: "#" },
    { label: "Anatomy", href: "#" },
    { label: "Scope", href: "#" },
    { label: "Deliverables", href: "#" },
    { label: "Responsibilities", href: "#" },
    { label: "Milestones", href: "#" },
    { label: "Commercial", href: "#" },
    { label: "Versions", href: "#" },
    { label: "Change", href: "#" },
    { label: "Readiness", href: "#" },
    { label: "Enterprise", href: "#" },
  ];

  return (
    <nav className="w-full bg-[#FFFFFF] border-b border-[#E8E4DC] py-4 px-6 md:px-12 font-sans overflow-x-auto scrollbar-none">
      <div className="max-w-7xl mx-auto flex items-center gap-10 whitespace-nowrap">
        <span className="text-[#6B7280] text-xs font-semibold tracking-[0.2em] uppercase">
          ON THIS PAGE
        </span>
        <div className="flex items-center gap-8">
          {navItems.map((item, index) => (
            <a
              key={index}
              href={item.href}
              className="text-[#4B5563] hover:text-[#111827] text-sm font-medium transition-colors duration-150"
            >
              {item.label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}
