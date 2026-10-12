"use client";

import React from "react";
import Image from "next/image";

const AI_MAY_ASSIST = [
  "Turn a plain-language need into suggested categories you review",
  "Explain visible matching factors and organize results",
  "Summarize proposals and scope differences",
  "Draft brief language or questions for a professional",
  "Flag missing information for your review",
];

const AI_MUST_NOT = [
  "Decide which professional or firm you select",
  "Infer or use protected or sensitive attributes",
  "Approve contracts, changes, acceptance, release, refunds or disputes",
  "Invent credentials or reach legal or compliance conclusions",
  "Turn a risk signal into an unexplained rejection or fit score",
];

export default function StartupResponsibleAI() {
  return (
    <section className="relative w-full bg-[#F3F4F0] text-[#10212B] px-6 sm:px-10 lg:px-20 py-24 border-t border-gray-200/80">
      <div className="max-w-[1136px] w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Left Column: Eyebrow, Heading & Lede */}
        <div className="lg:col-span-5 flex flex-col justify-start">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-5 h-[2px] bg-[#0B6657]" />
            <span className="text-xs md:text-sm font-semibold tracking-wide text-[#0B6657]">
              Responsible AI
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-bold text-[#10212B] tracking-tight leading-[1.12] mb-3">
            Faster with AI. Decisions stay yours.
          </h2>

          <p className="text-[#56636B] text-base md:text-[17px] leading-relaxed font-normal">
            Assistance can improve speed. Accountable people and authoritative product rules remain the decision-makers for commercial, financial, trust and governance actions.
          </p>
        </div>

        {/* Right Column: 2 Cards Side-by-Side */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Card 1: AI may assist (White Card) */}
          <div className="rounded-2xl bg-white border border-gray-200/90 p-6 shadow-2xs flex flex-col">
            <div className="flex items-center gap-2.5 pb-3.5 border-b border-gray-100 mb-4">
              <Image
                src="/images/startups/ai-assist-check.svg"
                alt="AI May Assist"
                width={16}
                height={16}
                className="w-4 h-4"
              />
              <h3 className="text-base font-bold text-[#10212B]">
                AI may assist
              </h3>
            </div>

            <ul className="space-y-3">
              {AI_MAY_ASSIST.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2 text-xs sm:text-[13px] text-[#10212B] leading-relaxed">
                  <span className="text-[#10212B] font-bold select-none">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Card 2: AI must not (Warm Cream Card) */}
          <div className="rounded-2xl bg-[#FBF7F1] border border-[#F2ECE1] p-6 shadow-2xs flex flex-col">
            <div className="flex items-center gap-2.5 pb-3.5 border-b border-[#EFE8DD] mb-4">
              <Image
                src="/images/startups/ai-never-cross.svg"
                alt="AI Must Not"
                width={16}
                height={16}
                className="w-4 h-4"
              />
              <h3 className="text-base font-bold text-[#10212B]">
                AI must not
              </h3>
            </div>

            <ul className="space-y-3">
              {AI_MUST_NOT.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2 text-xs sm:text-[13px] text-[#10212B] leading-relaxed">
                  <span className="text-[#10212B] font-bold select-none">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
