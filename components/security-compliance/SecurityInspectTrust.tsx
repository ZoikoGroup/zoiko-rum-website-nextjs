"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const ACTION_CARDS = [
  {
    tag: "Marketplace buyer",
    title: "Find professionals with clear verification facts.",
    href: "/find-professionals",
    isPrimary: true,
  },
  {
    tag: "Enterprise buyer",
    title: "Start an enterprise security review.",
    href: "/enterprises",
    isPrimary: false,
  },
  {
    tag: "Professional or firm",
    title: "See what's public and how verification works.",
    href: "/trust-framework",
    isPrimary: false,
  },
  {
    tag: "Existing customer",
    title: "Check status, privacy or get support.",
    href: "/service-status",
    isPrimary: false,
  },
];

export default function SecurityInspectTrust() {
  return (
    <section className="relative w-full bg-white text-[#0D1C27] px-6 sm:px-10 lg:px-16 xl:px-20 py-20 lg:py-28 overflow-hidden">
      <div className="max-w-7xl w-full mx-auto">
        {/* Centered Heading */}
        <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-bold text-[#0D1C27] tracking-tight leading-[1.15] text-center mb-14 max-w-2xl mx-auto">
          Trust you can inspect, before and after you engage.
        </h2>

        {/* 4 Cards Row Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {ACTION_CARDS.map((card) => {
            if (card.isPrimary) {
              return (
                <Link
                  key={card.title}
                  href={card.href}
                  className="bg-[#0B6657] text-white rounded-2xl p-6 sm:p-7 shadow-lg hover:bg-[#084D42] transition-all group flex flex-col justify-between"
                >
                  <div>
                    <span className="text-xs text-white/80 font-medium block mb-3">
                      {card.tag}
                    </span>
                    <h3 className="text-sm sm:text-[15px] font-bold text-white leading-snug">
                      {card.title}
                    </h3>
                  </div>

                  <div className="pt-6 mt-6 border-t border-white/20 flex items-center justify-between">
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
                key={card.title}
                href={card.href}
                className="bg-white rounded-2xl p-6 sm:p-7 border border-gray-200/90 shadow-[0_2px_12px_rgba(0,0,0,0.03)] hover:shadow-[0_8px_24px_rgba(0,0,0,0.06)] hover:border-gray-300 transition-all group flex flex-col justify-between"
              >
                <div>
                  <span className="text-xs text-[#5A6A78] font-medium block mb-3">
                    {card.tag}
                  </span>
                  <h3 className="text-sm sm:text-[15px] font-bold text-[#0D1C27] leading-snug group-hover:text-[#0B6657] transition-colors">
                    {card.title}
                  </h3>
                </div>

                <div className="pt-6 mt-6 border-t border-gray-100 flex items-center justify-between">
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
