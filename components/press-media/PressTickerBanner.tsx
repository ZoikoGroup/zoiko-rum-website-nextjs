"use client";

import React from "react";

interface TickerItem {
  id: string;
  text: string;
}

const TICKER_ITEMS: TickerItem[] = [
  { id: "1", text: "ONLY APPROVED, CURRENT PUBLIC INFORMATION IS SHOWN" },
  { id: "2", text: "VERIFIED COMPANY FACTS" },
  { id: "3", text: "OFFICIAL UPDATES" },
  { id: "4", text: "MEDIA RESOURCES" },
  { id: "5", text: "JOURNALIST ROUTING" },
  { id: "6", text: "CORRECT ATTRIBUTION" },
];

export default function PressTickerBanner() {
  return (
    <div
      id="press-ticker-banner"
      className="w-full bg-[#0B0F13] border-y border-white/10 py-3.5 px-4 overflow-hidden select-none antialiased"
    >
      <div className="flex items-center gap-8 whitespace-nowrap animate-marquee">
        {/* First Loop set */}
        <div className="flex items-center gap-8 shrink-0">
          {TICKER_ITEMS.map((item) => (
            <div key={`a-${item.id}`} className="flex items-center gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[#34D399] shrink-0" />
              <span className="font-mono text-xs font-semibold tracking-widest text-[#E5E7EB] uppercase">
                {item.text}
              </span>
            </div>
          ))}
        </div>

        {/* Duplicate Loop set for continuous infinite ticker motion */}
        <div className="flex items-center gap-8 shrink-0" aria-hidden="true">
          {TICKER_ITEMS.map((item) => (
            <div key={`b-${item.id}`} className="flex items-center gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[#34D399] shrink-0" />
              <span className="font-mono text-xs font-semibold tracking-widest text-[#E5E7EB] uppercase">
                {item.text}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
