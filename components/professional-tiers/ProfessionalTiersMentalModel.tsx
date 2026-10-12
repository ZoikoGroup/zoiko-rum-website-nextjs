"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface StepDetail {
  step: number;
  name: string;
  title: string;
  description: string;
  whatYouSee: string;
  whatYouCanDo: string;
  whatItWontDo: string;
}

const STEPS_DATA: StepDetail[] = [
  {
    step: 1,
    name: "Understand",
    title: "Understand",
    description:
      "Learn what each tier in the active program means, and what it doesn’t.",
    whatYouSee:
      "The tier framework with approved meanings and entity types.",
    whatYouCanDo:
      "Open any tier to see its criterion groups and limitations.",
    whatItWontDo: "Guarantee demand, fit or quality.",
  },
  {
    step: 2,
    name: "See evidence",
    title: "See evidence",
    description:
      "Inspect the objective records and verification facts that inform tier evaluation.",
    whatYouSee:
      "Verifiable credentials, identity checks, and completed engagement records.",
    whatYouCanDo:
      "Review data sources, renewal dates, and status for each criterion.",
    whatItWontDo:
      "Fabricate scores or hide unverified claims behind a badge.",
  },
  {
    step: 3,
    name: "Know your tier",
    title: "Know your tier",
    description:
      "Check your current standing, active evaluation rules, and public tier visibility.",
    whatYouSee:
      "Your exact tier status, active policy version, and public profile chip.",
    whatYouCanDo:
      "View how your tier displays to clients and what criteria were met.",
    whatItWontDo:
      "Lock your profile or penalize you without clear documentation.",
  },
  {
    step: 4,
    name: "Improve what you control",
    title: "Improve what you control",
    description:
      "Identify remaining criteria and take tangible actions to meet next-tier thresholds.",
    whatYouSee:
      "Specific outstanding requirements and actionable next steps.",
    whatYouCanDo:
      "Submit verified credentials, update engagement records, and renew stale evidence.",
    whatItWontDo:
      "Offer paid bypasses or shortcut legitimate verification checks.",
  },
  {
    step: 5,
    name: "Keep it current",
    title: "Keep it current",
    description:
      "Maintain ongoing compliance, monitor renewal dates, and correct discrepancies.",
    whatYouSee:
      "Renewal timelines, policy change alerts, and evaluation status logs.",
    whatYouCanDo:
      "Submit data corrections to source systems and track resolution status.",
    whatItWontDo:
      "Degrade standing unexpectedly without transparent cause and notice.",
  },
];

export default function ProfessionalTiersMentalModel() {
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const currentStep = STEPS_DATA[activeStepIndex];

  return (
    <section className="w-full bg-[#F3F4F0] text-[#10212B] px-6 sm:px-10 lg:px-20 py-20 md:py-28">
      <div className="max-w-[1136px] w-full mx-auto">
        {/* Eyebrow */}
        <div className="flex items-center gap-2.5 mb-3.5">
          <span className="w-5 h-[2px] bg-[#0B6657]" />
          <span className="text-sm font-semibold tracking-wide text-[#0B6657]">
            How tiers work for you
          </span>
        </div>

        {/* Heading & Subtitle */}
        <div className="mb-12 max-w-[1136px]">
          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-bold leading-[1.09] tracking-tight text-[#10212B] mb-3.5">
            Understand it. See the evidence. Keep it current.
          </h2>
          <p className="text-[#56636B] text-base md:text-[18px] leading-[1.5] max-w-[640px]">
            Select a step to see what you’ll find, what you can do, and what a tier
            won’t do.
          </p>
        </div>

        {/* Interactive Stepper Navigation */}
        <div className="relative mb-10">
          {/* Connector Line behind dots */}
          <div className="hidden md:block absolute top-[22px] left-[5%] right-[5%] h-[1px] bg-[#CDD3CC] z-0" />

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 relative z-10">
            {STEPS_DATA.map((s, idx) => {
              const isActive = activeStepIndex === idx;
              return (
                <button
                  key={s.step}
                  onClick={() => setActiveStepIndex(idx)}
                  className="flex flex-col items-center text-center group cursor-pointer transition-all duration-200"
                >
                  <div
                    className={`w-11 h-11 rounded-full flex items-center justify-center font-semibold text-[15px] mb-2.5 transition-all duration-200 ${
                      isActive
                        ? "bg-[#0B6657] text-white shadow-md shadow-[#0B6657]/20 border border-[#0B6657]"
                        : "bg-white text-[#10212B] border border-[#CDD3CC] group-hover:border-[#0B6657]"
                    }`}
                  >
                    {s.step}
                  </div>
                  <span
                    className={`text-[14px] md:text-[15px] font-semibold leading-tight transition-colors duration-200 ${
                      isActive ? "text-[#0B6657]" : "text-[#10212B] group-hover:text-[#0B6657]"
                    }`}
                  >
                    {s.name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Step Card */}
        <div className="bg-white rounded-[20px] border border-[#E1E3DD] p-6 sm:p-10 lg:p-12 shadow-sm">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep.step}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
            >
              {/* Left Column: Step Meta */}
              <div className="lg:col-span-5 flex flex-col">
                <div className="flex items-center gap-2 mb-2">
                  <span className="w-5 h-[2px] bg-[#0B6657]" />
                  <span className="text-sm font-semibold tracking-wide text-[#0B6657]">
                    Step {currentStep.step} of 5
                  </span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-bold text-[#10212B] leading-[1.2] mb-3">
                  {currentStep.title}
                </h3>
                <p className="text-[#56636B] text-[16.5px] leading-[1.5]">
                  {currentStep.description}
                </p>
              </div>

              {/* Right Column: 3 Spec Columns */}
              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                {/* Column 1 */}
                <div className="bg-[#F3F4F0] border border-[#E1E3DD] rounded-[14px] p-5 flex flex-col justify-start">
                  <span className="text-[13px] font-bold text-[#0B6657] mb-2">
                    What you’ll see
                  </span>
                  <p className="text-[14px] text-[#10212B] leading-[1.5]">
                    {currentStep.whatYouSee}
                  </p>
                </div>

                {/* Column 2 */}
                <div className="bg-[#F3F4F0] border border-[#E1E3DD] rounded-[14px] p-5 flex flex-col justify-start">
                  <span className="text-[13px] font-bold text-[#0B6657] mb-2">
                    What you can do
                  </span>
                  <p className="text-[14px] text-[#10212B] leading-[1.5]">
                    {currentStep.whatYouCanDo}
                  </p>
                </div>

                {/* Column 3 */}
                <div className="bg-[#F3F4F0] border border-[#E1E3DD] rounded-[14px] p-5 flex flex-col justify-start">
                  <span className="text-[13px] font-bold text-[#8A3D00] mb-2">
                    What a tier won’t do
                  </span>
                  <p className="text-[14px] text-[#10212B] leading-[1.5]">
                    {currentStep.whatItWontDo}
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
