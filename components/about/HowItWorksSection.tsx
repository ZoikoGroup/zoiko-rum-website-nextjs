"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Stage {
  number: number;
  name: string;
  summary: string;
  buyerExp: string;
  professionalExp: string;
  trustLayer: string;
}

const stages: Stage[] = [
  {
    number: 1,
    name: "Discover",
    summary: "Search by need, expertise and relevant filters.",
    buyerExp: "Search by need, expertise and relevant filters.",
    professionalExp: "Publish professional capabilities and services.",
    trustLayer: "Structured profiles, verification state and eligibility.",
  },
  {
    number: 2,
    name: "Evaluate",
    summary: "Review expertise, evidence and trust signals.",
    buyerExp: "Review expertise, evidence and trust signals.",
    professionalExp: "Present verified credentials, past engagements and references.",
    trustLayer: "Explicit verification levels and current standing records.",
  },
  {
    number: 3,
    name: "Define",
    summary: "Set requirement, scope, milestones and commercial terms.",
    buyerExp: "Define requirements, milestones and commercial terms.",
    professionalExp: "Draft Statements of Work, delivery timelines and acceptance criteria.",
    trustLayer: "Version-controlled scope proposals and mutual acknowledgment logs.",
  },
  {
    number: 4,
    name: "Approve & contract",
    summary: "Complete required approvals and execute agreement.",
    buyerExp: "Route proposals through internal approval hierarchies and sign agreements.",
    professionalExp: "Execute standardized, legally binding commercial contracts.",
    trustLayer: "Role-based authorization checks, digital signatures and audit stamps.",
  },
  {
    number: 5,
    name: "Fund & deliver",
    summary: "Use supported payment arrangements and review delivery.",
    buyerExp: "Fund protected milestones and evaluate submitted deliverables.",
    professionalExp: "Deliver work according to agreed milestones and request acceptance.",
    trustLayer: "Escrow-grade payment protection and delivery acceptance gating.",
  },
  {
    number: 6,
    name: "Complete & retain",
    summary: "Close engagement with a clear record.",
    buyerExp: "Approve final release and store immutable engagement archives.",
    professionalExp: "Receive released milestone funds and accrue portable reputation history.",
    trustLayer: "Permanent audit archive, compliance export files and updated trust status.",
  },
];

