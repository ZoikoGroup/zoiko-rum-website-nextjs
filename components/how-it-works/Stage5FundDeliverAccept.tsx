"use client";

import React from "react";
import Image from "next/image";

export default function Stage5FundDeliverAccept() {
  return (
    <section className="relative w-full bg-white text-[#0D1C27] px-6 sm:px-10 lg:px-16 xl:px-20 py-16 lg:py-24 overflow-hidden border-b border-gray-100">
      <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        {/* Left Column: Content (6 cols) */}
        <div className="lg:col-span-6 flex flex-col justify-center">
          {/* Step Number Tag */}
          <div className="flex items-center gap-2 mb-4">
            <span className="w-5 h-5 rounded-full bg-[#0B6657] text-white flex items-center justify-center text-xs font-bold shrink-0">
              5
            </span>
            <span className="text-[#0B6657] text-xs font-bold tracking-wide">
              Fund, Deliver &amp; Accept
            </span>
          </div>

          {/* Heading */}
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-[#0D1C27] leading-[1.15] mb-6">
            Keep delivery, acceptance and payment state connected.
          </h2>

          {/* As a Buyer Callout */}
          <div className="bg-[#EAF5EE] rounded-2xl p-5 sm:p-6 mb-6">
            <div className="text-xs font-bold text-[#0B6657] mb-1.5">
              As a buyer
            </div>
            <p className="text-xs sm:text-[13px] text-[#2C3E50] leading-relaxed">
              Use supported funding, review milestone evidence, then accept,
              request changes or raise an issue.
            </p>
          </div>

          {/* Key-Value Rows */}
          <div className="space-y-4 pt-1">
            <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-6 text-xs sm:text-[13px]">
              <span className="font-medium text-[#5A6A78] sm:w-28 shrink-0">
                ZoikoRum
              </span>
              <span className="text-[#2C3E50] leading-relaxed">
                Maintains milestone state, change history, supported payment
                holds and releases, and links to any dispute.
              </span>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-6 text-xs sm:text-[13px]">
              <span className="font-medium text-[#5A6A78] sm:w-28 shrink-0">
                Done when
              </span>
              <span className="text-[#2C3E50] leading-relaxed">
                All required milestones are accepted or otherwise resolved.
              </span>
            </div>
          </div>
        </div>

        {/* Right Column: Visual hiw6.png (6 cols) */}
        <div className="lg:col-span-6 flex items-center justify-center w-full">
          <Image
            src="/images/how-it-works/hiw6.png"
            alt="Keep delivery, acceptance and payment state connected"
            width={682}
            height={450}
            className="w-full h-auto"
          />
        </div>
      </div>
    </section>
  );
}
