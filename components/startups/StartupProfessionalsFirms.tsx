"use client";

import React from "react";
import Image from "next/image";

interface FirmPillar {
  title: string;
  desc: string;
}

const PILLARS: FirmPillar[] = [
  {
    title: "Credibility",
    desc: "Show capability and explicit verification facts, with no hidden score.",
  },
  {
    title: "Qualified demand",
    desc: "Appear for relevant needs. No promised lead volume.",
  },
  {
    title: "Clear brief",
    desc: "Get structured context before proposing, as the buyer shares it.",
  },
  {
    title: "Clear engagement",
    desc: "Proposal, scope, contract, milestones and change records, not gig units.",
  },
  {
    title: "Payment visibility",
    desc: "See supported payment state and what is blocking release.",
  },
  {
    title: "Delivery record",
    desc: "Build a durable history of completed engagements.",
  },
];

export default function StartupProfessionalsFirms() {
  return (
    <section className="relative w-full bg-[#F3F4F0] text-[#10212B] px-6 sm:px-10 lg:px-20 py-24 border-t border-gray-200/80">
      <div className="max-w-[1136px] w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        {/* Left Column: Heading & 6 Pillars Grid */}
        <div className="lg:col-span-7 flex flex-col">
          {/* Eyebrow */}
          <div className="flex items-center gap-2 mb-3">
            <span className="w-5 h-[2px] bg-[#0B6657]" />
            <span className="text-xs md:text-sm font-semibold tracking-wide text-[#0B6657]">
              For professionals & firms
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-bold text-[#10212B] tracking-tight leading-[1.12] mb-3">
            Win startup work on evidence, not volume.
          </h2>

          <p className="text-[#56636B] text-base md:text-lg leading-relaxed font-normal mb-8">
            Be discoverable for relevant startup needs, receive structured context before you propose, and keep every engagement on a clear record.
          </p>

          {/* 2x3 Grid matching Figma */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
            {PILLARS.map((item, idx) => (
              <div key={idx} className="flex flex-col">
                <h3 className="text-sm sm:text-base font-bold text-[#10212B] mb-1">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-[13px] text-[#56636B] leading-relaxed font-normal">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Visual Preview */}
        <div className="lg:col-span-5 flex justify-center">
          <div className="relative w-full max-w-[486px] rounded-3xl overflow-hidden border border-gray-200/90 bg-white shadow-sm">
            <Image
              src="/images/startups/professionals-firms-card.png"
              alt="For Professionals and Firms"
              width={486}
              height={510}
              className="w-full h-auto object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
