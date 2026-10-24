"use client";

import React, { useState } from "react";
import Image from "next/image";

interface Step {
  num: number;
  label: string;
}

interface Option {
  id: string;
  title: string;
  description: string;
}

const STEPS: Step[] = [
  { num: 1, label: "Category" },
  { num: 2, label: "Context" },
  { num: 3, label: "Details" },
  { num: 4, label: "Evidence" },
  { num: 5, label: "Review" },
  { num: 6, label: "Received" },
];

const CATEGORY_OPTIONS: Option[] = [
  {
    id: "suspicious",
    title: "Suspicious or unsafe behavior",
    description: "Something felt unsafe or suspicious",
  },
  {
    id: "abuse",
    title: "Abuse or harassment",
    description: "Abusive or threatening conduct",
  },
  {
    id: "impersonation",
    title: "Impersonation",
    description: "Someone pretending to be someone else",
  },
  {
    id: "marketplace-integrity",
    title: "Marketplace integrity",
    description: "Manipulation or misleading conduct",
  },
  {
    id: "contested-engagement",
    title: "Contested engagement facts",
    description: "Scope, delivery or acceptance",
  },
  {
    id: "account-security",
    title: "Account or security",
    description: "Compromise, phishing, vulnerability",
  },
  {
    id: "payment-issue",
    title: "Payment issue",
    description: "Charge, payout or refund",
  },
  {
    id: "not-sure",
    title: "Not sure",
    description: "Only where general routing is configured",
  },
];

export default function ReportFlowSection() {
  const [activeStep, setActiveStep] = useState<number>(1);
  const [selectedCategory, setSelectedCategory] =
    useState<string>("suspicious");

  return (
    <section
      id="report-flow"
      className="w-full bg-white py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
              <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
                THE REPORTING FLOW · DEMO
              </span>
            </div>

            <h2 className="text-4xl sm:text-[52px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.08] max-w-2xl">
              Minimum safe context, <br />
              <span className="text-[#0E5A44]">one step at a time.</span>
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-[#6B7280] font-normal max-w-xs leading-relaxed">
            Interactive prototype — nothing is sent. Specialist issues are
            routed before you write anything sensitive.
          </p>
        </div>

        {/* Interactive Stepper Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Flow Prototype Widget */}
          <div className="lg:col-span-8 bg-[#F7F5F0] rounded-[32px] border border-black/10 shadow-[0_4px_12px_#0000001A] overflow-hidden flex flex-col justify-between">
            {/* Top Stepper Navigation Bar */}
            <div className="p-4 sm:p-6 border-b border-black/10 flex items-center justify-between overflow-x-auto no-scrollbar gap-2 sm:gap-4">
              {STEPS.map((step) => {
                const isActive = activeStep === step.num;
                const isCompleted = activeStep > step.num;

                return (
                  <button
                    key={step.num}
                    type="button"
                    onClick={() => setActiveStep(step.num)}
                    className={`flex items-center gap-2 px-3 py-1.5 rounded-full transition-all shrink-0 cursor-pointer ${
                      isActive
                        ? "bg-[#0E5A44] text-white shadow-xs"
                        : isCompleted
                          ? "bg-[#E1EDE8] text-[#0E5A44]"
                          : "text-[#6B7280] hover:text-[#111827]"
                    }`}
                  >
                    <span
                      className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-mono font-bold ${
                        isActive
                          ? "bg-white text-[#0E5A44]"
                          : isCompleted
                            ? "bg-[#0E5A44] text-white"
                            : "border border-black/20 text-[#6B7280]"
                      }`}
                    >
                      {step.num}
                    </span>
                    <span className="text-xs font-semibold whitespace-nowrap">
                      {step.label}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Step Body Content Pane */}
            <div className="p-6 sm:p-8 bg-white flex flex-col gap-6">
              <h3 className="text-lg sm:text-xl font-bold text-[#111827]">
                What best describes the concern?
              </h3>

              {/* 2-Column Options Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {CATEGORY_OPTIONS.map((option) => {
                  const isSelected = selectedCategory === option.id;

                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => setSelectedCategory(option.id)}
                      className={`text-left rounded-2xl p-4 transition-all cursor-pointer border ${
                        isSelected
                          ? "bg-white border-[#0E5A44] ring-2 ring-[#0E5A44]/20 shadow-md"
                          : "bg-white border-black/10 hover:bg-gray-50 text-[#4B5563]"
                      }`}
                    >
                      <h4 className="text-xs sm:text-sm font-bold text-[#111827] mb-1">
                        {option.title}
                      </h4>
                      <p className="text-[11px] font-normal text-[#6B7280] leading-tight">
                        {option.description}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Bottom Actions Footer */}
            <div className="p-4 sm:p-6 bg-[#F7F5F0] border-t border-black/10 flex items-center justify-end">
              <button
                type="button"
                onClick={() => setActiveStep((prev) => Math.min(prev + 1, 6))}
                className="bg-[#6B7280] hover:bg-[#4B5563] text-white text-xs font-semibold px-6 py-2.5 rounded-xl transition-colors cursor-pointer"
              >
                Continue
              </button>
            </div>
          </div>

          {/* Right Column: Image & No Wrong Door Callout */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            {/* Top Context Image Card */}
            <div className="relative w-full aspect-[4/3] rounded-[28px] overflow-hidden border border-black/10 shadow-[0_4px_12px_#0000001A] bg-gray-100">
              <Image
                src="/images/rep/7.png"
                alt="User navigating structured concern reporting flow on workstation"
                fill
                sizes="(max-width: 1024px) 100vw, 33vw"
                className="object-cover"
                priority
              />
            </div>

            {/* Bottom Callout Card: NO WRONG DOOR */}
            <div className="bg-white rounded-[24px] p-6 border border-black/10 shadow-[0_4px_12px_#0000001A] flex flex-col gap-2">
              <span className="text-[10px] font-mono font-bold tracking-widest text-[#0E5A44] uppercase">
                NO WRONG DOOR
              </span>
              <p className="text-xs text-[#4B5563] leading-relaxed font-normal">
                Choosing a dispute, security or payment issue routes you to that
                specialist — your report isn&apos;t lost.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
