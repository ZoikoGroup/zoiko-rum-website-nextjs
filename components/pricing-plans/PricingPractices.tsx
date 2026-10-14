"use client";

import React from "react";

const PRACTICE_BENEFITS = [
  {
    title: "Free profile setup",
    description: "Register, apply and maintain an eligible profile at no cost.",
  },
  {
    title: "Transparent terms",
    description:
      "See proposed engagement terms and any approved deductions before you accept.",
  },
  {
    title: "No seller-side commission",
    description: "In the proposed launch market.",
  },
  {
    title: "A record of your work",
    description:
      "Contracted, completed engagement history you control.",
  },
];

export default function PricingPractices() {
  return (
    <section className="relative w-full bg-white text-[#0D1C27] px-6 sm:px-10 lg:px-16 xl:px-20 py-16 lg:py-24 overflow-hidden border-b border-gray-100">
      <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        {/* Left Column: Heading & Description (6 cols) */}
        <div className="lg:col-span-6">
          {/* Tag line */}
          <div className="flex items-center gap-2 mb-3">
            <span className="w-4 h-[2px] bg-[#0B6657]" />
            <span className="text-xs sm:text-[13px] font-bold text-[#0B6657] tracking-wide">
              For professionals & firms
            </span>
          </div>

          {/* Heading */}
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#0D1C27] tracking-tight leading-[1.12] mb-4">
            Grow your professional practice. Joining is free.
          </h2>

          {/* Description */}
          <p className="text-[#5A6A78] text-sm sm:text-base leading-relaxed max-w-xl">
            Create a professional profile, submit evidence for relevant checks,
            and connect with organizations seeking your expertise. Your
            qualifications and verified status are earned through review, never
            purchased.
          </p>
        </div>

        {/* Right Column: 2x2 Grid of Cards (6 cols) */}
        <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {PRACTICE_BENEFITS.map((item) => (
            <div
              key={item.title}
              className="bg-white rounded-2xl p-5 sm:p-6 border border-gray-200/90 shadow-[0_2px_12px_rgba(0,0,0,0.02)] flex flex-col justify-start"
            >
              <h3 className="text-sm sm:text-[15px] font-bold text-[#0D1C27] mb-1.5">
                {item.title}
              </h3>
              <p className="text-xs sm:text-[13px] text-[#5A6A78] leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
