"use client";

import React, { useState } from "react";
import Image from "next/image";

export default function EveryStatusAnswersFiveQuestions() {
  const [selectedControl, setSelectedControl] = useState(0);

  const controls = [
    {
      title: "Professional eligibility",
      status: "Ready",
      statusStyle: "bg-[#EAF2F0] text-[#0A6660] border-[#C5DFDC]",
      questions: [
        {
          q: "What is being controlled?",
          a: "Professional eligibility for regulated advisory · family: Trust & eligibility.",
        },
        {
          q: "Why does it apply?",
          a: "The engagement's service category requires verified eligibility (approved rationale category).",
        },
        {
          q: "What is the current state?",
          a: "Ready — satisfied for the evaluated context and version.",
        },
        {
          q: "Where did this state come from?",
          a: "Trust & Verification · eligibility record · as of [timestamp].",
        },
        {
          q: "What can I do next?",
          a: "No action needed. Re-checks automatically if the participant or jurisdiction changes.",
        },
      ],
    },
    {
      title: "Budget approval",
      status: "Pending decision",
      statusStyle: "bg-[#FEF3C7] text-[#92400E] border-[#FDE68A]",
      questions: [
        {
          q: "What is being controlled?",
          a: "Spend threshold and financial approval · family: Authority & approvals.",
        },
        {
          q: "Why does it apply?",
          a: "The engagement value exceeds standard departmental spending authorization limits.",
        },
        {
          q: "What is the current state?",
          a: "Pending decision — awaiting designated approver review in queue.",
        },
        {
          q: "Where did this state come from?",
          a: "Approval Workflows · active decision packet · as of [timestamp].",
        },
        {
          q: "What can I do next?",
          a: "Review packet details, inspect version changes, and approve, reject, or return.",
        },
      ],
    },
    {
      title: "Contract scope review",
      status: "Stale",
      statusStyle: "bg-[#FEE2E2] text-[#991B1B] border-[#FCA5A5]",
      questions: [
        {
          q: "What is being controlled?",
          a: "Contract version agreement scope · family: Contract & scope.",
        },
        {
          q: "Why does it apply?",
          a: "A material edit was made to the SOW after initial review, superseding prior approval.",
        },
        {
          q: "What is the current state?",
          a: "Stale — requires updated evaluation and re-approval for version v5.",
        },
        {
          q: "Where did this state come from?",
          a: "Contracts / SOW · delta change log · as of [timestamp].",
        },
        {
          q: "What can I do next?",
          a: "Inspect the version delta, review modified clauses, and submit a decision for v5.",
        },
      ],
    },
    {
      title: "Data-handling attestation",
      status: "Unknown",
      statusStyle: "bg-neutral-100 text-[#777777] border-[#E6E2D8]",
      questions: [
        {
          q: "What is being controlled?",
          a: "Security and data protection compliance · family: Evidence & records.",
        },
        {
          q: "Why does it apply?",
          a: "Handling sensitive enterprise records requires active compliance attestation.",
        },
        {
          q: "What is the current state?",
          a: "Unknown — missing required attestation record for the current participant.",
        },
        {
          q: "Where did this state come from?",
          a: "Policy Engine · missing attestation flag · as of [timestamp].",
        },
        {
          q: "What can I do next?",
          a: "Request attestation or provide required documentation to clear the control blocker.",
        },
      ],
    },
  ];

  const currentData = controls[selectedControl];

  return (
    <section className="bg-white text-[#1A1A1A] py-24 px-6 md:px-12 flex flex-col items-center justify-start font-sans antialiased overflow-hidden">
      <div className="max-w-7xl w-full flex flex-col">
        {/* Top Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            {/* Top Tag */}
            <div className="flex items-center gap-3 mb-6">
              <span className="w-6 h-[1px] bg-[#0A6660]"></span>
              <span className="text-[#0A6660] text-xs font-semibold tracking-[0.2em] uppercase">
                HOW CONTROL STATE WORKS
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold text-left tracking-tight max-w-2xl leading-[1.08]">
              Every status answers{" "}
              <span className="text-[#0A6660] font-semibold block sm:inline">
                five questions.
              </span>
            </h1>
          </div>

          {/* Subtitle Note */}
          <p className="text-[#555555] text-xs sm:text-sm max-w-xs leading-relaxed md:text-right">
            Pick a control to see its explanation. Never color alone; never a
            composite score.
          </p>
        </div>

        {/* Main Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start w-full">
          {/* Left Column: Interactive Controls List + Image */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="flex flex-col gap-3">
              {controls.map((item, index) => {
                const isActive = selectedControl === index;
                return (
                  <button
                    key={index}
                    onClick={() => setSelectedControl(index)}
                    className={`w-full px-6 py-4 rounded-2xl flex items-center justify-between text-left transition-all border cursor-pointer shadow-sm ${
                      isActive
                        ? "bg-[#111827] text-white border-[#111827] shadow-md"
                        : "bg-white text-[#1A1A1A] border-[#E6E2D8] hover:border-[#0A6660]/40"
                    }`}
                  >
                    <span className="text-xs sm:text-sm font-semibold">
                      {item.title}
                    </span>
                    <span
                      className={`px-3 py-1 rounded-full text-[10px] font-mono font-medium border ${
                        isActive
                          ? "bg-[#FEF3C7] text-[#92400E] border-[#FDE68A]"
                          : item.statusStyle
                      }`}
                    >
                      {item.status}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Bottom Image Thumbnail */}
            <div className="relative rounded-3xl overflow-hidden aspect-[16/10] w-full bg-neutral-200 border border-[#E6E2D8] shadow-sm mt-4">
              <Image
                src="/images/eng/9.png"
                alt="Control state workspace"
                fill
                className="object-cover"
              />
            </div>
          </div>

          {/* Right Column: 5 Questions Detailed Table/Rows */}
          <div className="lg:col-span-7 bg-white rounded-3xl border border-[#E6E2D8] shadow-sm p-6 sm:p-8 flex flex-col">
            {currentData.questions.map((item, index) => {
              const numStr = String(index + 1).padStart(2, "0");
              return (
                <div
                  key={index}
                  className="grid grid-cols-1 sm:grid-cols-12 gap-4 py-5 border-b border-[#F2EFE9] last:border-0 last:pb-0 items-start"
                >
                  {/* Number & Question Title */}
                  <div className="sm:col-span-5 flex items-center gap-4">
                    <span className="font-mono text-base font-semibold text-[#0A6660]">
                      {numStr}
                    </span>
                    <span className="text-xs sm:text-sm font-semibold text-[#1A1A1A]">
                      {item.q}
                    </span>
                  </div>

                  {/* Answer Text */}
                  <div className="sm:col-span-7 text-xs sm:text-sm text-[#555555] leading-relaxed">
                    {item.a}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
