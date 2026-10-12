"use client";

import React from "react";
import Image from "next/image";

const FEATURES_LEFT = [
  {
    title: "Clear requirements",
    description:
      "See the need and the buyer requirements permitted to be shared.",
  },
  {
    title: "Transparent status",
    description:
      "Eligible, under review, missing information or not eligible, with a reason where permitted.",
  },
  {
    title: "Payment clarity",
    description: "Payment and payout state through the authoritative workflow.",
  },
];

const FEATURES_RIGHT = [
  {
    title: "Evidence without overclaiming",
    description: "What’s verified versus self-asserted or under review.",
  },
  {
    title: "Structured engagement",
    description: "Proposals, scope, contract, milestones and evidence.",
  },
  {
    title: "Dignity and fairness",
    description:
      'No anonymous bidding, hidden "government score" or permanent penalty from one context.',
  },
];

export default function ProfessionalsFirms() {
  return (
    <section className="relative w-full bg-white text-[#0E2430] px-6 md:px-12 lg:px-20 py-16 lg:py-24 overflow-hidden">
      <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Left Column: Content */}
        <div className="lg:col-span-6 flex flex-col items-start text-left">
          {/* Badge */}
          <div className="flex items-center space-x-2 mb-4">
            <span className="w-6 h-[2px] bg-[#2E6945]" />
            <span className="text-xs md:text-sm font-semibold tracking-wide text-[#2E6945] uppercase">
              For professionals & firms
            </span>
          </div>

          {/* Headline */}
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.15] tracking-tight text-[#0E2430] mb-4">
            Clearer requirements. Explainable status. Structured engagement.
          </h2>

          {/* Paragraph */}
          <p className="text-gray-600 text-base md:text-lg leading-relaxed mb-10">
            Public-sector work without side channels, hidden scores or
            unexplained penalties.
          </p>

          {/* Two-Column Feature List */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 w-full">
            {/* Column 1 */}
            <div className="flex flex-col gap-6">
              {FEATURES_LEFT.map((item, index) => (
                <div key={index} className="flex flex-col items-start">
                  <h3 className="font-bold text-base text-[#0E2430] mb-1">
                    {item.title}
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Column 2 */}
            <div className="flex flex-col gap-6">
              {FEATURES_RIGHT.map((item, index) => (
                <div key={index} className="flex flex-col items-start">
                  <h3 className="font-bold text-base text-[#0E2430] mb-1">
                    {item.title}
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Image */}
        <div className="lg:col-span-6 flex items-center justify-center w-full">
          <div className="relative w-full rounded-3xl overflow-hidden">
            <Image
              src="/images/government/7.png"
              alt="For professionals and firms visualization showing clear requirements, transparent status, and structured engagement"
              width={900}
              height={900}
              className="w-full h-auto object-cover"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
