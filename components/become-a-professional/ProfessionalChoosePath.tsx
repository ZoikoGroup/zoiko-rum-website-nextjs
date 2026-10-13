"use client";

import React, { useState } from "react";
import { User, Building2 } from "lucide-react";

export default function ProfessionalChoosePath() {
  const [selectedPath, setSelectedPath] = useState<"individual" | "firm">(
    "individual",
  );

  return (
    <section className="relative w-full bg-[#FFFFFF] text-[#0E2430] px-6 md:px-12 lg:px-20 py-16 lg:py-24 overflow-hidden">
      <div className="max-w-7xl w-full mx-auto flex flex-col items-start text-left">
        {/* Section Header */}
        <div className="max-w-6xl mb-12 flex flex-col items-start text-left">
          <div className="flex items-center space-x-2 mb-4">
            <span className="w-6 h-[2px] bg-[#0B6657]" />
            <span className="text-xs md:text-sm font-semibold tracking-wide text-[#0B6657] uppercase">
              Choose your path
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.15] tracking-tight text-[#0E2430] mb-4">
            How will you offer services on ZoikoRum?
          </h2>

          <p className="text-gray-600 max-w-xl text-base md:text-lg leading-relaxed">
            Your choice shapes what you’ll be asked for and how your public
            profile is structured.
          </p>
        </div>

        {/* 2-Card Selection Options */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
          {/* Individual Professional Card */}
          <div
            onClick={() => setSelectedPath("individual")}
            className={`relative rounded-3xl p-8 md:p-10 cursor-pointer transition-all duration-200 flex flex-col justify-between ${
              selectedPath === "individual"
                ? "bg-[#E3F1EA]/60 border-2 border-[#0B6657] shadow-sm"
                : "bg-white border border-gray-200/80 shadow-sm hover:border-gray-300"
            }`}
          >
            <div>
              <div className="flex items-center justify-between mb-8">
                <div className="w-12 h-12 rounded-2xl bg-[#E2F0E8] text-[#0B6657] flex items-center justify-center">
                  <User className="w-6 h-6" />
                </div>
                {selectedPath === "individual" && (
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#E2F0E8] text-[#0B6657]">
                    Selected
                  </span>
                )}
              </div>

              <h3 className="text-2xl font-bold text-[#0E2430] mb-3">
                Individual professional
              </h3>

              <p className="text-sm md:text-base text-gray-600 leading-relaxed">
                Offer services in your own professional capacity. Build a
                profile, define services, complete relevant checks and control
                your availability.
              </p>
            </div>
          </div>

          {/* Professional-services firm Card */}
          <div
            onClick={() => setSelectedPath("firm")}
            className={`relative rounded-3xl p-8 md:p-10 cursor-pointer transition-all duration-200 flex flex-col justify-between ${
              selectedPath === "firm"
                ? "bg-[#E3F1EA]/60 border-2 border-[#0B6657] shadow-sm"
                : "bg-white border border-gray-200/80 shadow-sm hover:border-gray-300"
            }`}
          >
            <div>
              <div className="flex items-center justify-between mb-8">
                <div className="w-12 h-12 rounded-2xl bg-[#EBF3F5] text-[#0E2430] flex items-center justify-center">
                  <Building2 className="w-6 h-6" />
                </div>
                {selectedPath === "firm" && (
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#E2F0E8] text-[#0B6657]">
                    Selected
                  </span>
                )}
              </div>

              <h3 className="text-2xl font-bold text-[#0E2430] mb-3">
                Professional-services firm
              </h3>

              <p className="text-sm md:text-base text-gray-600 leading-relaxed">
                Represent a professional-services organization. Present firm
                capabilities and services and complete applicable organization
                and professional requirements.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
