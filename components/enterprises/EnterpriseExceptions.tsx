"use client";

import React from "react";
import Image from "next/image";

const EXCEPTION_ITEMS = [
  {
    label: "Contract materially changed",
    description:
      "Prior control view marked stale; reevaluation and reapproval as required.",
  },
  {
    label: "Eligibility changed",
    description:
      "Affected engagements show action required, without silently blocking unrelated work.",
  },
  {
    label: "Exception denied",
    description:
      "Safe alternatives: change the requirement, choose an eligible professional, revise the engagement or contact an administrator.",
  },
  {
    label: "Conflicting policies",
    description:
      "Never resolved in the browser; routed to the Policy Engine or an administrator.",
  },
] as const;

export default function EnterpriseExceptions() {
  return (
    <section className="relative w-full bg-white text-[#0E2430] px-6 md:px-12 lg:px-20 py-16 lg:py-24 overflow-hidden">
      <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Left Column: Content & Table/List */}
        <div className="lg:col-span-6 flex flex-col items-start text-left">
          {/* Section Header */}
          <div className="flex items-center space-x-2 mb-4">
            <span className="w-6 h-[2px] bg-[#0B6657]" />
            <span className="text-xs md:text-sm font-semibold tracking-wide text-[#0B6657] uppercase">
              Exceptions, change & reapproval
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.15] tracking-tight text-[#0E2430] mb-4">
            Exceptions are explicit, not invisible shortcuts.
          </h2>

          <p className="text-gray-600 text-base md:text-lg leading-relaxed mb-10">
            Where exceptions are permitted, the request, scope, authority,
            status and evidence are visible to the people allowed to see them.
            Material changes trigger reevaluation instead of carrying stale
            decisions forward.
          </p>

          {/* Items List */}
          <div className="w-full bg-white overflow-hidden">
            <div className="flex flex-col w-full">
              {EXCEPTION_ITEMS.map((item, index) => {
                const isLast = index === EXCEPTION_ITEMS.length - 1;
                return (
                  <div
                    key={index}
                    className={`grid grid-cols-1 sm:grid-cols-12 p-6 gap-2 sm:gap-6 items-center ${
                      !isLast ? "border-b border-gray-200/80" : ""
                    }`}
                  >
                    <div className="sm:col-span-5 font-bold text-sm text-[#0E2430]">
                      {item.label}
                    </div>
                    <div className="sm:col-span-7 text-sm text-gray-600 leading-relaxed">
                      {item.description}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Column: Image */}
        <div className="lg:col-span-6 flex items-center justify-center w-full">
          {/* Added aspect ratio so the fill layout has height to render into */}
          <div className="relative w-full aspect-[3/3] rounded-3xl overflow-hidden">
            <Image
              src="/images/enterprises/7.png"
              alt="Exceptions, change and reapproval illustration showing workflow tracking, material change warnings, and policy routing"
              fill
              className="object-cover"
              sizes="(max-w-7xl) 100vw, 50vw"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
