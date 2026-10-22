"use client";
import React, { useState } from "react";

interface WizardStep {
  number: number;
  label: string;
  title: string;
  description: string;
  hardRule?: string;
}

const WIZARD_STEPS: WizardStep[] = [
  {
    number: 1,
    label: "Start",
    title: "Choose a supported action",
    description:
      "Upgrade, downgrade, switch context or cancel — only actions the catalog supports.",
    hardRule:
      "Hard rule · Unavailable actions appear only if the explanation helps.",
  },
  {
    number: 2,
    label: "Compare",
    title: "Compare material entitlements",
    description:
      "Review side-by-side differences in features, limits, and service access before proceeding.",
    hardRule:
      "Hard rule · No hidden term modifications or unlisted fee changes allowed.",
  },
  {
    number: 3,
    label: "Timing",
    title: "Select effective timing",
    description:
      "Choose whether changes take effect immediately or at the end of the current billing cycle.",
  },
  {
    number: 4,
    label: "Financial impact",
    title: "Review financial summary",
    description:
      "Examine prorated charges, credits, and future recurring payments with clear tax breakdowns.",
  },
  {
    number: 5,
    label: "Attestation",
    title: "Acknowledge scope adjustments",
    description:
      "Confirm awareness of any lost entitlements, limits, or profile badges before final approval.",
  },
  {
    number: 6,
    label: "Revalidate",
    title: "Revalidate payment and terms",
    description:
      "Re-authenticate secure payment credentials and accept governing catalog rules.",
  },
  {
    number: 7,
    label: "Commit",
    title: "Confirm explicit changes",
    description:
      "Review the final summary checklist before submitting the authoritative change request.",
  },
  {
    number: 8,
    label: "Result",
    title: "Execution confirmed",
    description:
      "Change processed successfully with full audit trail record attached to your workspace.",
  },
] as const;

export default function ChangeDowngradeCancellation() {
  const [activeStepIndex, setActiveStepIndex] = useState<number>(0);
  const currentStep = WIZARD_STEPS[activeStepIndex];

  const handleNext = () => {
    if (activeStepIndex < WIZARD_STEPS.length - 1) {
      setActiveStepIndex((prev) => prev + 1);
    }
  };

  return (
    <section
      id="change-downgrade-cancellation"
      className="w-full bg-[#F7F5F0] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 gap-6">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
              <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
                CHANGE, DOWNGRADE & CANCELLATION
              </span>
            </div>

            <h2 className="text-4xl sm:text-[54px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.1] max-w-2xl">
              See the consequence{" "}
              <span className="text-[#0E5A44]">before you confirm.</span>
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-[#6B7280] font-normal max-w-xs leading-relaxed">
            Walk through a change. Try “Simulate offer expiry” on the review
            step.
          </p>
        </div>

        {/* Multi-Step Wizard Container */}
        <div className="bg-white rounded-[32px] overflow-hidden border border-black/10 shadow-lg grid grid-cols-1 lg:grid-cols-12 min-h-[500px]">
          {/* Left Navigation Steps Sidebar (#F6F4EF) */}
          <div className="lg:col-span-4 bg-[#F6F4EF] p-6 sm:p-8 border-r border-black/10 flex flex-col justify-between">
            <div className="flex flex-col gap-1.5">
              {WIZARD_STEPS.map((step, idx) => {
                const isActive = idx === activeStepIndex;
                const isCompleted = idx < activeStepIndex;

                return (
                  <button
                    key={step.number}
                    onClick={() => setActiveStepIndex(idx)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-xs font-medium transition-all duration-200 text-left cursor-pointer ${
                      isActive
                        ? "bg-white text-[#111827] font-bold shadow-xs border border-black/5"
                        : isCompleted
                          ? "text-[#0E5A44] hover:bg-black/5"
                          : "text-[#9CA3AF] hover:text-[#374151] hover:bg-black/5"
                    }`}
                  >
                    <span
                      className={`w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-mono font-bold shrink-0 ${
                        isActive
                          ? "bg-[#0E5A44] text-white"
                          : isCompleted
                            ? "bg-[#E1EDE8] text-[#0E5A44]"
                            : "bg-black/5 text-[#9CA3AF]"
                      }`}
                    >
                      {step.number}
                    </span>
                    <span>{step.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Main Wizard Step Workspace */}
          <div className="lg:col-span-8 p-8 sm:p-12 flex flex-col bg-white">
            <div>
              {/* Step Subtitle Indicator */}
              <div className="flex items-center gap-2 mb-6">
                <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
                <span className="text-[10px] sm:text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
                  STEP {currentStep.number} OF {WIZARD_STEPS.length} ·{" "}
                  {currentStep.label.toUpperCase()}
                </span>
              </div>

              {/* Step Main Title */}
              <h3 className="text-2xl sm:text-3xl font-bold text-[#111827] mb-4">
                {currentStep.title}
              </h3>

              {/* Step Description */}
              <p className="text-xs sm:text-sm text-[#4B5563] leading-relaxed font-normal mb-8 max-w-xl">
                {currentStep.description}
              </p>

              {/* Hard Rule Notice Box (if present) */}
              {currentStep.hardRule && (
                <div className="bg-[#F4EAD7] text-[#855B14] border border-[#E5D7BF] text-xs font-semibold px-4 py-3.5 rounded-2xl mb-8 leading-relaxed max-w-xl">
                  {currentStep.hardRule}
                </div>
              )}
            </div>

            {/* Step Action Buttons */}
            <div className="pt-2 border-t border-black/5 flex items-center gap-4">
              {activeStepIndex < WIZARD_STEPS.length - 1 ? (
                <button
                  onClick={handleNext}
                  className="bg-[#111827] hover:bg-black text-white text-xs sm:text-sm font-semibold px-8 py-3.5 rounded-xl transition-colors shadow-xs"
                >
                  Continue
                </button>
              ) : (
                <button
                  onClick={() => setActiveStepIndex(0)}
                  className="bg-[#0E5A44] hover:bg-[#0B4836] text-white text-xs sm:text-sm font-semibold px-8 py-3.5 rounded-xl transition-colors shadow-xs"
                >
                  Restart preview
                </button>
              )}

              {activeStepIndex > 0 && (
                <button
                  onClick={() => setActiveStepIndex((prev) => prev - 1)}
                  className="bg-white hover:bg-gray-50 text-[#111827] border border-black/15 text-xs sm:text-sm font-semibold px-6 py-3.5 rounded-xl transition-colors"
                >
                  Back
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
