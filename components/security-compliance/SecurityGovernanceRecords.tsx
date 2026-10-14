"use client";

import React from "react";
import Image from "next/image";

export default function SecurityGovernanceRecords() {
  return (
    <section className="relative w-full bg-[#0E2430] text-white px-6 sm:px-10 lg:px-16 xl:px-20 py-16 lg:py-24 overflow-hidden border-b border-[#163548]">
      <div className="max-w-7xl w-full mx-auto">
        {/* Tag line */}
        <div className="flex items-center gap-2 mb-3">
          <span className="w-4 h-[2px] bg-[#63D6A6]" />
          <span className="text-xs sm:text-[13px] font-bold text-[#63D6A6] tracking-wide">
            Governance, authority & auditability
          </span>
        </div>

        {/* Heading */}
        <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.12] tracking-tight text-white mb-3 max-w-3xl">
          Important decisions are controlled, and they leave a record.
        </h2>

        {/* Subtitle */}
        <p className="text-[#9DB0BD] text-sm sm:text-base leading-relaxed mb-10 max-w-2xl">
          Policy controls, explicit authority, recorded exceptions and versioned
          decisions, with sensitive evidence visible only to authorized roles.
        </p>

        {/* Two Columns Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: 2 Cards (5 cols) */}
          <div className="lg:col-span-5 space-y-5">
            <div className="bg-[#132A38]/70 rounded-2xl p-6 border border-[#1E4154] shadow-sm">
              <h3 className="text-sm sm:text-[15px] font-bold text-white mb-1.5">
                Authority is explicit
              </h3>
              <p className="text-xs sm:text-[13px] text-[#9DB0BD] leading-relaxed">
                Requester, approver, budget owner and exceptions authority, where configured.
              </p>
            </div>

            <div className="bg-[#132A38]/70 rounded-2xl p-6 border border-[#1E4154] shadow-sm">
              <h3 className="text-sm sm:text-[15px] font-bold text-white mb-1.5">
                Role-restricted evidence
              </h3>
              <p className="text-xs sm:text-[13px] text-[#9DB0BD] leading-relaxed">
                A public summary for everyone; restricted detail only for authorized roles.
              </p>
            </div>
          </div>

          {/* Right Column: Hero Visual sc2.png (7 cols) */}
          <div className="lg:col-span-7 flex items-center justify-center">
            <Image
              src="/images/security-compliance/sc2.png"
              alt="Controlled governance, digital evidence, and audit trails"
              width={800}
              height={540}
              className="w-full h-auto"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
