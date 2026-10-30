"use client";

import React, { useState } from "react";
import Link from "next/link";

interface QuestionTab {
  id: string;
  question: string;
  safeAnswerTitle: string;
  safeAnswerBody: string;
  ctaText: string;
  ctaHref: string;
}

const CAREERS_QUESTION_TABS: QuestionTab[] = [
  {
    id: "are-there-open-roles",
    question: "Are there open roles?",
    safeAnswerTitle: "Are there open roles?",
    safeAnswerBody:
      "Yes — 5 current public roles are listed from the live registry.",
    ctaText: "See role availability",
    ctaHref: "#open-roles-list",
  },
  {
    id: "where-can-i-apply",
    question: "Where can I apply?",
    safeAnswerTitle: "Where can I apply?",
    safeAnswerBody:
      "Applications are processed exclusively through official application links attached to each listed role in the live registry.",
    ctaText: "View Open Roles",
    ctaHref: "#open-roles-list",
  },
  {
    id: "can-i-work-remotely",
    question: "Can I work remotely?",
    safeAnswerTitle: "Can I work remotely?",
    safeAnswerBody:
      "Work mode (Remote, Hybrid, or On-site) is specified per position within the individual role specification.",
    ctaText: "Check Remote Roles",
    ctaHref: "#open-roles-list",
  },
  {
    id: "what-is-the-salary",
    question: "What is the salary?",
    safeAnswerTitle: "What is the salary?",
    safeAnswerBody:
      "Compensation ranges and pay structures are published directly within each role's official disclosure listing.",
    ctaText: "Explore Roles",
    ctaHref: "#open-roles-list",
  },
  {
    id: "do-you-sponsor-visas",
    question: "Do you sponsor visas?",
    safeAnswerTitle: "Do you sponsor visas?",
    safeAnswerBody:
      "Visa sponsorship and legal eligibility requirements depend on the employing corporate entity and location.",
    ctaText: "View Eligibility",
    ctaHref: "#open-roles-list",
  },
  {
    id: "how-long-does-hiring-take",
    question: "How long does hiring take?",
    safeAnswerTitle: "How long does hiring take?",
    safeAnswerBody:
      "Standard interview pipelines follow a structured review process outlined in our hiring process documentation.",
    ctaText: "See Hiring Process",
    ctaHref: "#hiring-process",
  },
];

export default function OpenRolesAnswerSection() {
  const [activeTabId, setActiveTabId] = useState<string>(
    "are-there-open-roles",
  );

  const activeTab =
    CAREERS_QUESTION_TABS.find((tab) => tab.id === activeTabId) ||
    CAREERS_QUESTION_TABS[0];

  return (
    <section
      id="direct-answer"
      className="w-full bg-[#F7F5F0] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Heading & Direct Answer Box */}
        <div className="lg:col-span-5 flex flex-col gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
              <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
                ARE THERE OPEN ROLES?
              </span>
            </div>

            <h2 className="text-4xl sm:text-[52px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.08]">
              Answered from the <br />
              live registry <span className="text-[#0E5A44]">— never</span>{" "}
              <br />
              <span className="text-[#0E5A44]">from marketing copy.</span>
            </h2>
          </div>

          {/* Direct Answer Card */}
          <div className="bg-white rounded-[28px] p-6 sm:p-8 border border-black/10 shadow-[0_4px_12px_#0000001A] flex flex-col gap-3">
            <span className="text-[10px] font-mono font-bold tracking-widest text-[#0E5A44] uppercase">
              DIRECT ANSWER
            </span>
            <p className="text-xs sm:text-[13px] text-[#4B5563] leading-relaxed font-normal">
              Current public roles are listed below, counted live from the
              approved role registry. Each role carries its own employer,
              location, work mode and official application link.
            </p>
          </div>
        </div>

        {/* Right Column: Split Interactive Panel (Tabs Left / Content Right) */}
        <div className="lg:col-span-7 bg-white rounded-[32px] border border-black/10 shadow-[0_4px_12px_#0000001A] overflow-hidden grid grid-cols-1 sm:grid-cols-12 items-stretch min-h-[440px]">
          {/* Question Tabs (Left Sub-column) */}
          <div className="sm:col-span-5 border-b sm:border-b-0 sm:border-r border-black/10 flex flex-col divide-y divide-black/10 bg-[#FCFBF9]">
            {CAREERS_QUESTION_TABS.map((tab) => {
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

          {/* Safe Answer Output Area (Right Sub-column) */}
          <div className="sm:col-span-7 p-6 sm:p-10 flex flex-col justify-center items-start gap-6 bg-white">
            <div className="flex items-center gap-2">
              <span className="w-3.5 h-[1.5px] bg-[#0E5A44]" />
              <span className="text-[10px] font-mono font-bold tracking-widest text-[#0E5A44] uppercase">
                SAFE ANSWER
              </span>
            </div>

            <div className="flex flex-col gap-3">
              <h3 className="text-base sm:text-lg font-bold text-[#111827]">
                {activeTab.safeAnswerTitle}
              </h3>
              <p className="text-xs sm:text-sm text-[#4B5563] leading-relaxed font-normal">
                {activeTab.safeAnswerBody}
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
