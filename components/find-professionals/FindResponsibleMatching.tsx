"use client";

import React, { useState } from "react";

const STEPS = [
  {
    number: 1,
    title: "Describe need",
    subtitle:
      "Use plain language, or browse a category. You don’t have to know the taxonomy first.",
    whatYouDo: "Type what you need, or pick a category.",
    zoikoRumSupports:
      "Suggests categories and capabilities you can accept or edit.",
    sourceOfTruth: "Your words and the live marketplace taxonomy.",
  },
  {
    number: 2,
    title: "Discover",
    subtitle:
      "View eligible professionals and firms matching your terms and preferences.",
    whatYouDo: "Apply or remove filters like location, rate, and availability.",
    zoikoRumSupports: "Displays clear rationale for why each result appears.",
    sourceOfTruth: "Verified profile data and active marketplace inventory.",
  },
  {
    number: 3,
    title: "Understand trust",
    subtitle:
      "Review verified credentials, standing, and explicit trust facts directly.",
    whatYouDo: "Inspect specific verification statuses and source dates.",
    zoikoRumSupports: "Highlights what has been verified versus self-declared.",
    sourceOfTruth: "Trust & Verification records.",
  },
  {
    number: 4,
    title: "Compare",
    subtitle:
      "Evaluate shortlisted options side-by-side without hidden automated ranks.",
    whatYouDo: "Add private notes and weigh trade-offs across candidates.",
    zoikoRumSupports: "Summarizes key structural differences transparently.",
    sourceOfTruth: "Your private shortlist and profile facts.",
  },
  {
    number: 5,
    title: "Engage",
    subtitle:
      "Initiate direct contact or request structured proposals with clear scope.",
    whatYouDo: "Send your requirement and agree on engagement terms.",
    zoikoRumSupports:
      "Facilitates structured proposals and milestone contracts.",
    sourceOfTruth: "Agreed engagement terms and contract state.",
  },
] as const;

const AI_MAY_LIST = [
  "Turn your plain-language need into categories you review",
  "Explain visible matching factors",
  "Summarize public profile and trust fields",
  "Suggest safe filter changes when there are no results",
  "Summarize differences in your shortlist, and draft a requirement",
] as const;

const AI_MUST_NOT_LIST = [
  "Silently choose or reject a professional",
  "Use or infer protected or sensitive attributes",
  "Invent credentials, eligibility, availability, pricing or history",
  "Bypass eligibility or organization policy",
  "Produce a hidden quality score, or post anything without your confirmation",
] as const;

