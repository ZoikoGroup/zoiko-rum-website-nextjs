"use client";

import React, { useState } from "react";
import Link from "next/link";

interface QuestionTab {
  id: string;
  question: string;
  directAnswerTitle: string;
  directAnswerBody: string;
  ctaText: string;
  ctaHref: string;
}

const QUESTION_TABS: QuestionTab[] = [
  {
    id: "who-operates",
    question: "Who operates Zoikorum?",
    directAnswerTitle: "Who operates Zoikorum?",
    directAnswerBody:
      "Zoikorum™ is operated by Zoiko Tech Inc., a Zoiko Group company.",
    ctaText: "About Zoikorum",
    ctaHref: "#about-zoikorum",
  },
  {
    id: "separate-legal-company",
    question: "Is Zoikorum a separate legal company?",
    directAnswerTitle: "Is Zoikorum a separate legal company?",
    directAnswerBody:
      "Zoikorum is a marketplace platform operated directly by Zoiko Tech Inc., rather than a standalone independent corporate entity.",
    ctaText: "Corporate Structure",
    ctaHref: "#corporate-structure",
  },
  {
    id: "who-owns-zoiko-tech",
    question: "Who owns Zoiko Tech Inc.?",
    directAnswerTitle: "Who owns Zoiko Tech Inc.?",
    directAnswerBody:
      "Zoiko Tech Inc. is a Zoiko Group company, operating under established group governance and compliance frameworks.",
    ctaText: "View Legal Disclosures",
    ctaHref: "#legal-disclosures",
  },
  {
    id: "are-professionals-employees",
    question: "Are professionals Zoikorum employees?",
    directAnswerTitle: "Are professionals Zoikorum employees?",
    directAnswerBody:
      "No. Independent professionals engaged on the platform maintain separate service relationships rather than employee contracts.",
    ctaText: "Engagement Guidance",
    ctaHref: "#engagement-guidance",
  },
  {
    id: "where-is-zoikorum-based",
    question: "Where is Zoikorum based?",
    directAnswerTitle: "Where is Zoikorum based?",
    directAnswerBody:
      "Official entity registration, jurisdiction details, and operational addresses are maintained in source-verified regulatory notices.",
    ctaText: "Regulatory Notices",
    ctaHref: "#regulatory-notices",
  },
];

export default function WhoOperatesZoikorumSection() {
  const [activeTabId, setActiveTabId] = useState<string>("who-operates");

  const activeTab =
    QUESTION_TABS.find((tab) => tab.id === activeTabId) || QUESTION_TABS[0];

  return (
    <section
      id="who-operates-zoikorum"
      className="w-full bg-[#F7F5F0] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Heading & Direct Answer Box */}
        <div className="lg:col-span-5 flex flex-col gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
              <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
                WHO OPERATES ZOIKORUM?
              </span>
            </div>

            <h2 className="text-4xl sm:text-[52px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.08]">
              One relationship <br />
              model <span className="text-[#0E5A44]">— used</span> <br />
              <span className="text-[#0E5A44]">everywhere.</span>
            </h2>
          </div>

          {/* Direct Answer Card */}
          <div className="bg-white rounded-[28px] p-6 sm:p-8 border border-black/10 shadow-[0_4px_12px_#0000001A] flex flex-col gap-3">
            <span className="text-[10px] font-mono font-bold tracking-widest text-[#0E5A44] uppercase">
              DIRECT ANSWER
            </span>
            <p className="text-xs sm:text-[13px] text-[#4B5563] leading-relaxed font-normal">
              Zoikorum is the public marketplace and professional-engagement
              platform operated by Zoiko Tech Inc. Approved public sources
              describe Zoiko Tech Inc. as a Zoiko Group company. This page does
              not infer undisclosed ownership or subsidiary relationships.
            </p>
          </div>
        </div>

        {/* Right Column: Split Interactive Panel (Tabs Left / Content Right) */}
        <div className="lg:col-span-7 bg-white rounded-[32px] border border-black/10 shadow-[0_4px_12px_#0000001A] overflow-hidden grid grid-cols-1 sm:grid-cols-12 items-stretch min-h-[420px]">
          {/* Question Tabs (Left Sub-column) */}
          <div className="sm:col-span-5 border-b sm:border-b-0 sm:border-r border-black/10 flex flex-col divide-y divide-black/10 bg-[#FCFBF9]">
            {QUESTION_TABS.map((tab) => {
              const isActive = activeTabId === tab.id;

              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTabId(tab.id)}
                  className={`p-4 text-left transition-colors cursor-pointer ${
                    isActive
                      ? "bg-[#0F151B] text-white font-semibold"
                      : "bg-[#FCFBF9] text-[#4B5563] hover:bg-gray-50 hover:text-[#111827]"
                  }`}
                >
                  <span className="text-xs sm:text-[12.5px] leading-snug block">
                    {tab.question}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Direct Answer Output Area (Right Sub-column) */}
          <div className="sm:col-span-7 p-6 sm:p-10 flex flex-col justify-center items-start gap-6 bg-white">
            <div className="flex items-center gap-2">
              <span className="w-3.5 h-[1.5px] bg-[#0E5A44]" />
              <span className="text-[10px] font-mono font-bold tracking-widest text-[#0E5A44] uppercase">
                DIRECT ANSWER
              </span>
            </div>

            <div className="flex flex-col gap-3">
              <h3 className="text-base sm:text-lg font-bold text-[#111827]">
                {activeTab.directAnswerTitle}
              </h3>
              <p className="text-xs sm:text-sm text-[#4B5563] leading-relaxed font-normal">
                {activeTab.directAnswerBody}
              </p>
            </div>

            <Link
              href={activeTab.ctaHref}
              className="inline-flex items-center justify-center bg-[#0F151B] hover:bg-black text-white text-xs font-semibold px-5 py-3 rounded-xl transition-colors cursor-pointer shadow-xs mt-2"
            >
              {activeTab.ctaText}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
