"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const SYSTEM_ACTIONS = [
  {
    tag: "I need expertise",
    title:
      "Find vetted professional expertise and move into a clearer, governed engagement.",
    href: "/find-professionals",
    isPrimary: true,
  },
  {
    tag: "I offer expertise",
    title:
      "Present your capabilities, build trust and operate through clearer engagements.",
    href: "/become-a-professional",
    isPrimary: false,
  },
  {
    tag: "I manage professional services at scale",
    title:
      "Add authority, policy, controls, records and integrations around external expertise.",
    href: "/enterprises",
    isPrimary: false,
  },
];

export default function FeaturesConnectedSystem() {
  return (
    <section className="relative w-full bg-[#F3F4F0] text-[#0D1C27] px-6 sm:px-10 lg:px-16 xl:px-20 py-20 lg:py-28 overflow-hidden">
      <div className="max-w-7xl w-full mx-auto">
        {/* Centered Heading */}
        <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-bold text-[#0D1C27] tracking-tight leading-[1.15] text-center mb-14 max-w-2xl mx-auto">
          One connected system, from the first search to the final record.
        </h2>

        {/* 3 Action Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch max-w-5xl mx-auto">
          {SYSTEM_ACTIONS.map((card) => {
            if (card.isPrimary) {
              return (
                <Link
                  key={card.tag}
                  href={card.href}
                  className="bg-[#0B6657] text-white rounded-2xl p-6 sm:p-7 shadow-lg hover:bg-[#084D42] transition-all group flex flex-col justify-between min-h-[190px]"
                >
                  <div>
                    <span className="text-xs text-white/75 font-medium block mb-2">
                      {card.tag}
                    </span>
                    <h3 className="text-sm sm:text-[15px] font-bold text-white leading-snug">
                      {card.title}
                    </h3>
                  </div>

                  <div className="pt-4 mt-4 border-t border-white/20 flex items-center justify-between">
                    <span className="text-xs font-semibold text-white/90 group-hover:text-white">
                      Explore
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-white/80 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                </Link>
              );
            }

            return (
              <Link
                key={card.tag}
                href={card.href}
                className="bg-white rounded-2xl p-6 sm:p-7 border border-gray-200/90 shadow-[0_2px_12px_rgba(0,0,0,0.03)] hover:shadow-[0_8px_24px_rgba(0,0,0,0.06)] hover:border-gray-300 transition-all group flex flex-col justify-between min-h-[190px]"
              >
                <div>
                  <span className="text-xs text-[#5A6A78] font-medium block mb-2">
                    {card.tag}
                  </span>
                  <h3 className="text-sm sm:text-[15px] font-bold text-[#0D1C27] leading-snug group-hover:text-[#0B6657] transition-colors">
                    {card.title}
                  </h3>
                </div>

                <div className="pt-4 mt-4 border-t border-gray-100 flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#5A6A78] group-hover:text-[#0B6657]">
                    Explore
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-gray-400 group-hover:text-[#0B6657] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
