"use client";

import { useEffect, useState } from "react";

const links = [
  { label: "Roles", id: "roles" },
  { label: "Lifecycle", id: "lifecycle" },
  { label: "Controls", id: "controls" },
  { label: "Security", id: "security" },
  { label: "Privacy", id: "privacy" },
  { label: "FAQ", id: "faq" },
];

export default function RequestDemoNav() {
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
      className="sticky top-16 z-30 border-y border-[#e2ddd3] bg-white/[0.94] backdrop-blur-[6px] sm:top-20 lg:top-24 lg:px-12"
    >
      <div className="mx-auto flex min-h-[52px] max-w-[1344px] items-center overflow-x-auto px-5 py-1 lg:gap-1 lg:px-8">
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
