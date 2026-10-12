"use client";

import React from "react";
import Link from "next/link";

export default function StartupFinalCta() {
  return (
    <section className="relative w-full bg-[#F3F4F0] text-[#10212B] px-6 sm:px-10 lg:px-20 py-24 border-t border-gray-200/80">
      <div className="max-w-[1136px] w-full mx-auto">
        {/* Main Heading */}
        <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-bold text-[#10212B] tracking-tight leading-[1.12] mb-12 max-w-2xl">
          Find the expertise your startup needs.
        </h2>

        {/* 3 Conversion Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: I need expertise (Emerald/Teal Card) */}
          <Link
            href="#categories"
            className="flex flex-col justify-start p-7 sm:p-8 rounded-3xl bg-[#0B6657] text-white shadow-sm hover:shadow-lg transition-all duration-300 group cursor-pointer"
          >
            <span className="text-xs font-semibold text-[#BFEBD7] mb-4 block">
              I need expertise
            </span>
            <h3 className="text-xl sm:text-[22px] font-bold text-white mb-3 leading-snug">
              Find professionals and firms for a defined startup need.
            </h3>
            <p className="text-xs sm:text-[13px] text-[#D9F2E6] leading-relaxed font-normal">
              Compare what was checked, request proposals and agree scope with confidence.
            </p>
          </Link>

          {/* Card 2: I have a brief (White Card) */}
          <Link
            href="#define-need"
            className="flex flex-col justify-start p-7 sm:p-8 rounded-3xl bg-white border border-gray-200/90 text-[#10212B] shadow-2xs hover:shadow-lg transition-all duration-300 group cursor-pointer"
          >
            <span className="text-xs font-semibold text-[#56636B] mb-4 block">
              I have a brief
            </span>
            <h3 className="text-xl sm:text-[22px] font-bold text-[#10212B] mb-3 leading-snug">
              Share a requirement and invite relevant professionals.
            </h3>
            <p className="text-xs sm:text-[13px] text-[#56636B] leading-relaxed font-normal">
              You see exactly who can view what before anything is posted, where supported.
            </p>
          </Link>

          {/* Card 3: My organization is scaling (White Card) */}
          <Link
            href="/teams"
            className="flex flex-col justify-start p-7 sm:p-8 rounded-3xl bg-white border border-gray-200/90 text-[#10212B] shadow-2xs hover:shadow-lg transition-all duration-300 group cursor-pointer"
          >
            <span className="text-xs font-semibold text-[#56636B] mb-4 block">
              My organization is scaling
            </span>
            <h3 className="text-xl sm:text-[22px] font-bold text-[#10212B] mb-3 leading-snug">
              Add shared team access or enterprise governance.
            </h3>
            <p className="text-xs sm:text-[13px] text-[#56636B] leading-relaxed font-normal">
              When your needs become repeatable or cross-team, grow into the right controls.
            </p>
          </Link>
        </div>
      </div>
    </section>
  );
}
