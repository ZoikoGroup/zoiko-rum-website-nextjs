"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface StepData {
  stepNumber: number;
  label: string;
  headline: string;
  description: string;
  whatYouSee: string;
  whatItTellsYou: string;
  whatItDoesnt: string;
}

const STEPS: StepData[] = [
  {
    stepNumber: 1,
    label: "Explore",
    headline: "Explore",
    description:
      "Browse approved professional-engagement stories by need, service or buying mode.",
    whatYouSee:
      "Stories filtered by service, buyer type, engagement type and region.",
    whatItTellsYou:
      "Which kinds of engagements have been published with permission.",
    whatItDoesnt:
      "How common an outcome is, or how many engagements succeed.",
  },
  {
    stepNumber: 2,
    label: "Understand",
    headline: "Understand",
    description:
      "Review the delivery framework, participant roles and governing contractual parameters.",
    whatYouSee:
      "Operational models, milestone definitions, delivery constraints and timeline scope.",
    whatItTellsYou:
      "How the engagement was structured and executed under governed terms.",
    whatItDoesnt:
      "Confidential client internal data or unverified participant claims.",
  },
  {
    stepNumber: 3,
    label: "Inspect",
    headline: "Inspect",
    description:
      "Examine claim-by-claim provenance, verifiable deliverables and milestone sign-offs.",
    whatYouSee:
      "Direct milestone acceptances, platform timestamps and evidence classifications.",
    whatItTellsYou:
      "Exactly what evidence was recorded and validated on the platform record.",
    whatItDoesnt:
      "Unvetted third-party reviews, subjective endorsements or speculative metrics.",
  },
  {
    stepNumber: 4,
    label: "Relate",
    headline: "Relate",
    description:
      "Map demonstrated expertise and delivery patterns to your specific project needs.",
    whatYouSee:
      "Service domain, regulatory considerations, team scope and technical competencies.",
    whatItTellsYou:
      "Whether the professional's verifiable experience matches your requirements.",
    whatItDoesnt:
      "A guarantee of identical outcomes under differing organizational conditions.",
  },
  {
    stepNumber: 5,
    label: "Act",
    headline: "Act",
    description:
      "Source vetted professionals, compare verified profiles or post a structured brief.",
    whatYouSee:
      "Direct routes to verified credentials, requirement composer and team workspaces.",
    whatItTellsYou:
      "How to initiate a governed proposal or contract with transparent safeguards.",
    whatItDoesnt:
      "Obligation to transact or engagement commitment before formal agreement.",
  },
];

