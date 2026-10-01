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
    buyerExp: "Search by need, expertise and relevant filters with transparent criteria.",
    professionalExp: "Publish professional capabilities, verified credentials and services.",
    trustLayer: "Structured profiles, verification state and jurisdictional eligibility.",
  },
  {
    number: 2,
    name: "Evaluate",
    summary: "Review expertise, evidence and trust signals.",
    buyerExp: "Inspect verified credentials, past engagement records and standing.",
    professionalExp: "Showcase portfolio evidence, licenses and verified platform history.",
    trustLayer: "Multi-factor verification without opaque or unearned aggregate scores.",
  },
  {
    number: 3,
    name: "Define",
    summary: "Set requirement, scope, milestones and commercial terms.",
    buyerExp: "Formulate clear Statements of Work, acceptance criteria and payment milestones.",
    professionalExp: "Collaborate on detailed project scope and set milestone expectations.",
    trustLayer: "Immutable version history preserving initial proposals and change requests.",
  },
  {
    number: 4,
    name: "Approve & contract",
    summary: "Complete required approvals and execute agreement.",
    buyerExp: "Route proposals through internal approval hierarchies and execute digital contracts.",
    professionalExp: "Review and digitally sign standardized, enforceable agreements.",
    trustLayer: "Authority-based sign-offs, cryptographic hashing and audit-trail logging.",
  },
  {
    number: 5,
    name: "Fund & deliver",
    summary: "Use supported payment arrangements and review delivery.",
    buyerExp: "Fund milestone protection; review delivered work before approving release.",
    professionalExp: "Work with peace of mind knowing funds are secured; submit deliverables for review.",
    trustLayer: "Escrow-grade milestone funding, conditional holds and fair dispute support.",
  },
  {
    number: 6,
    name: "Complete & retain",
    summary: "Close engagement with a clear record.",
    buyerExp: "Accept final deliverables, release funds and retain permanent engagement archives.",
    professionalExp: "Receive prompt payouts and build an immutable, verifiable delivery record.",
    trustLayer: "Durable engagement archives, regulatory export records and updated trust status.",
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
    <section className="relative w-full bg-white py-20 lg:py-24 border-y border-zinc-200 text-gray-900">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mb-14">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-5 h-0.5 bg-teal-700 rounded-full" />
            <span className="text-emerald-800 text-sm font-semibold tracking-wide uppercase">
              How Zoikorum works
            </span>
          </div>
          <h2 className="text-gray-900 text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.15] tracking-tight mb-4">
            One lifecycle, from discovery to a retained record.
          </h2>
          <p className="text-gray-600 text-base sm:text-lg">
            Select a stage to see the buyer’s experience, the professional’s experience and the trust layer underneath.
          </p>
        </div>

        {/* Stepper Timeline Navigation */}
        <div className="relative mb-14 overflow-x-auto pb-4">
          {/* Connecting Line */}
          <div className="hidden lg:block absolute top-7 left-8 right-8 h-0.5 bg-zinc-200 z-0" />

          <div className="flex items-start justify-between min-w-[700px] gap-4 relative z-10">
            {stages.map((stage, idx) => {
              const isActive = idx === activeStage;
              const isPast = idx < activeStage;

              return (
                <button
                  key={stage.number}
                  onClick={() => setActiveStage(idx)}
                  className="flex flex-col items-center text-center group flex-1"
                >
                  {/* Number Circle */}
                  <div
                    className={`w-14 h-14 rounded-2xl flex items-center justify-center font-bold text-lg transition-all mb-4 ${
                      isActive
                        ? "bg-teal-700 text-white shadow-lg shadow-teal-700/25 ring-4 ring-teal-100 scale-105"
                        : isPast
                        ? "bg-emerald-50 text-emerald-800 border-2 border-emerald-600"
                        : "bg-white text-gray-700 border-2 border-zinc-200 group-hover:border-zinc-400"
                    }`}
                  >
                    {stage.number}
                  </div>

                  <h3 className={`text-base font-bold mb-1 ${isActive ? "text-teal-800" : "text-gray-900"}`}>
                    {stage.name}
                  </h3>
                  <p className="text-gray-500 text-xs leading-normal max-w-[160px] line-clamp-2">
                    {stage.summary}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Stage Detail Card */}
        <div className="bg-white rounded-3xl p-8 sm:p-10 border border-zinc-200 shadow-xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-8 mb-8 border-b border-zinc-100">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="w-5 h-0.5 bg-teal-700 rounded-full" />
                <span className="text-emerald-800 text-sm font-semibold">
                  Stage {current.number} of {stages.length}
                </span>
              </div>
              <h3 className="text-gray-900 text-2xl sm:text-3xl font-bold">
                {current.name}
              </h3>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={handlePrev}
                className="px-6 py-2.5 rounded-full border border-zinc-300 text-gray-700 hover:bg-zinc-100 font-semibold text-sm transition-colors"
              >
                Previous
              </button>
              <button
                onClick={handleNext}
                className="px-6 py-2.5 rounded-full bg-gray-900 text-white hover:bg-gray-800 font-semibold text-sm transition-colors"
              >
                Next stage
              </button>
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={current.number}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="grid grid-cols-1 md:grid-cols-3 gap-6"
            >
              {/* Buyer Experience */}
              <div className="bg-stone-50 rounded-2xl p-6 border border-zinc-200/80">
                <div className="text-emerald-800 text-xs font-bold uppercase tracking-wider mb-3">
                  Buyer experience
                </div>
                <p className="text-gray-800 text-base leading-relaxed">
                  {current.buyerExp}
                </p>
              </div>

              {/* Professional Experience */}
              <div className="bg-stone-50 rounded-2xl p-6 border border-zinc-200/80">
                <div className="text-emerald-800 text-xs font-bold uppercase tracking-wider mb-3">
                  Professional experience
                </div>
                <p className="text-gray-800 text-base leading-relaxed">
                  {current.professionalExp}
                </p>
              </div>

              {/* Trust and Control Layer */}
              <div className="bg-stone-50 rounded-2xl p-6 border border-zinc-200/80">
                <div className="text-emerald-800 text-xs font-bold uppercase tracking-wider mb-3">
                  Trust and control layer
                </div>
                <p className="text-gray-800 text-base leading-relaxed">
                  {current.trustLayer}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
