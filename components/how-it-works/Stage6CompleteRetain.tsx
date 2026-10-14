"use client";

import React from "react";
import Image from "next/image";

export default function Stage6CompleteRetain() {
  return (
    <section className="relative w-full bg-[#F3F4F0] text-[#0D1C27] px-6 sm:px-10 lg:px-16 xl:px-20 py-16 lg:py-24 overflow-hidden border-b border-gray-200/60">
      <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        {/* Left Column: Visual hiw7.png (6 cols, order 2 on mobile, order 1 on desktop) */}
        <div className="lg:col-span-6 flex items-center justify-center w-full order-2 lg:order-1">
          <Image
            src="/images/how-it-works/hiw7.png"
            alt="Close with a clear record, not a trail of disconnected tools"
            width={682}
            height={450}
            className="w-full h-auto"
          />
        </div>

        {/* Right Column: Content (6 cols, order 1 on mobile, order 2 on desktop) */}
        <div className="lg:col-span-6 flex flex-col justify-center order-1 lg:order-2">
          {/* Step Number Tag */}
          <div className="flex items-center gap-2 mb-4">
            <span className="w-5 h-5 rounded-full bg-[#0B6657] text-white flex items-center justify-center text-xs font-bold shrink-0">
              6
            </span>
            <span className="text-[#0B6657] text-xs font-bold tracking-wide">
              Complete &amp; Retain
            </span>
          </div>

          {/* Heading */}
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-[#0D1C27] leading-[1.15] mb-6">
            Close with a clear record, not a trail of disconnected tools.
          </h2>

          {/* As a Buyer Callout */}
          <div className="bg-[#EAF5EE] rounded-2xl p-5 sm:p-6 mb-6">
            <div className="text-xs font-bold text-[#0B6657] mb-1.5">
              As a buyer
            </div>
            <p className="text-xs sm:text-[13px] text-[#2C3E50] leading-relaxed">
              Confirm completion and keep the commercial and engagement record.
              Invite again or save the professional.
            </p>
          </div>

          {/* Key-Value Rows */}
          <div className="space-y-4 pt-1">
            <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-6 text-xs sm:text-[13px]">
              <span className="font-medium text-[#5A6A78] sm:w-28 shrink-0">
                ZoikoRum
              </span>
              <span className="text-[#2C3E50] leading-relaxed">
                Creates the engagement dossier and updates permitted trust and
                delivery signals.
              </span>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-6 text-xs sm:text-[13px]">
              <span className="font-medium text-[#5A6A78] sm:w-28 shrink-0">
                Done when
              </span>
              <span className="text-[#2C3E50] leading-relaxed">
                The engagement is closed, with records available to authorized
                users.
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
