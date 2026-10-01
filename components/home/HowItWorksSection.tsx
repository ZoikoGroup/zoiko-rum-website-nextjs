"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Container } from "@/components/shared";

const stages = [
  {
    step: 1,
    id: "describe",
    title: "Describe",
    short: "Search or post the outcome you need.",
    description: "Start with the outcome, not a job title. Search directly or post a requirement with scope, timing and any eligibility needs, and Zoikorum maps it to categories and skills you can refine.",
    buyer: "Search or post the outcome you need.",
    professional: "Publish services and availability.",
    platform: "Understands category, skills and engagement context.",
  },
  {
    step: 2,
    id: "discover",
    title: "Discover",
    short: "Browse, compare and shortlist.",
    description: "Review verified profiles that match your specific criteria. Examine verified credentials, track records, and availability before initiating conversation.",
    buyer: "Filter by verified credentials and track record.",
    professional: "Respond to qualified inbound demand.",
    platform: "Surfaces eligible, available specialists without bias.",
  },
  {
    step: 3,
    id: "propose",
    title: "Propose",
    short: "Request or review proposals.",
    description: "Structure milestone deliverables, review turnaround times, and establish clear scopes of work that eliminate misunderstandings before signing.",
    buyer: "Review milestone proposals and budgets.",
    professional: "Submit structured deliverables and schedules.",
    platform: "Validates milestone architecture and contract terms.",
  },
  {
    step: 4,
    id: "contract",
    title: "Contract",
    short: "Approve scope and execute the agreement.",
    description: "Execute enforceable agreements with built-in escrow safeguards, defined acceptance criteria, and clear governance obligations.",
    buyer: "Approve final scope and deposit escrow funds.",
    professional: "Countersign terms and commit delivery schedule.",
    platform: "Locks agreement terms and holds funds in escrow.",
  },
  {
    step: 5,
    id: "deliver",
    title: "Deliver",
    short: "Review milestones and approve work.",
    description: "Work progresses against verifiable milestones. Review deliverables within agreed windows and trigger prompt escrow releases upon satisfaction.",
    buyer: "Inspect deliverables and approve milestones.",
    professional: "Upload work artifacts against agreed criteria.",
    platform: "Enforces review deadlines and change control rules.",
  },
  {
    step: 6,
    id: "complete",
    title: "Complete",
    short: "Close with a clear record.",
    description: "Close out the engagement with complete audit-ready documentation, immutable performance records, and full IP assignment.",
    buyer: "Receive full IP assignment and compliance dossier.",
    professional: "Receive final escrow release and verified review.",
    platform: "Archives immutable audit record for corporate compliance.",
  },
];