export default function HowItWorksSection() {
  const [activeStage, setActiveStage] = useState(0);
  const current = stages[activeStage];

  const handleNext = () => {
    setActiveStage((prev) => (prev + 1) % stages.length);
  };

  const handlePrev = () => {
    setActiveStage((prev) => (prev - 1 + stages.length) % stages.length);
  };

  return (
    <section className="relative w-full bg-white py-20 lg:py-28 border-t border-b border-zinc-300 text-gray-900">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-0">
        
        {/* Section Header */}
        <div className="mb-14">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-5 h-0.5 bg-teal-700 rounded-full" />
            <span className="text-emerald-800 text-base font-semibold tracking-wide">
              How Zoikorum works
            </span>
          </div>
          <h2 className="text-gray-900 text-3xl sm:text-4xl lg:text-[48px] font-bold leading-[1.15] lg:leading-[53px] tracking-tight mb-4">
            One lifecycle, from discovery<br />to a retained record.
          </h2>
          <p className="text-gray-600 text-base sm:text-xl font-normal leading-8">
            Select a stage to see the buyer’s experience, the professional’s experience and the trust layer underneath.
          </p>
        </div>

        {/* Stepper Timeline Navigation */}
        <div className="relative mb-14 overflow-x-auto pb-4">
          {/* Connecting Line */}
          <div className="hidden lg:block absolute top-7 left-12 right-12 h-0.5 bg-zinc-300 z-0" />

          <div className="flex items-start justify-between min-w-[760px] gap-4 relative z-10">
            {stages.map((stage, idx) => {
              const isActive = idx === activeStage;

              return (
                <button
                  key={stage.number}
                  onClick={() => setActiveStage(idx)}
                  className="flex flex-col items-start text-left group flex-1"
                >
                  {/* Number Circle */}
                  <div
                    className={`size-14 rounded-3xl flex items-center justify-center font-bold text-lg transition-all mb-4 ${
                      isActive
                        ? "bg-teal-700 text-white shadow-[0px_0px_0px_8px_rgba(11,110,105,0.12)] scale-105"
                        : "bg-white text-gray-900 outline outline-2 outline-offset-[-2px] outline-stone-300 group-hover:outline-zinc-500"
                    }`}
                  >
                    {stage.number}
                  </div>

                  <h3 className="text-gray-900 text-lg font-bold leading-7 mb-1">
                    {stage.name}
                  </h3>
                  <p className="text-gray-600 text-sm font-normal leading-5 max-w-[170px]">
                    {stage.summary}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Stage Detail Card */}
        <div className="bg-white rounded-3xl p-8 sm:p-10 border border-zinc-300 outline outline-1 outline-offset-[-1px] outline-zinc-300 shadow-sm">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            
            {/* Stage Title and Controls */}
            <div className="w-full lg:w-[400px] flex-shrink-0">
              <div className="flex items-center gap-2 mb-2">
                <span className="w-5 h-0.5 bg-teal-700 rounded-full" />
                <span className="text-emerald-800 text-base font-semibold">
                  Stage {current.number} of {stages.length}
                </span>
              </div>
              <h3 className="text-gray-900 text-3xl font-bold leading-10 mb-6">
                {current.name}
              </h3>

              <div className="flex items-center gap-3">
                <button
                  onClick={handlePrev}
                  className="px-6 py-2.5 rounded-[999px] outline outline-1 outline-offset-[-1px] outline-stone-300 text-gray-900 hover:bg-zinc-100 font-semibold text-base transition-colors"
                >
                  Previous
                </button>
                <button
                  onClick={handleNext}
                  className="px-6 py-2.5 rounded-[999px] bg-gray-900 text-white hover:bg-gray-800 font-semibold text-base transition-colors"
                >
                  Next stage
                </button>
              </div>
            </div>

            {/* 3 Columns: Buyer experience, Professional experience, Trust and control layer */}
            <AnimatePresence mode="wait">
              <motion.div
                key={current.number}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="w-full flex-1 grid grid-cols-1 sm:grid-cols-3 gap-4 lg:gap-6"
              >
                {/* Buyer Experience */}
                <div className="bg-stone-100 rounded-2xl p-6 border border-zinc-300 outline outline-1 outline-offset-[-1px] outline-zinc-300 flex flex-col justify-start min-h-[160px]">
                  <div className="text-emerald-800 text-sm font-bold leading-5 mb-2.5">
                    Buyer experience
                  </div>
                  <p className="text-gray-900 text-base font-normal leading-6">
                    {current.buyerExp}
                  </p>
                </div>

                {/* Professional Experience */}
                <div className="bg-stone-100 rounded-2xl p-6 border border-zinc-300 outline outline-1 outline-offset-[-1px] outline-zinc-300 flex flex-col justify-start min-h-[160px]">
                  <div className="text-emerald-800 text-sm font-bold leading-5 mb-2.5">
                    Professional experience
                  </div>
                  <p className="text-gray-900 text-base font-normal leading-6">
                    {current.professionalExp}
                  </p>
                </div>

                {/* Trust and Control Layer */}
                <div className="bg-stone-100 rounded-2xl p-6 border border-zinc-300 outline outline-1 outline-offset-[-1px] outline-zinc-300 flex flex-col justify-start min-h-[160px]">
                  <div className="text-emerald-800 text-sm font-bold leading-5 mb-2.5">
                    Trust and control layer
                  </div>
                  <p className="text-gray-900 text-base font-normal leading-6">
                    {current.trustLayer}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>

          </div>
        </div>

      </div>
    </section>
  );
}
