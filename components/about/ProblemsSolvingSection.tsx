"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight, ChevronLeft, ArrowRight } from "lucide-react";

interface Problem {
  id: number;
  title: string;
  whyItMatters: string;
  zoikorumResponse: string;
}

const problems: Problem[] = [
  {
    id: 1,
    title: "Fragmented discovery",
    whyItMatters: "Finding a professional is often separated from verifying, contracting and managing the engagement.",
    zoikorumResponse: "One marketplace connects discovery to the governed engagement lifecycle.",
  },
  {
    id: 2,
    title: "Weak trust signals",
    whyItMatters: "Reviews and self-reported credentials are easy to inflate and difficult to independently verify.",
    zoikorumResponse: "Multi-layered verification validates identity, credentials, professional standing, and verified records.",
  },
  {
    id: 3,
    title: "Unclear scope",
    whyItMatters: "Vague deliverables and changing verbal expectations lead to friction, scope creep, and stalled projects.",
    zoikorumResponse: "Structured Statements of Work with explicit deliverables, milestones, and acceptance criteria.",
  },
  {
    id: 4,
    title: "Disconnected approvals",
    whyItMatters: "Sign-offs scattered across email threads and chat apps create confusion over who authorized what.",
    zoikorumResponse: "Integrated approval hierarchy with role-based sign-offs and immutable audit timestamps.",
  },
  {
    id: 5,
    title: "Payment risk",
    whyItMatters: "Clients fear paying upfront for incomplete work; professionals fear delayed or withheld compensation.",
    zoikorumResponse: "Milestone-funded payment protection holds funds securely and releases them upon milestone approval.",
  },
  {
    id: 6,
    title: "Poor evidence",
    whyItMatters: "When disputes occur, parties lack clear documentation of what was submitted, reviewed, or approved.",
    zoikorumResponse: "Evidence-by-design captures every milestone submission, feedback cycle, and acceptance record.",
  },
  {
    id: 7,
    title: "Cross-border complexity",
    whyItMatters: "Hiring international professionals brings legal, tax withholding, currency, and regulatory friction.",
    zoikorumResponse: "Jurisdiction-aware contracts, automated tax compliance, and seamless multi-currency settlement.",
  },
  {
    id: 8,
    title: "Marketplace quality",
    whyItMatters: "Open marketplaces suffer from noise, spam bids, and race-to-the-bottom pricing that repels top talent.",
    zoikorumResponse: "A governed environment built for high-value professional services, vetted talent, and serious buyers.",
  },
];

export default function ProblemsSolvingSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = problems[activeIndex];

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % problems.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + problems.length) % problems.length);
  };

  return (
    <section className="relative w-full bg-[#F5F5F4] py-20 lg:py-28 text-gray-900">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-0">
        
        {/* Section Header */}
        <div className="mb-14">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-5 h-0.5 bg-teal-700 rounded-full" />
            <span className="text-emerald-800 text-base font-semibold tracking-wide">
              The problems we are solving
            </span>
          </div>
          <h2 className="text-gray-900 text-3xl sm:text-4xl lg:text-[48px] font-bold leading-[1.15] lg:leading-[53px] tracking-tight mb-4">
            Eight reasons professional<br />engagements break down.
          </h2>
          <p className="text-gray-600 text-base sm:text-lg">
            Select a problem to see why it matters and how Zoikorum responds.
          </p>
        </div>

        {/* Master-Detail Layout: Left 517px, Right 723px, Gap 40px */}
        <div className="flex flex-col lg:flex-row items-start justify-between gap-8 lg:gap-10">
          
          {/* Left Column: 8 Problems List */}
          <div className="w-full lg:w-[517px] lg:max-w-[517px] flex flex-col gap-2 flex-shrink-0">
            {problems.map((p, index) => {
              const isActive = index === activeIndex;
              return (
                <button
                  key={p.id}
                  onClick={() => setActiveIndex(index)}
                  className={`w-full h-14 text-left px-5 rounded-2xl flex items-center justify-between transition-all border outline outline-1 outline-offset-[-1px] ${
                    isActive
                      ? "bg-white border-zinc-400 outline-zinc-400 shadow-sm"
                      : "bg-[#F5F5F4] hover:bg-white border-zinc-300 outline-zinc-300"
                  }`}
                >
                  <span className="text-base font-semibold text-gray-900">
                    {p.title}
                  </span>
                  <ChevronRight
                    className={`w-4 h-4 transition-transform ${
                      isActive ? "text-teal-700 translate-x-1" : "text-gray-400"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right Column: Active Problem Display Card (w-[723px]) */}
          <div className="w-full lg:w-[723px] lg:max-w-[723px] flex-shrink-0">
            <div className="bg-white rounded-3xl p-8 sm:p-10 border border-zinc-300 outline outline-1 outline-offset-[-1px] outline-zinc-300 shadow-sm relative min-h-[440px] flex flex-col justify-between">
              
              {/* Card Header: Counter & Navigation Arrows */}
              <div>
                <div className="flex items-center justify-between mb-8">
                  <span className="text-gray-600 text-sm font-normal">
                    Problem {current.id} of {problems.length}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={handlePrev}
                      aria-label="Previous problem"
                      className="size-12 rounded-3xl bg-white border border-stone-300 flex items-center justify-center text-gray-600 hover:bg-zinc-50 transition-colors"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      onClick={handleNext}
                      aria-label="Next problem"
                      className="size-12 rounded-3xl bg-white border border-stone-300 flex items-center justify-center text-gray-600 hover:bg-zinc-50 transition-colors"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </div>
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                  >
                    <h3 className="text-gray-900 text-3xl font-bold tracking-tight mb-8">
                      {current.title}
                    </h3>

                    {/* Dual comparison boxes: Why it matters vs Zoikorum response */}
                    <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6">
                      
                      {/* Why it matters (Warm Amber Box) */}
                      <div className="w-full sm:flex-1 h-48 bg-orange-50 rounded-2xl p-6 border border-stone-300 outline outline-1 outline-offset-[-1px] outline-stone-300 flex flex-col justify-start">
                        <div className="text-yellow-900 text-sm font-bold leading-5 mb-3">
                          Why it matters
                        </div>
                        <p className="text-gray-900 text-base font-normal leading-6">
                          {current.whyItMatters}
                        </p>
                      </div>

                      {/* Arrow Divider */}
                      <div className="hidden sm:flex size-5 items-center justify-center text-teal-700 flex-shrink-0">
                        <ArrowRight className="w-5 h-5 stroke-[2.2]" />
                      </div>

                      {/* Zoikorum response (Teal Box) */}
                      <div className="w-full sm:flex-1 h-48 bg-gray-100 rounded-2xl p-6 border border-gray-300 outline outline-1 outline-offset-[-1px] outline-gray-300 flex flex-col justify-start">
                        <div className="text-emerald-800 text-sm font-bold leading-5 mb-3">
                          Zoikorum response
                        </div>
                        <p className="text-gray-900 text-base font-normal leading-6">
                          {current.zoikorumResponse}
                        </p>
                      </div>

                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Progress indicator pills */}
              <div className="flex items-center gap-1.5 pt-8 mt-6 border-t border-zinc-100">
                {problems.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveIndex(i)}
                    aria-label={`Jump to problem ${i + 1}`}
                    className={`h-1.5 rounded-full transition-all ${
                      i === activeIndex ? "w-8 bg-teal-700" : "w-2 bg-zinc-200 hover:bg-zinc-300"
                    }`}
                  />
                ))}
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
