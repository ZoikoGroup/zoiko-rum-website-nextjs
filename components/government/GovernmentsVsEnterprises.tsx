"use client";

import React from "react";

const COMPARISON_DATA = [
  {
    label: "Primary context",
    government:
      "Public-sector engagement with compliance and oversight sensitivity",
    enterprise:
      "Organization-wide governance of external professional services",
  },
  {
    label: "Focus",
    government: "Controlled procurement and auditable engagement",
    enterprise: "Procurement, policy, approvals and portfolio visibility",
  },
  {
    label: "Page emphasis",
    government:
      "Jurisdiction and program qualifiers, procurement-control boundaries, oversight and evidence",
    enterprise:
      "Portfolio, policy profiles, identity and integrations, cross-team governance",
  },
  {
    label: "Best when",
    government: "Public-sector program context matters",
    enterprise: "Your need is primarily broad enterprise governance",
  },
] as const;

export default function GovernmentsVsEnterprises() {
  return (
    <section className="relative w-full bg-[#f3f4f0] text-[#0E2430] px-6 md:px-12 lg:px-20 py-16 lg:py-24 overflow-hidden">
      <div className="max-w-7xl w-full mx-auto flex flex-col items-start text-left">
        {/* Section Header */}
        <div className="max-w-4xl mb-16 flex flex-col items-start text-left">
          <div className="flex items-center space-x-2 mb-4">
            <span className="w-6 h-[2px] bg-[#2E6945]" />
            <span className="text-xs md:text-sm font-semibold tracking-wide text-[#2E6945] uppercase">
              For Governments vs For Enterprises
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.15] tracking-tight text-[#0E2430] mb-4">
            Same platform foundation. Different emphasis.
          </h2>

          <p className="text-gray-600 text-base md:text-lg max-w-2xl leading-relaxed">
            Both paths use the same marketplace, verification, policy, approval,
            contract, payment and evidence domains.
          </p>
        </div>

        {/* Comparison Table Container */}
        <div className="w-full bg-white rounded-2xl border border-gray-200/80 shadow-sm overflow-hidden">
          <div className="w-full">
            {/* Table Header */}
            <div className="grid grid-cols-1 md:grid-cols-12 border-b border-gray-200/80 bg-white">
              <div className="md:col-span-4 p-6 font-semibold text-gray-500 text-sm"></div>

              {/* For Governments Column Header (Highlighted BG #EEF7F2) */}
              <div className="md:col-span-4 p-6 bg-[#EEF7F2] flex items-center justify-between border-x border-gray-200/80">
                <span className="font-bold text-[#0E2430] text-base">
                  For Governments
                </span>
                <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-[#E2F0E8] text-[#2E6945]">
                  You’re here
                </span>
              </div>

              {/* For Enterprises Column Header */}
              <div className="md:col-span-4 p-6 flex items-center">
                <span className="font-bold text-[#0E2430] text-base">
                  For Enterprises
                </span>
              </div>
            </div>

            {/* Table Body Rows */}
            {COMPARISON_DATA.map((row, index) => {
              const isLast = index === COMPARISON_DATA.length - 1;
              return (
                <div
                  key={index}
                  className={`grid grid-cols-1 md:grid-cols-12 ${!isLast ? "border-b border-gray-200/80" : ""}`}
                >
                  {/* Row Label */}
                  <div className="md:col-span-4 p-6 font-semibold text-sm text-gray-700 bg-gray-50/50 md:bg-white flex items-center">
                    {row.label}
                  </div>

                  {/* Government Column Content (Highlighted BG #EEF7F2) */}
                  <div className="md:col-span-4 p-6 bg-[#EEF7F2] text-sm text-gray-800 border-x border-gray-200/80 flex items-center leading-relaxed">
                    {row.government}
                  </div>

                  {/* Enterprise Column Content */}
                  <div className="md:col-span-4 p-6 text-sm text-gray-600 flex items-center leading-relaxed">
                    {row.enterprise}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
