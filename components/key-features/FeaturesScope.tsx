"use client";

import React from "react";
import Image from "next/image";

export default function FeaturesScope() {
  return (
    <section className="relative w-full bg-[#F3F4F0] text-[#0D1C27] px-6 sm:px-10 lg:px-16 xl:px-20 py-16 lg:py-24 overflow-hidden border-b border-gray-200/70">
      <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        {/* Left Column: Content (6 cols) */}
        <div className="lg:col-span-6 flex flex-col justify-center">
          {/* Step Number Tag */}
          <div className="flex items-center gap-2 mb-4">
            <span className="w-5 h-5 rounded-full bg-[#0B6657] text-white flex items-center justify-center text-xs font-bold shrink-0">
              3
            </span>
            <span className="text-xs sm:text-[13px] font-bold text-[#0B6657] tracking-wide">
              Define clear scope
            </span>
          </div>

          {/* Heading */}
          <h2 className="text-3xl sm:text-4xl lg:text-[40px] font-bold text-[#0D1C27] tracking-tight leading-[1.12] mb-8">
            Turn the need into a<br />
            clear, versioned<br />
            engagement.
          </h2>

          {/* 2-Column Copy for Buyers & Professionals */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <h3 className="text-xs sm:text-sm font-bold text-[#0D1C27] mb-1.5">
                For buyers
              </h3>
              <p className="text-xs sm:text-[13px] text-[#5A6A78] leading-relaxed">
                Describe outcomes, review proposals, and define deliverables,
                milestones, acceptance criteria and terms.
              </p>
            </div>

            <div>
              <h3 className="text-xs sm:text-sm font-bold text-[#0D1C27] mb-1.5">
                For professionals
              </h3>
              <p className="text-xs sm:text-[13px] text-[#5A6A78] leading-relaxed">
                Submit approach, scope and terms, and always see which version is
                current.
              </p>
            </div>
          </div>
        </div>

        {/* Right Column: Hero Visual kf3.png (6 cols) */}
        <div className="lg:col-span-6 flex items-center justify-center w-full">
          <Image
            src="/images/key-features/kf3.png"
            alt="Versioned Statements of Work, scoped deliverables and governed terms"
            width={682}
            height={476}
            className="w-full h-auto"
          />
        </div>
      </div>
    </section>
  );
}
