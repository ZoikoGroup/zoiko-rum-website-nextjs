"use client";

import React from "react";

const CARDS = [
  {
    tag: "Find expertise",
    title: "Search professional and firm expertise for your current need.",
    description: "See what was actually checked for each professional.",
    isDark: true,
  },
  {
    tag: "Create a governed requirement",
    title: "Capture the outcome and context your team needs to evaluate.",
    description: "Configured checks and reviewers from the start.",
    isDark: false,
  },
  {
    tag: "Discuss organizational needs",
    title: "Talk with ZoikoRum about public-sector evaluation.",
    description:
      "Discuss your procurement and governance context with our team.",
    isDark: false,
  },
] as const;

export default function CallToAction() {
  return (
    <section className="relative w-full bg-[#f3f4f0] text-[#0E2430] px-6 md:px-12 lg:px-20 py-16 lg:py-24 overflow-hidden">
      <div className="max-w-7xl w-full mx-auto flex flex-col items-center">
        {/* Header Section */}
        <div className="max-w-3xl mb-16 flex flex-col items-center text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.15] tracking-tight text-[#0E2430]">
            Bring in specialist expertise without losing accountability.
          </h2>
        </div>

        {/* 3-Column Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full">
          {CARDS.map((card, index) => {
            if (card.isDark) {
              return (
                <div
                  key={index}
                  className="bg-[#0B6657] rounded-3xl p-8 lg:p-10 shadow-sm flex flex-col justify-between text-white"
                >
                  <div>
                    <span className="text-xs font-semibold tracking-wide uppercase opacity-80 block mb-4">
                      {card.tag}
                    </span>
                    <h3 className="text-2xl font-bold leading-tight mb-4">
                      {card.title}
                    </h3>
                  </div>
                  <div className="pt-6 border-t border-white/20">
                    <p className="text-sm text-white/90 leading-relaxed">
                      {card.description}
                    </p>
                  </div>
                </div>
              );
            }

            return (
              <div
                key={index}
                className="bg-white rounded-3xl p-8 lg:p-10 border border-gray-200/80 shadow-sm flex flex-col justify-between text-[#0E2430]"
              >
                <div>
                  <span className="text-xs font-semibold tracking-wide uppercase text-gray-500 block mb-4">
                    {card.tag}
                  </span>
                  <h3 className="text-2xl font-bold leading-tight mb-4">
                    {card.title}
                  </h3>
                </div>
                <div className="pt-6 border-t border-gray-100">
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {card.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
