"use client";

import React, { useState } from "react";

const STAGES = [
  {
    number: 1,
    title: "Choose",
    subtitle:
      "Decide whether you’re joining as an individual professional or a professional-services firm.",
    question: "Am I joining as an individual or a firm?",
    whatYouDo:
      "Pick your path once. Shared and path-specific requirements are explained.",
    goodToKnow: "Switching later shows an impact warning first.",
  },
  {
    number: 2,
    title: "Build",
    subtitle:
      "Set up your profile basics, services, geography, and professional context.",
    question: "What information do I need to enter?",
    whatYouDo:
      "Provide your core identity, service offerings, and geographical scope.",
    goodToKnow: "You can save your progress and return before submission.",
  },
  {
    number: 3,
    title: "Verify",
    subtitle:
      "Complete identity, credential, and relevant professional verification checks.",
    question: "What verifications are required?",
    whatYouDo:
      "Submit requested documentation matching your services and jurisdictions.",
    goodToKnow:
      "Missing or unverified details are never filled in automatically.",
  },
  {
    number: 4,
    title: "Configure",
    subtitle:
      "Set up your availability, pricing model, and engagement preferences.",
    question: "How do I set my rates and availability?",
    whatYouDo:
      "Choose your approved rate model, starting prices, and current capacity.",
    goodToKnow:
      "Rates and availability can be updated as your schedule changes.",
  },
  {
    number: 5,
    title: "Review",
    subtitle:
      "Review your complete application package before submitting for readiness check.",
    question: "Who reviews my application?",
    whatYouDo:
      "Check all provided details, disclosures, and declarations for accuracy.",
    goodToKnow:
      "Publication requires successful review and readiness confirmation.",
  },
  {
    number: 6,
    title: "Publish",
    subtitle:
      "Go live on ZoikoRum and start receiving structured buyer requirements.",
    question: "When do I appear in discovery?",
    whatYouDo:
      "Publish your verified profile and start receiving relevant demand.",
    goodToKnow: "You maintain full control over the opportunities you pursue.",
  },
] as const;

export default function ProfessionalApplicationJourney() {
  const [activeStage, setActiveStage] = useState<number>(1);
  const currentStage =
    STAGES.find((s) => s.number === activeStage) || STAGES[0];

  return (
    <section className="relative w-full bg-white text-[#0E2430] px-6 md:px-12 lg:px-20 py-16 lg:py-24 overflow-hidden">
      <div className="max-w-7xl w-full mx-auto flex flex-col items-start text-left">
        {/* Section Header */}
        <div className="max-w-3xl mb-12 flex flex-col items-start text-left">
          <div className="flex items-center space-x-2 mb-4">
            <span className="w-6 h-[2px] bg-[#0B6657]" />
            <span className="text-xs md:text-sm font-semibold tracking-wide text-[#0B6657] uppercase">
              The application journey
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.15] tracking-tight text-[#0E2430] mb-4">
            Choose. Build. Verify. Configure. Review. Publish.
          </h2>

          <p className="text-gray-600 text-base md:text-lg leading-relaxed">
            Six stages, the same for everyone, even when the evidence you need
            varies by service or jurisdiction.
          </p>
        </div>

        {/* Stepper Timeline Bar */}
        <div className="w-full mb-8 overflow-x-auto pb-4">
          <div className="min-w-[640px] relative flex items-center justify-between px-6">
            {/* Horizontal Line behind steps */}
            <div className="absolute top-1/2 left-12 right-12 h-[2px] bg-gray-200 -translate-y-1/2 -z-0" />

            {STAGES.map((stage) => {
              const isActive = stage.number === activeStage;
              return (
                <div
                  key={stage.number}
                  onClick={() => setActiveStage(stage.number)}
                  className="relative z-10 flex flex-col items-center cursor-pointer group"
                >
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all duration-200 ${
                      isActive
                        ? "bg-[#0B6657] text-white ring-4 ring-[#0B6657]/20 shadow-sm"
                        : "bg-white text-gray-700 border border-gray-300 group-hover:border-[#0B6657]"
                    }`}
                  >
                    {stage.number}
                  </div>
                  <span
                    className={`mt-2 text-xs font-semibold whitespace-nowrap transition-colors ${
                      isActive
                        ? "text-[#0E2430]"
                        : "text-gray-500 group-hover:text-[#0E2430]"
                    }`}
                  >
                    {stage.title}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Interactive Stage Detail Card */}
        <div className="w-full bg-[#FAFAF8] rounded-3xl p-8 md:p-10 border border-gray-200/80 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Stage Info */}
            <div className="lg:col-span-5 flex flex-col items-start">
              <span className="text-xs font-semibold text-[#0B6657] uppercase tracking-wider mb-2">
                Stage {currentStage.number} of 6
              </span>
              <h3 className="text-2xl md:text-3xl font-bold text-[#0E2430] mb-3">
                {currentStage.title}
              </h3>
              <p className="text-sm md:text-base text-gray-600 leading-relaxed">
                {currentStage.subtitle}
              </p>
            </div>

            {/* 3 Information Cards */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {/* Your Question */}
              <div className="bg-white rounded-2xl p-5 border border-gray-200/80 shadow-sm flex flex-col items-start">
                <span className="text-xs font-bold text-[#0B6657] mb-2">
                  Your question
                </span>
                <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
                  {currentStage.question}
                </p>
              </div>

              {/* What You'll Do */}
              <div className="bg-white rounded-2xl p-5 border border-gray-200/80 shadow-sm flex flex-col items-start">
                <span className="text-xs font-bold text-[#0B6657] mb-2">
                  What you’ll do
                </span>
                <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
                  {currentStage.whatYouDo}
                </p>
              </div>

              {/* Good to Know */}
              <div className="bg-white rounded-2xl p-5 border border-gray-200/80 shadow-sm flex flex-col items-start">
                <span className="text-xs font-bold text-[#92400E] mb-2">
                  Good to know
                </span>
                <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
                  {currentStage.goodToKnow}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
