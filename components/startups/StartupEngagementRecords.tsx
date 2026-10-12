"use client";

import React from "react";

interface RecordCard {
  tag: string;
  title: string;
  desc: string;
}

const CARDS: RecordCard[] = [
  {
    tag: "Summary",
    title: "Engagement summary",
    desc: "Outcome, selected professional or firm, contract version, milestone completion, payment summary and closure state.",
  },
  {
    tag: "Record",
    title: "Connected record",
    desc: "Proposal, executed agreement, scope versions, milestones, changes, decisions and payment events, each linked to its source.",
  },
  {
    tag: "Reuse",
    title: "Start a similar need",
    desc: "Pre-fills structure only. Confidential attachments and past legal or commercial terms are never copied; you review before reuse.",
  },
  {
    tag: "Template",
    title: "Reusable brief",
    desc: "Save a brief you can adapt next time, without it becoming organization-wide policy.",
  },
];

export default function StartupEngagementRecords() {
  return (
    <section className="relative w-full bg-white text-[#10212B] px-6 sm:px-10 lg:px-20 py-24 border-t border-gray-200/80">
      <div className="max-w-[1136px] w-full mx-auto">
        {/* Eyebrow */}
        <div className="flex items-center gap-2 mb-3">
          <span className="w-5 h-[2px] bg-[#0B6657]" />
          <span className="text-xs md:text-sm font-semibold tracking-wide text-[#0B6657]">
            Keep the record, reuse the learning
          </span>
        </div>

        {/* Heading & Lede */}
        <div className="max-w-3xl mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-bold text-[#10212B] tracking-tight leading-[1.12] mb-3">
            What a completed engagement leaves behind.
          </h2>
          <p className="text-[#56636B] text-base md:text-lg leading-relaxed font-normal">
            When work is complete, keep a clearer record of the proposal, agreement, changes, milestones and relevant payment events.
          </p>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {CARDS.map((card, idx) => (
            <div
              key={idx}
              className="flex flex-col justify-start p-6 rounded-2xl bg-white border border-gray-200/90 shadow-2xs hover:shadow-md transition-shadow min-h-[240px]"
            >
              <span className="text-xs font-semibold text-[#56636B] mb-2 block">
                {card.tag}
              </span>
              <h3 className="text-base sm:text-lg font-bold text-[#10212B] mb-2.5">
                {card.title}
              </h3>
              <p className="text-xs sm:text-[13px] text-[#56636B] leading-relaxed font-normal">
                {card.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
