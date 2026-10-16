"use client";

import { useEffect, useState } from "react";

const links = [
  { label: "Value", id: "why" },
  { label: "Record families", id: "families" },
  { label: "Lineage", id: "lineage" },
  { label: "Workspace", id: "workspace" },
  { label: "Package builder", id: "builder" },
  { label: "Manifest", id: "manifest" },
  { label: "Privacy", id: "privacy" },
  { label: "Currentness", id: "changes" },
  { label: "Enterprise", id: "assurance" },
  { label: "Professionals", id: "yours" },
  { label: "FAQ", id: "faq" },
];

/** "On this page" nav — exists only in the mobile Figma frame. */
export default function RecordsNav() {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const sections = links
      .map((link) => document.getElementById(link.id))
      .filter((el): el is HTMLElement => el !== null);
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting);
        if (visible.length) setActive(visible[0].target.id);
      },
      { rootMargin: "-30% 0px -60% 0px" }
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <nav
      aria-label="On this page"
      className="sticky top-16 z-30 mt-2 border-y border-[#e2ddd3] bg-white/[0.94] backdrop-blur-[6px] sm:top-20 lg:hidden"
    >
      <div className="flex h-[52px] items-center overflow-x-auto px-5">
        <span className="shrink-0 whitespace-nowrap pr-[10px] font-[family-name:var(--font-geist-mono)] text-[11px] uppercase leading-[17px] tracking-[1.1px] text-[#6b717a]">
          On this page
        </span>
        {links.map((link) => (
          <a
            key={link.id}
            href={`#${link.id}`}
            aria-current={active === link.id ? "location" : undefined}
            className={`flex min-h-[44px] shrink-0 items-center whitespace-nowrap rounded-lg px-3 pb-[11.15px] pt-[10.16px] text-[14px] leading-[21.7px] ${
              active === link.id ? "font-semibold text-[#141a21]" : "text-[#565d67]"
            }`}
          >
            <span className="pb-[0.69px]">{link.label}</span>
          </a>
        ))}
      </div>
    </nav>
  );
}
