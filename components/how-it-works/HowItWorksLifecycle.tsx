"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Stage {
  number: number;
  name: string;
  summary: string;
  buyer: string;
  professional: string;
  recordCreated: string;
}

const stages: Stage[] = [
  {
    number: 1,
    name: "Describe",
    summary:
      "Start with the outcome, expertise and context you need, or publish the services you provide.",
    buyer: "Search or post the outcome, context and constraints.",
    professional: "Publish services, expertise and availability.",
    recordCreated: "Requirement or search context.",
  },
  {
    number: 2,
    name: "Discover & Evaluate",
    summary:
      "Search and compare professionals, or review incoming demand against capability and terms.",
    buyer:
      "Search by capability, location, rate and availability; compare profiles and evidence.",
    professional:
      "Receive relevant inquiries; review buyer context and requirements.",
    recordCreated: "Shortlist, profile views and interaction audit.",
  },
  {
    number: 3,
    name: "Propose & Define",
    summary:
      "Collaborate on statement of work, milestone definitions, deliverables and commercial terms.",
    buyer:
      "Review detailed proposals, negotiate milestones and clarify deliverable acceptance criteria.",
    professional:
      "Submit structured proposals with scoped milestones, timeline and pricing.",
    recordCreated: "Proposal version history and agreed statement of work.",
  },
  {
    number: 4,
    name: "Approve & Contract",
    summary:
      "Route through internal governance authorities and execute legally binding agreements.",
    buyer:
      "Obtain required organizational sign-offs and execute digital contracts.",
    professional:
      "Counter-sign governed agreements with explicit scope protection.",
    recordCreated:
      "Executed contract, signature logs and approval authority records.",
  },
  {
    number: 5,
    name: "Fund, Deliver & Accept",
    summary:
      "Secure funds in protected escrow, track milestone progress and review submitted deliverables.",
    buyer:
      "Deposit funds into protected milestone escrow; review deliverables and approve release.",
    professional:
      "Deliver milestone work; request acceptance against clear criteria.",
    recordCreated:
      "Funding receipts, delivery audit trail and release authorization.",
  },
  {
    number: 6,
    name: "Complete & Retain",
    summary:
      "Conclude engagement, release final milestone funds and archive complete immutable records.",
    buyer:
      "Provide governed feedback and export comprehensive engagement records for compliance.",
    professional:
      "Receive final payouts and add verified engagement evidence to professional standing.",
    recordCreated:
      "Complete engagement dossier, audit trail and compliance archive.",
  },
];

export default function HowItWorksLifecycle() {
  const [activeStage, setActiveStage] = useState(0);
  const current = stages[activeStage];

  return (
    <section className="relative w-full bg-[#F3F4F0] text-[#0D1C27] px-6 sm:px-10 lg:px-16 xl:px-20 py-16 lg:py-24 overflow-hidden border-t border-gray-200/50">
      <div className="max-w-7xl w-full mx-auto">
        {/* Section Header */}
        <div className="max-w-3xl mb-12 lg:mb-16">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-[#0B6657] font-semibold text-xs sm:text-sm tracking-wide">
              — The lifecycle
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-bold tracking-tight text-[#0D1C27] mb-3 leading-[1.15]">
            Six connected stages.
          </h2>

          <p className="text-[#5A6A78] text-sm sm:text-base leading-relaxed">
            Select a stage to see what each side does and what record it
            creates. This explains the flow; it isn&apos;t a progress tracker.
          </p>
        </div>

        {/* Stepper Timeline Bar */}
        <div className="relative mb-10 overflow-x-auto pb-4 pt-2 -mx-2 px-2">
          {/* Connecting Line */}
          <div className="absolute top-[20px] left-[32px] right-[32px] h-[2px] bg-gray-300 hidden sm:block z-0" />

          <div className="flex items-start justify-between min-w-[700px] relative z-10">
            {stages.map((stage, idx) => {
              const isActive = idx === activeStage;
              return (
                <button
                  key={stage.number}
                  onClick={() => setActiveStage(idx)}
                  className="flex flex-col items-center group cursor-pointer focus:outline-none flex-1 px-1 transition-all"
                  aria-selected={isActive}
                >
                  {/* Step Circle Indicator */}
                  <div
                    className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-xs sm:text-sm font-bold transition-all shadow-sm ${
                      isActive
                        ? "bg-[#0B6657] text-white ring-4 ring-[#0B6657]/20 scale-105"
                        : "bg-white text-gray-500 border border-gray-200 group-hover:border-gray-400 group-hover:text-gray-800"
                    }`}
                  >
                    {stage.number}
                  </div>

                  {/* Step Label */}
                  <span
                    className={`mt-3 text-xs sm:text-[13px] text-center leading-tight transition-colors ${
                      isActive
                        ? "font-bold text-[#0D1C27]"
                        : "text-[#627786] group-hover:text-[#0D1C27] font-medium"
                    }`}
                  >
                    {stage.name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Stage Content Card */}
        <div className="relative w-full bg-white rounded-2xl sm:rounded-3xl p-6 sm:p-8 lg:p-10 border border-gray-200/80 shadow-sm transition-all">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.number}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
            >
              {/* Left Column: Stage Info */}
              <div className="lg:col-span-5 flex flex-col justify-center">
                <div className="text-xs font-bold text-[#0B6657] mb-2 tracking-wider">
                  — Stage {current.number} of 6
                </div>
                <h3 className="text-2xl sm:text-3xl font-bold text-[#0D1C27] mb-3">
                  {current.name}
                </h3>
                <p className="text-[#5A6A78] text-sm sm:text-base leading-relaxed">
                  {current.summary}
                </p>
              </div>

              {/* Right Column: 3 Role Cards */}
              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
                {/* Buyer Card */}
                <div className="bg-[#F8F9F7] rounded-xl p-4 sm:p-5 border border-gray-200/70 flex flex-col">
                  <span className="text-xs font-bold text-[#0B6657] mb-2 tracking-wide">
                    Buyer
                  </span>
                  <p className="text-xs sm:text-[13px] text-[#2C3E50] leading-relaxed">
                    {current.buyer}
                  </p>
                </div>

                {/* Professional Card */}
                <div className="bg-[#F8F9F7] rounded-xl p-4 sm:p-5 border border-gray-200/70 flex flex-col">
                  <span className="text-xs font-bold text-[#0B6657] mb-2 tracking-wide">
                    Professional
                  </span>
                  <p className="text-xs sm:text-[13px] text-[#2C3E50] leading-relaxed">
                    {current.professional}
                  </p>
                </div>

                {/* Record Created Card */}
                <div className="bg-[#F8F9F7] rounded-xl p-4 sm:p-5 border border-gray-200/70 flex flex-col">
                  <span className="text-xs font-bold text-[#0B6657] mb-2 tracking-wide">
                    Record created
                  </span>
                  <p className="text-xs sm:text-[13px] text-[#2C3E50] leading-relaxed">
                    {current.recordCreated}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
