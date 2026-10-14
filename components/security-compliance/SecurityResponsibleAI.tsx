"use client";

import React from "react";
import { Check, X } from "lucide-react";

const AI_ASSIST_ITEMS = [
  "Translate a need into skills or categories",
  "Surface relevant professionals",
  "Summarize proposals to engagement information",
  "Draft contract or workflow suggestions",
  "Surface risk signals for review",
  "Explain matching factors",
];

const NEVER_FINAL_ITEMS = [
  "Professional selection",
  "Contract approval",
  "Discretion verification",
  "Payment release",
  "Dispute outcomes",
  "Policy exceptions or suspension",
];

export default function SecurityResponsibleAI() {
  return (
    <section className="relative w-full bg-white text-[#0D1C27] px-6 sm:px-10 lg:px-16 xl:px-20 py-16 lg:py-24 overflow-hidden border-b border-gray-100">
      <div className="max-w-7xl w-full mx-auto">
        {/* Tag line */}
        <div className="flex items-center gap-2 mb-3">
          <span className="w-4 h-[2px] bg-[#0B6657]" />
          <span className="text-xs sm:text-[13px] font-bold text-[#0B6657] tracking-wide">
            Responsible AI & human authority
          </span>
        </div>

        {/* Heading */}
        <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#0D1C27] tracking-tight mb-3">
          AI can assist the process. Accountability stays explicit.
        </h2>

        {/* Subtitle */}
        <p className="text-[#5A6A78] text-sm sm:text-base leading-relaxed mb-12 max-w-2xl">
          Every consequential outcome is labeled with who decided it.
        </p>

        {/* 3 Panels Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Panel 1: AI May Assist (4 cols) */}
          <div className="lg:col-span-4 bg-white rounded-2xl p-6 sm:p-7 border border-gray-200/90 shadow-[0_2px_12px_rgba(0,0,0,0.03)] flex flex-col justify-start">
            <div className="flex items-center gap-2 mb-5">
              <Check className="w-4 h-4 text-[#10D096] stroke-[2.5]" />
              <h3 className="text-sm sm:text-[15px] font-bold text-[#0D1C27]">
                AI may assist
              </h3>
            </div>

            <ul className="space-y-3 text-xs sm:text-[13px] text-[#455A64]">
              {AI_ASSIST_ITEMS.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="text-gray-400 mt-0.5">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Panel 2: Never the final authority (4 cols) */}
          <div className="lg:col-span-4 bg-[#FDF7F0] rounded-2xl p-6 sm:p-7 border border-[#F5E6D3] shadow-[0_2px_12px_rgba(0,0,0,0.02)] flex flex-col justify-start">
            <div className="flex items-center gap-2 mb-5">
              <X className="w-4 h-4 text-[#B45309] stroke-[2.5]" />
              <h3 className="text-sm sm:text-[15px] font-bold text-[#0D1C27]">
                Never the final authority for
              </h3>
            </div>

            <ul className="space-y-3 text-xs sm:text-[13px] text-[#5A6A78]">
              {NEVER_FINAL_ITEMS.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="text-[#D97706] mt-0.5">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Panel 3: Transparency Drawer Mockup (4 cols) */}
          <div className="lg:col-span-4 bg-white rounded-2xl p-6 sm:p-7 border border-gray-200/90 shadow-[0_4px_24px_rgba(0,0,0,0.04)] flex flex-col justify-between">
            <div>
              <span className="text-[11px] font-bold text-[#5A6A78] uppercase tracking-wider block mb-3">
                Transparency drawer
              </span>

              <h4 className="text-sm sm:text-[15px] font-bold text-[#0D1C27] mb-4">
                Why did this suggestion appear?
              </h4>

              <div className="space-y-3 text-xs sm:text-[13px] leading-relaxed">
                <div>
                  <span className="font-bold text-[#0D1C27] mr-1">
                    Inputs considered:
                  </span>
                  <span className="text-[#5A6A78]">
                    your stated need, selected filters, published service data
                  </span>
                </div>

                <div>
                  <span className="font-bold text-[#0D1C27] mr-1">
                    AI influence:
                  </span>
                  <span className="text-[#5A6A78]">
                    materially shaped the ranking of suggestions
                  </span>
                </div>

                <div>
                  <span className="font-bold text-[#0D1C27] mr-1">
                    Responsible actor:
                  </span>
                  <span className="text-[#5A6A78]">
                    you choose; nothing is selected for you
                  </span>
                </div>
              </div>
            </div>

            {/* Badges at bottom */}
            <div className="flex items-center gap-2 flex-wrap pt-5 mt-5 border-t border-gray-100">
              <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-[#E8F0FE] text-[#1D4ED8]">
                Human decision
              </span>
              <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-[#F1F3F0] text-[#3B4D5B]">
                Policy decision
              </span>
              <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-[#F3E8FF] text-[#7E22CE]">
                AI-assisted
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
