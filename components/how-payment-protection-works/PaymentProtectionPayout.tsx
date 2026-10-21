"use client";

import React, { useState } from "react";

const STEPS = [
  {
    number: 1,
    title: "Release authorized",
    description: "Authorized instruction recorded.",
    buyerView:
      "Your release instruction has been authorized by the designated authority.",
    professionalView:
      "Release authorization is recorded. Awaiting processing instruction submission.",
  },
  {
    number: 2,
    title: "Release submitted",
    description: "Instruction sent to the provider.",
    buyerView:
      "Your release instruction has been submitted. Provider processing can still follow before the professional's payout or settlement is complete — there is no promised universal timeline.",
    professionalView:
      "Release instruction submitted to the payment provider. Processing initiated.",
  },
  {
    number: 3,
    title: "Payout processing",
    description: "Professional settlement in progress.",
    buyerView:
      "Funds are in transit through the financial provider network toward the professional account.",
    professionalView:
      "Payout settlement is currently in progress through your designated financial institution.",
  },
  {
    number: 4,
    title: "Payout settled",
    description: "Authoritative settlement complete.",
    buyerView:
      "Authoritative settlement is complete. The milestone payout has landed in the professional account.",
    professionalView:
      "Authoritative settlement complete. Funds have successfully landed in your account.",
  },
] as const;

export default function PaymentProtectionPayout() {
  const [activeTab, setActiveTab] = useState<"buyer" | "professional">("buyer");
  const [activeStep, setActiveStep] = useState<number>(2);

  const currentStepData = STEPS[activeStep - 1];

  return (
    <section
      id="payout"
      className="relative w-full bg-[#F7F5F0] text-[#0E2430] px-6 md:px-12 lg:px-20 py-16 lg:py-24 overflow-hidden"
    >
      <div className="max-w-7xl w-full mx-auto flex flex-col items-start text-left">
        {/* Section Header */}
        <div className="w-full flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-16">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <span className="w-6 h-[2px] bg-[#0B6657]" />
              <span className="text-xs md:text-sm font-semibold tracking-widest text-[#0B6657] uppercase">
                RELEASE AND PAYOUT
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.15] tracking-tight text-[#0E2430] max-w-2xl">
              Release is not the same as{" "}
              <span className="text-[#0B6657]">professional settlement.</span>
            </h2>
          </div>

          {/* View Toggle Tabs */}
          <div className="bg-[#EFECE6] p-1.5 rounded-2xl flex items-center space-x-1 shrink-0 border border-gray-300/60">
            <button
              onClick={() => setActiveTab("buyer")}
              className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                activeTab === "buyer"
                  ? "bg-white text-[#0E2430] shadow-sm"
                  : "bg-transparent text-gray-600 hover:text-[#0E2430]"
              }`}
            >
              Buyer view
            </button>
            <button
              onClick={() => setActiveTab("professional")}
              className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                activeTab === "professional"
                  ? "bg-white text-[#0E2430] shadow-sm"
                  : "bg-transparent text-gray-600 hover:text-[#0E2430]"
              }`}
            >
              Professional view
            </button>
          </div>
        </div>

        {/* Stepper Timeline */}
        <div className="w-full mb-16 overflow-x-auto pb-4">
          <div className="min-w-[700px] relative flex items-center justify-between px-8">
            {/* Connecting Horizontal Line */}
            <div className="absolute top-1/2 left-16 right-16 h-[2px] bg-gray-300/80 -translate-y-1/2 -z-0" />

            {STEPS.map((step) => {
              const isActive = activeStep === step.number;
              const isPast = activeStep > step.number;
              return (
                <div
                  key={step.number}
                  onClick={() => setActiveStep(step.number)}
                  className="relative z-10 flex flex-col items-center text-center cursor-pointer group"
                >
                  <div
                    className={`w-11 h-11 rounded-full flex items-center justify-center font-bold text-sm transition-all duration-200 ${
                      isActive
                        ? "bg-[#0B6657] text-white ring-4 ring-[#0B6657]/20 shadow-md"
                        : isPast
                          ? "bg-[#0B6657] text-white"
                          : "bg-white text-gray-700 border border-gray-300 group-hover:border-[#0B6657]"
                    }`}
                  >
                    {isPast ? "✓" : step.number}
                  </div>
                  <h4
                    className={`mt-3 text-xs sm:text-sm font-bold transition-colors ${
                      isActive
                        ? "text-[#0E2430]"
                        : "text-gray-600 group-hover:text-[#0E2430]"
                    }`}
                  >
                    {step.title}
                  </h4>
                  <p className="mt-1 text-[11px] text-gray-500 max-w-[140px] leading-snug">
                    {step.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Split Container (Info Card & Image) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 w-full items-stretch">
          {/* Left Info Card */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-8 md:p-10 border border-gray-200/80 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <span className="w-6 h-[2px] bg-[#0B6657]" />
                <span className="text-xs font-mono font-semibold tracking-widest text-[#0B6657] uppercase">
                  {activeTab === "buyer" ? "BUYER VIEW" : "PROFESSIONAL VIEW"}
                </span>
              </div>
              <p className="text-sm md:text-base text-gray-600 leading-relaxed">
                {activeTab === "buyer"
                  ? currentStepData.buyerView
                  : currentStepData.professionalView}
              </p>
            </div>
          </div>

          {/* Right Image Container */}
          <div className="lg:col-span-5 relative w-full aspect-[16/10] lg:aspect-auto rounded-3xl overflow-hidden shadow-sm">
            <img
              src="/images/how/5.png"
              alt="Professional settlement and market payout analytics"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