export default function HowItWorksSection() {
  const [activeStep, setActiveStep] = useState(0);
  const current = stages[activeStep];

  const handlePrev = () => {
    setActiveStep((prev) => (prev > 0 ? prev - 1 : stages.length - 1));
  };

  const handleNext = () => {
    setActiveStep((prev) => (prev < stages.length - 1 ? prev + 1 : 0));
  };

  return (
    <section className="relative bg-[#F8FAFC] py-16 sm:py-20 lg:py-28 border-b border-gray-200/70">
      <Container>
        {/* Header */}
        <div className="max-w-6xl">
          <div className="inline-flex items-center gap-2.5 mb-3.5">
            <span className="w-5 h-0.5 bg-[#0B6E69] rounded-sm" />
            <span className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#0B6E69]">
              How Zoikorum works
            </span>
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-gray-950 sm:text-4xl lg:text-5xl font-['Schibsted_Grotesk'] leading-[1.12]">
            From need to completed engagement — in<br/> one governed flow.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-gray-600 leading-relaxed font-normal">
            Select a stage to see what the buyer, the professional and the platform each do.
          </p>
        </div>

        {/* Stepper Bar matching Figma layout */}
        <div className="mt-12 relative">
          <div className="hidden lg:block absolute top-7 left-8 right-8 h-0.5 bg-gray-200 -z-0" />

          <div className="flex items-start justify-between gap-4 overflow-x-auto pb-4 scrollbar-none relative z-10">
            {stages.map((stg, idx) => {
              const isActive = activeStep === idx;
              return (
                <button
                  key={stg.id}
                  type="button"
                  onClick={() => setActiveStep(idx)}
                  className="flex flex-col items-start gap-3 min-w-[170px] text-left group"
                >
                  <div
                    className={`flex h-14 w-14 items-center justify-center rounded-full text-lg font-bold transition-all duration-200 ${
                      isActive
                        ? "bg-[#0B6E69] text-white shadow-[0_0_0_6px_rgba(11,110,105,0.15)] ring-2 ring-[#0B6E69]"
                        : "bg-white text-gray-800 border-2 border-gray-300 group-hover:border-gray-500 shadow-sm"
                    }`}
                  >
                    {stg.step}
                  </div>
                  <div>
                    <p className={`text-base font-bold font-['Schibsted_Grotesk'] ${isActive ? "text-gray-950" : "text-gray-700"}`}>
                      {stg.title}
                    </p>
                    <p className="mt-1 text-xs text-gray-500 leading-relaxed">
                      {stg.short}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Stage Card */}
        <div className="mt-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.3 }}
              className="rounded-3xl border border-gray-200 bg-white p-6 sm:p-8 lg:p-10 shadow-lg grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
            >
              {/* Left Column: Stage Info & Prev/Next */}
              <div className="lg:col-span-5 flex flex-col justify-between">
                <div>
                  <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B6E69]">
                    <span className="w-5 h-0.5 bg-[#0B6E69] rounded-sm" />
                    <span>Stage {current.step} of 6</span>
                  </div>
                  <h3 className="mt-3 text-2xl sm:text-3xl font-bold text-gray-950 font-['Schibsted_Grotesk']">
                    {current.title}
                  </h3>
                  <p className="mt-3 text-sm text-gray-600 leading-relaxed">
                    {current.description}
                  </p>
                </div>

                {/* Prev / Next Buttons */}
                <div className="mt-8 flex items-center gap-3">
                  <button
                    type="button"
                    onClick={handlePrev}
                    className="rounded-full border border-gray-300 px-5 py-2 text-sm font-semibold text-gray-800 hover:bg-gray-100 transition-colors"
                  >
                    Previous
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    className="rounded-full bg-[#0A1A24] px-5 py-2 text-sm font-semibold text-white hover:bg-black transition-colors"
                  >
                    Next stage
                  </button>
                </div>
              </div>

              {/* Right Column: 3 Role Cards matching Figma */}
              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
                {/* Buyer */}
                <div className="rounded-2xl border border-gray-200 bg-[#F8FAFC] p-5 flex flex-col justify-between h-48">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-800 text-white font-bold text-sm">
                  </div>
                  <div>
                    <p className="text-xs font-bold text-[#0B6E69] uppercase tracking-wider">Buyer</p>
                    <p className="mt-1 text-sm font-normal text-gray-900 leading-snug">
                      {current.buyer}
                    </p>
                  </div>
                </div>

                {/* Professional */}
                <div className="rounded-2xl border border-gray-200 bg-[#F8FAFC] p-5 flex flex-col justify-between h-48">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-800 text-white font-bold text-sm">
                  </div>
                  <div>
                    <p className="text-xs font-bold text-[#0B6E69] uppercase tracking-wider">Professional</p>
                    <p className="mt-1 text-sm font-normal text-gray-900 leading-snug">
                      {current.professional}
                    </p>
                  </div>
                </div>

                {/* Platform */}
                <div className="rounded-2xl border border-gray-200 bg-[#F8FAFC] p-5 flex flex-col justify-between h-48">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-800 text-white font-bold text-sm">
                    
                  </div>
                  <div>
                    <p className="text-xs font-bold text-[#0B6E69] uppercase tracking-wider">Platform</p>
                    <p className="mt-1 text-sm font-normal text-gray-900 leading-snug">
                      {current.platform}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </Container>
    </section>
  );
}