export default function SuccessStoriesHowToRead() {
  const [activeStep, setActiveStep] = useState(1);
  const currentStep = STEPS.find((s) => s.stepNumber === activeStep) || STEPS[0];

  return (
    <section id="how-to-read" className="w-full bg-white px-6 sm:px-10 lg:px-20 py-20 md:py-28">
      <div className="max-w-[1136px] w-full mx-auto flex flex-col items-start">
        {/* Eyebrow */}
        <div className="flex items-center gap-2.5 mb-3">
          <span className="w-5 h-[2px] bg-[#0B6657] rounded-full" />
          <span className="text-sm font-semibold tracking-wide text-[#0B6657]">
            How to read a story
          </span>
        </div>

        {/* Section Headline */}
        <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-bold leading-[1.08] tracking-tight text-[#10212B] mb-4">
          Evidence before assertion.
        </h2>

        {/* Lede */}
        <p className="text-[#56636B] text-base md:text-[18px] leading-[1.5] font-normal mb-10 max-w-3xl">
          Every published story makes clear what is platform-recorded, participant-
          confirmed, participant-reported or supported by another approved source.
          Story evidence complements professional verification; it doesn’t replace it.
        </p>

        {/* Interactive Steps Stepper Bar (div#steps) */}
        <div className="relative w-full mb-8">
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 sm:gap-2">
            {STEPS.map((step) => {
              const isActive = step.stepNumber === activeStep;
              return (
                <button
                  key={step.stepNumber}
                  type="button"
                  onClick={() => setActiveStep(step.stepNumber)}
                  className="flex flex-col items-center justify-center p-2 rounded-xl transition-all group focus:outline-none cursor-pointer"
                >
                  <div
                    className={`w-11 h-11 rounded-full flex items-center justify-center text-[15px] font-semibold transition-all duration-200 ${
                      isActive
                        ? "bg-[#0B6657] text-white shadow-sm"
                        : "bg-white border border-[#CDD3CC] text-[#10212B] group-hover:border-[#0B6657]"
                    }`}
                  >
                    {step.stepNumber}
                  </div>
                  <span
                    className={`mt-2 text-[15px] font-semibold transition-colors ${
                      isActive ? "text-[#10212B]" : "text-[#10212B] opacity-80 group-hover:opacity-100"
                    }`}
                  >
                    {step.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Step Content Card (div.card: bg #F7F8F5, border #E1E3DD, rad 20px, pad 49px 32px 32px 32px) */}
        <div className="w-full bg-[#F7F8F5] border border-[#E1E3DD] rounded-[20px] p-6 sm:p-8 lg:p-10 mb-4 transition-all">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep.stepNumber}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
            >
              {/* Left Column: Step Title & Copy (w: 461px in Figma) */}
              <div className="lg:col-span-5 flex flex-col items-start">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#0B6657] mb-2">
                  <span className="w-5 h-[2px] bg-[#0B6657] rounded-full" />
                  <span>
                    Step {currentStep.stepNumber} of 5
                  </span>
                </div>
                <h3 className="text-2xl sm:text-[30px] font-bold text-[#10212B] tracking-tight mb-2">
                  {currentStep.headline}
                </h3>
                <p className="text-[#56636B] text-base md:text-[16.5px] leading-relaxed">
                  {currentStep.description}
                </p>
              </div>

              {/* Right Column: 3 White Cards Grid (w: 577px in Figma) */}
              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-3">
                {/* Mini Card 1: What you see */}
                <div className="bg-white border border-[#E1E3DD] rounded-[14px] p-4 sm:p-5 flex flex-col min-h-[190px]">
                  <span className="text-[13px] font-bold text-[#0B6657] mb-2">
                    What you see
                  </span>
                  <p className="text-sm text-[#10212B] leading-snug">
                    {currentStep.whatYouSee}
                  </p>
                </div>

                {/* Mini Card 2: What it tells you */}
                <div className="bg-white border border-[#E1E3DD] rounded-[14px] p-4 sm:p-5 flex flex-col min-h-[190px]">
                  <span className="text-[13px] font-bold text-[#0B6657] mb-2">
                    What it tells you
                  </span>
                  <p className="text-sm text-[#10212B] leading-snug">
                    {currentStep.whatItTellsYou}
                  </p>
                </div>

                {/* Mini Card 3: What it doesn’t */}
                <div className="bg-white border border-[#E1E3DD] rounded-[14px] p-4 sm:p-5 flex flex-col min-h-[190px]">
                  <span className="text-[13px] font-bold text-[#8A3D00] mb-2">
                    What it doesn’t
                  </span>
                  <p className="text-sm text-[#10212B] leading-snug">
                    {currentStep.whatItDoesnt}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* 2 Comparison Cards (div.grid2) matching Figma */}
        <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
          {/* Card 1: Verified in a story means... */}
          <div className="bg-white border border-[#E1E3DD] rounded-2xl p-5 sm:p-6 shadow-sm">
            <h4 className="text-base font-bold text-[#10212B] mb-2">
              “Verified” in a story means…
            </h4>
            <p className="text-[13px] text-[#56636B] leading-relaxed">
              A specific claim was checked against ZoikoRum’s own engagement
              record, such as completion or milestone acceptance.
            </p>
          </div>

          {/* Card 2: ...and does not mean */}
          <div className="bg-white border border-[#E1E3DD] rounded-2xl p-5 sm:p-6 shadow-sm">
            <h4 className="text-base font-bold text-[#10212B] mb-2">
              …and does not mean
            </h4>
            <p className="text-[13px] text-[#56636B] leading-relaxed">
              That the professional is verified for every service or jurisdiction,
              or that every claim in the story was independently checked. Current
              trust status lives on the professional’s profile.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
