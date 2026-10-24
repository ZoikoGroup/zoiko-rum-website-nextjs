"use client";

import React from "react";
import { Check, X } from "lucide-react";

interface ReviewItem {
  text: string;
}

const CAN_DESCRIBE: ReviewItem[] = [
  {
    text: "Marketplace experience recorded through an approved ZoikoRum workflow.",
  },
  { text: "A specific engagement context and date." },
  { text: "One input among several when you evaluate a professional or firm." },
];

const IS_NOT: ReviewItem[] = [
  { text: "Identity verification or a credential check." },
  { text: "Professional standing or legal authorization." },
  { text: "A guarantee that a future engagement will go the same way." },
];

export default function ReviewMeaningSection() {
  return (
    <section
      id="meaning"
      className="w-full bg-[#F7F5F0] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-12">
        {/* Header Section */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
            <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
              WHAT REVIEWS MEAN
            </span>
          </div>

          <h2 className="text-4xl sm:text-[52px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.08] max-w-3xl">
            Experience evidence is useful <br />
            <span className="text-[#0E5A44]">when its limits are visible.</span>
          </h2>
        </div>

        {/* Split Comparison Card */}
        <div className="bg-white rounded-[32px] border border-black/10 shadow-[0_4px_12px_#0000001A] overflow-hidden grid grid-cols-1 lg:grid-cols-2 items-stretch">
          {/* Left Column: A review can describe */}
          <div className="p-8 sm:p-10 lg:p-12 flex flex-col justify-between gap-6 bg-white">
            <h3 className="text-lg sm:text-xl font-bold text-[#111827]">
              A review can describe
            </h3>

            <div className="flex flex-col divide-y divide-black/15">
              {CAN_DESCRIBE.map((item, idx) => (
                <div
                  key={idx}
                  className="py-4.5 first:pt-0 last:pb-0 flex items-start gap-4"
                >
                  <div className="w-5 h-5 rounded-full bg-[#E1EDE8] flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5 text-[#0E5A44]" />
                  </div>
                  <p className="text-xs sm:text-sm text-[#4B5563] font-normal leading-relaxed">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: It is not */}
          <div className="p-8 sm:p-10 lg:p-12 flex flex-col justify-between gap-6 bg-[#0F151B] text-white">
            <h3 className="text-lg sm:text-xl font-bold text-white">
              It is not
            </h3>

            <div className="flex flex-col divide-y divide-white/15">
              {IS_NOT.map((item, idx) => (
                <div
                  key={idx}
                  className="py-4.5 first:pt-0 last:pb-0 flex items-start gap-4"
                >
                  <div className="w-5 h-5 rounded-full bg-white/10 flex items-center justify-center shrink-0 mt-0.5">
                    <X className="w-3.5 h-3.5 text-gray-400" />
                  </div>
                  <p className="text-xs sm:text-sm text-gray-300 font-normal leading-relaxed">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
