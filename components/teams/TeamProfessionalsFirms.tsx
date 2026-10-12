"use client";

import React from "react";
import Image from "next/image";

const PROFESSIONAL_FEATURES = [
  {
    title: "Relevant demand",
    description: "Be discovered by teams looking for your stated expertise.",
  },
  {
    title: "Clear context",
    description: "Receive a structured requirement before you propose.",
  },
  {
    title: "Professional dignity",
    description: "Capabilities, evidence and context, not commodity ranking.",
  },
  {
    title: "Clear scope",
    description:
      "Structured proposals, milestones and changes reduce ambiguity.",
  },
  {
    title: "Payment visibility",
    description: "Supported payment workflows tied to agreed engagement state.",
  },
  {
    title: "Control",
    description:
      "Choose services, availability, pricing model and the work you pursue.",
  },
] as const;

export default function TeamProfessionalsFirms() {
  return (
    <section className="relative w-full bg-white text-[#0E2430] px-6 md:px-12 lg:px-20 py-16 lg:py-24 overflow-hidden">
      <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Left Column: Content & Feature Grid */}
        <div className="lg:col-span-6 flex flex-col items-start text-left">
          {/* Section Header */}
          <div className="flex items-center space-x-2 mb-4">
            <span className="w-6 h-[2px] bg-[#0B6657]" />
            <span className="text-xs md:text-sm font-semibold tracking-wide text-[#0B6657] uppercase">
              For professionals & firms
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.15] tracking-tight text-[#0E2430] mb-4">
            Clear requirements. Structured engagements. Professional context
            preserved.
          </h2>

          <p className="text-gray-600 text-base md:text-lg leading-relaxed mb-10">
            Teams arrive with a structured requirement instead of fragmented
            outreach.
          </p>

          {/* 2-Column Feature List */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-8 w-full">
            {PROFESSIONAL_FEATURES.map((item, index) => (
              <div key={index} className="flex flex-col items-start text-left">
                <h3 className="font-bold text-base text-[#0E2430] mb-1.5">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Image */}
        <div className="lg:col-span-6 flex items-center justify-center w-full">
          <div className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden">
            <Image
              src="/images/teams/7.png"
              alt="For professionals and firms illustration showing structured requirements, clear scopes, and collaborative engagement workspace"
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