export default function FindResponsibleMatching() {
  const [activeStep, setActiveStep] = useState<number>(1);
  const currentStep = STEPS.find((s) => s.number === activeStep) || STEPS[0];

  return (
    <section className="relative w-full bg-white text-[#0E2430] px-6 md:px-12 lg:px-20 py-16 lg:py-24 overflow-hidden">
      <div className="max-w-7xl w-full mx-auto flex flex-col items-start text-left">
        {/* Section Header */}
        <div className="max-w-6xl mb-12 flex flex-col items-start text-left">
          <div className="flex items-center space-x-2 mb-4">
            <span className="w-6 h-[2px] bg-[#0B6657]" />
            <span className="text-xs md:text-sm font-semibold tracking-wide text-[#0B6657] uppercase">
              Responsible matching
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.15] tracking-tight text-[#0E2430] mb-4">
            Better discovery, without surrendering judgment.
          </h2>

          <p className="text-gray-600 max-w-xl text-base md:text-lg leading-relaxed">
            Eligibility comes before relevance. Sponsored placements are labeled
            and can’t bypass your filters. You make the choice.
          </p>
        </div>

        {/* Stepper Timeline Header */}
        <div className="w-full mb-8 overflow-x-auto pb-4">
          <div className="min-w-[640px] relative flex items-center justify-between px-6">
            {/* Horizontal Line behind steps */}
            <div className="absolute top-1/2 left-12 right-12 h-[2px] bg-gray-200 -translate-y-1/2 -z-0" />

            {STEPS.map((step) => {
              const isActive = step.number === activeStep;
              return (
                <div
                  key={step.number}
                  onClick={() => setActiveStep(step.number)}
                  className="relative z-10 flex flex-col items-center cursor-pointer group"
                >
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all duration-200 ${
                      isActive
                        ? "bg-[#0B6657] text-white ring-4 ring-[#0B6657]/20 shadow-sm"
                        : "bg-white text-gray-700 border border-gray-300 group-hover:border-[#0B6657]"
                    }`}
                  >
                    {step.number}
                  </div>
                  <span
                    className={`mt-2 text-xs font-semibold whitespace-nowrap transition-colors ${
                      isActive
                        ? "text-[#0E2430]"
                        : "text-gray-500 group-hover:text-[#0E2430]"
                    }`}
                  >
                    {step.title}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Dynamic Interactive Stage Card */}
        <div className="w-full bg-[#f8f9f6] rounded-3xl p-8 md:p-10 border border-gray-200/80 shadow-sm mb-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Step Info Left */}
            <div className="lg:col-span-5 flex flex-col items-start">
              <span className="text-xs font-semibold text-[#0B6657] uppercase tracking-wider mb-2">
                Step {currentStep.number} of 5
              </span>
              <h3 className="text-2xl md:text-3xl font-bold text-[#0E2430] mb-3">
                {currentStep.title}
              </h3>
              <p className="text-sm md:text-base text-gray-600 leading-relaxed">
                {currentStep.subtitle}
              </p>
            </div>

            {/* 3 Information Cards Right */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {/* What you do */}
              <div className="bg-white rounded-2xl p-5 border border-gray-200/80 shadow-sm flex flex-col items-start">
                <span className="text-xs font-bold text-[#0B6657] mb-2">
                  What you do
                </span>
                <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
                  {currentStep.whatYouDo}
                </p>
              </div>

              {/* ZoikoRum supports */}
              <div className="bg-white rounded-2xl p-5 border border-gray-200/80 shadow-sm flex flex-col items-start">
                <span className="text-xs font-bold text-[#0B6657] mb-2">
                  ZoikoRum supports
                </span>
                <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
                  {currentStep.zoikoRumSupports}
                </p>
              </div>

              {/* Source of truth */}
              <div className="bg-white rounded-2xl p-5 border border-gray-200/80 shadow-sm flex flex-col items-start">
                <span className="text-xs font-bold text-[#0B6657] mb-2">
                  Source of truth
                </span>
                <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
                  {currentStep.sourceOfTruth}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* AI Guardrails Grid (AI May vs AI Must Not) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
          {/* AI May Box */}
          <div className="bg-white rounded-3xl p-8 border border-gray-200/80 shadow-sm flex flex-col items-start text-left">
            <div className="flex items-center space-x-2 mb-4">
              <span className="text-[#0B6657] font-bold text-sm">✓</span>
              <h4 className="text-base font-bold text-[#0E2430]">
                AI may
              </h4>
            </div>
            <ul className="space-y-3 text-xs sm:text-sm text-gray-600 leading-relaxed">
              {AI_MAY_LIST.map((item, idx) => (
                <li key={idx} className="flex items-start space-x-2">
                  <span className="text-gray-400 select-none">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* AI Must Not Box (#FBF7F1 background) */}
          <div className="bg-[#FBF7F1] rounded-3xl p-8 border border-amber-200/50 shadow-sm flex flex-col items-start text-left">
            <div className="flex items-center space-x-2 mb-4">
              <span className="text-[#92400E] font-bold text-sm">✕</span>
              <h4 className="text-base font-bold text-[#0E2430]">
                AI must not
              </h4>
            </div>
            <ul className="space-y-3 text-xs sm:text-sm text-[#5B4028] leading-relaxed">
              {AI_MUST_NOT_LIST.map((item, idx) => (
                <li key={idx} className="flex items-start space-x-2">
                  <span className="text-[#92400E]/60 select-none">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
