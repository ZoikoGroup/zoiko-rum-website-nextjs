"use client"
import React, { useState } from "react";
import Image from "next/image";

interface StepItem {
  id: number;
  title: string;
  subtitle: string;
  stageTitle: string;
  description: string;
  note: string;
}

const STEPS: StepItem[] = [
  {
    id: 1,
    title: "Resolve",
    subtitle: "Current milestone & context",
    stageTitle: "Resolve",
    description:
      "ZoikoRum resolves the current milestone, governing commercial version and whether funding is required or available.",
    note: "Resolving a requirement does not mean you have permission or that every method is supported.",
  },
  {
    id: 2,
    title: "Review",
    subtitle: "Amount, currency, fees, authority",
    stageTitle: "Review",
    description:
      "ZoikoRum checks amount precision, governing currency rules, applicable fees, and authority requirements.",
    note: "Reviewing terms ensures all commercial conditions are explicitly understood before moving forward.",
  },
  {
    id: 3,
    title: "Fund",
    subtitle: "Approved payment flow",
    stageTitle: "Fund",
    description:
      "Execute the payment through the approved live gateway or configured financial instrument channel.",
    note: "Funding steps require active authorization and valid payment source attachment.",
  },
  {
    id: 4,
    title: "Confirm",
    subtitle: "Source confirmation",
    stageTitle: "Confirm",
    description:
      "Wait for the authoritative financial source to securely confirm and settle the transaction state.",
    note: "Confirmation provides the definitive state required to progress the milestone record.",
  },
  {
    id: 5,
    title: "Record",
    subtitle: "Durable evidence",
    stageTitle: "Record",
    description:
      "All immutable references, cryptographic IDs, and execution trails are permanently saved to the ledger.",
    note: "Durable evidence guarantees auditability and complete compliance transparency.",
  },
] as const;

export default function HowItWorks(): React.JSX.Element {
  const [activeStep, setActiveStep] = useState<number>(1);
  const currentData = STEPS.find((s) => s.id === activeStep) || STEPS[0];

  return (
    <section
      id="flow"
      className="w-full bg-white py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="mb-16">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
            <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
              HOW IT WORKS
            </span>
          </div>

          <h2 className="text-4xl sm:text-5xl font-semibold tracking-tight text-[#111827] max-w-xl leading-tight">
            Review the current milestone. Fund through the approved flow.{" "}
            <span className="text-[#0E5A44]">
              Wait for source confirmation.
            </span>
          </h2>
        </div>

        {/* Content Layout: Left Steps, Right Image/Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Interactive Steps List */}
          <div className="lg:col-span-5 flex flex-col gap-3">
            {STEPS.map((step) => {
              const isActive = activeStep === step.id;
              return (
                <button
                  key={step.id}
                  onClick={() => setActiveStep(step.id)}
                  className={`flex items-center gap-4 p-4 rounded-2xl text-left transition-all duration-200 border ${
                    isActive
                      ? "bg-white border-black/10 shadow-sm"
                      : "bg-transparent border-transparent hover:bg-gray-50"
                  }`}
                >
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm shrink-0 transition-colors ${
                      isActive
                        ? "bg-[#0E5A44] text-white"
                        : "bg-[#F3F4F6] text-[#4B5563]"
                    }`}
                  >
                    {step.id}
                  </div>
                  <div className="flex flex-col">
                    <span className="text-base font-bold text-[#111827] leading-tight">
                      {step.title}
                    </span>
                    <span className="text-xs text-[#6B7280] mt-0.5">
                      {step.subtitle}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Column: Featured Image with Overlay Floating Card */}
          <div className="lg:col-span-7 relative w-full">
            <div className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden shadow-md border border-black/5 bg-gray-100">
              <Image
                src="/images/fund/11.png"
                alt="Team working together on milestone review"
                fill
                sizes="(max-width: 1024px) 100vw, 60vw"
                className="object-cover"
              />

              {/* Floating Bottom Card over Image */}
              <div className="absolute bottom-6 left-6 right-6 bg-[#FDFBF7]/95 backdrop-blur-md p-6 sm:p-8 rounded-2xl shadow-lg border border-black/5">
                <div className="text-[11px] font-semibold tracking-widest text-[#6B7280] uppercase font-mono mb-2">
                  STAGE {currentData.id} OF 5
                </div>
                <h3 className="text-2xl font-bold text-[#111827] mb-3">
                  {currentData.stageTitle}
                </h3>
                <p className="text-xs sm:text-sm text-[#4B5563] leading-relaxed mb-4">
                  {currentData.description}
                </p>
                <div className="bg-[#F3EFEA] border border-[#E5DFD5] rounded-xl p-3 text-[11px] sm:text-xs text-[#374151] leading-normal font-medium">
                  {currentData.note}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
