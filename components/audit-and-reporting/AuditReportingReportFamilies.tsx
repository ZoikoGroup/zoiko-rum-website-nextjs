"use client";

import React, { useState } from "react";
import { ArrowRight } from "lucide-react";

type ReportFamily = {
  num: string;
  title: string;
  question: string;
  tags: string[];
};

const FAMILIES: ReportFamily[] = [
  {
    num: "01",
    title: "Engagement Governance",
    question: "What governed work is active, complete, blocked or under exception?",
    tags: ["Active status", "Policy profile", "Health gate", "Scope baseline", "Lead role", "Exceptions"],
  },
  {
    num: "02",
    title: "Approvals & Authority",
    question: "What decisions were required, who decided, and where are bottlenecks or returns?",
    tags: ["Decision type", "Approver role", "Outcome", "Stage", "Authority", "Time"],
  },
  {
    num: "03",
    title: "Contract & Change",
    question: "Which agreement versions, SOW changes and amendments occurred?",
    tags: ["Contract version", "Change order", "Signatories", "Effective date", "Scope delta", "Status"],
  },
  {
    num: "04",
    title: "Delivery & Acceptance",
    question: "How are milestones, deliverables and acceptance events progressing?",
    tags: ["Milestone", "Deliverable", "Validation", "Sign-off", "Timestamp", "Evidence ref"],
  },
  {
    num: "05",
    title: "Payment-State References",
    question: "Which engagement events are associated with funding, release, hold or refund states?",
    tags: ["Ledger ref", "Milestone link", "Funding state", "Release trigger", "Settlement", "Escrow"],
  },
  {
    num: "06",
    title: "Exceptions & Disputes",
    question: "Where were exceptions or disputes raised and how did state change?",
    tags: ["Exception ID", "Waiver dossier", "Jurisdiction", "Review quorum", "Resolution", "Closeout"],
  },
  {
    num: "07",
    title: "Trust / Verification Events",
    question: "Which permitted trust-state changes affected eligibility or records?",
    tags: ["Actor ID", "Verification", "Credential audit", "Jurisdiction", "Compliance", "Validity"],
  },
  {
    num: "08",
    title: "Portfolio Completion",
    question: "What completed engagements left complete or partial evidence records?",
    tags: ["Portfolio group", "Completed", "Completeness", "Retention", "Manifest hash", "Archive"],
  },
];

export default function AuditReportingReportFamilies() {
  const [selectedNum, setSelectedNum] = useState<string>("02");
  const selectedFamily = FAMILIES.find((f) => f.num === selectedNum) || FAMILIES[1];

  return (
    <section id="report-families" className="w-full bg-[#F6F4EE] py-16 lg:py-24 border-b border-stone-200/80">
      <div className="w-full max-w-[1344px] mx-auto px-6 sm:px-8 flex flex-col justify-start items-start gap-8">
        {/* Section Header */}
        <div className="w-full max-w-[740px] flex flex-col gap-4">
          <div className="inline-flex items-center gap-2.5">
            <div className="w-4 h-px bg-teal-800" />
            <div className="text-teal-800 text-xs font-normal font-['Geist_Mono'] uppercase leading-5 tracking-widest">
              Report families
            </div>
          </div>

          <div className="flex flex-col">
            <h2 className="text-gray-900 text-4xl sm:text-5xl font-semibold font-['Geist'] leading-tight sm:leading-[56px]">
              Start from the decision
            </h2>
            <div className="text-gray-900 text-5xl sm:text-6xl font-normal font-['Instrument_Serif'] italic leading-tight sm:leading-[60px]">
              you need to make.
            </div>
          </div>
        </div>

        {/* 2-Column Main Layout */}
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: 8 Report Family Cards Grid (7 cols on lg) */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {FAMILIES.map((family) => {
              const isSelected = family.num === selectedNum;
              return (
                <button
                  key={family.num}
                  type="button"
                  onClick={() => setSelectedNum(family.num)}
                  className={`w-full min-h-[140px] p-5 rounded-2xl border text-left transition-all cursor-pointer flex flex-col justify-between ${
                    isSelected
                      ? "bg-gray-900 text-white border-gray-900 shadow-md"
                      : "bg-white text-gray-900 border-stone-200 hover:border-stone-300"
                  }`}
                >
                  <div className={`text-sm font-normal font-['Geist_Mono'] leading-5 ${isSelected ? "text-gray-400" : "text-stone-500"}`}>
                    {family.num}
                  </div>
                  <div className="my-1">
                    <h3 className={`text-sm font-semibold font-['Geist'] leading-5 ${isSelected ? "text-white" : "text-gray-900"}`}>
                      {family.title}
                    </h3>
                  </div>
                  <p className={`text-xs font-normal font-['Geist'] leading-relaxed ${isSelected ? "text-gray-300" : "text-stone-500"}`}>
                    {family.question}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Right: Selected Family Preview Card (5 cols on lg) */}
          <div className="lg:col-span-5 bg-white rounded-3xl border border-stone-200/90 shadow-sm overflow-hidden flex flex-col">
            {/* Visual Top Block */}
            <div className="w-full h-52 bg-[#D7CEC7] relative overflow-hidden">
              <div className="w-full h-full shadow-[inset_0px_0px_0px_1px_rgba(20,26,33,0.06)]" />
            </div>

            {/* Content Area */}
            <div className="p-6 sm:p-7 flex flex-col gap-4">
              {/* Eyebrow */}
              <div className="inline-flex items-center gap-2.5">
                <div className="w-4 h-px bg-teal-800" />
                <span className="text-teal-800 text-xs font-normal font-['Geist_Mono'] uppercase leading-5 tracking-widest">
                  Report family
                </span>
                <span className="text-teal-800 text-xs font-normal font-['Geist_Mono'] uppercase leading-5 tracking-widest">
                  {selectedFamily.num}
                </span>
              </div>

              {/* Title */}
              <h3 className="text-gray-900 text-2xl font-semibold font-['Geist'] leading-9">
                {selectedFamily.title}
              </h3>

              {/* Question Quote */}
              <p className="text-gray-900 text-xl font-normal font-['Instrument_Serif'] italic leading-7">
                &ldquo;{selectedFamily.question}&rdquo;
              </p>

              {/* Tag Pills */}
              <div className="flex flex-wrap gap-2 pt-1">
                {selectedFamily.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 bg-[#F8F7F4] rounded-md border border-stone-200 text-gray-800 text-xs font-normal font-['Geist'] leading-5"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Open Report Action */}
              <div className="pt-4 mt-2">
                <button
                  type="button"
                  className="inline-flex items-center gap-2 text-gray-900 hover:text-teal-800 text-base font-semibold font-['Geist'] transition-colors group cursor-pointer"
                >
                  <span>Open report</span>
                  <ArrowRight className="w-4 h-4 text-teal-800 group-hover:translate-x-0.5 transition-transform" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Banner: Explainable signals */}
        <div className="w-full bg-[#0B151E] rounded-2xl px-5 sm:px-6 py-4 flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-8">
          <div className="text-[#D4A276] text-xs font-medium font-['Geist_Mono'] uppercase tracking-wider shrink-0">
            Explainable signals
          </div>
          <div className="text-white text-sm sm:text-base font-normal font-['Geist'] leading-relaxed">
            No single cross-platform risk score. Reports use explicit counts, states, exceptions and evidence dimensions.
          </div>
        </div>
      </div>
    </section>
  );
}
