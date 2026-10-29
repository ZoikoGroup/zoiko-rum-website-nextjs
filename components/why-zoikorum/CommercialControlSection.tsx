"use client";

import React from "react";

interface WorkStateStep {
  title: string;
  subtitle: string;
  status: string;
  statusStyle: string;
  isCompleted: boolean;
}

interface PaymentStateStep {
  title: string;
  subtitle: string;
  status: string;
  statusStyle: string;
  isCompleted: boolean;
}

const WORK_STATE_STEPS: WorkStateStep[] = [
  {
    title: "Scope agreed",
    subtitle: "SOW v[n] - connected to the engagement",
    status: "Agreed",
    statusStyle: "bg-[#E1EDE8] text-[#0E5A44] border-black/5",
    isCompleted: true,
  },
  {
    title: "Milestone 1 accepted",
    subtitle: "Accepted by the authorized reviewer",
    status: "Accepted",
    statusStyle: "bg-[#E1EDE8] text-[#0E5A44] border-black/5",
    isCompleted: true,
  },
  {
    title: "Milestone 2 submitted",
    subtitle: "Awaiting acceptance",
    status: "In review",
    statusStyle: "bg-[#FEF3C7] text-[#92400E] border-amber-200",
    isCompleted: false,
  },
];

const PAYMENT_STATE_STEPS: PaymentStateStep[] = [
  {
    title: "Funding",
    subtitle: "Source-confirmed",
    status: "Confirmed",
    statusStyle: "bg-[#E1EDE8] text-[#0E5A44] border-black/5",
    isCompleted: true,
  },
  {
    title: "Release M1",
    subtitle: "After acceptance and approval",
    status: "Released",
    statusStyle: "bg-[#E1EDE8] text-[#0E5A44] border-black/5",
    isCompleted: true,
  },
  {
    title: "Release M2",
    subtitle: "Waits for acceptance",
    status: "Not yet",
    statusStyle: "bg-gray-100 text-[#6B7280] border-black/10",
    isCompleted: false,
  },
];

export default function CommercialControlSection() {
  return (
    <section
      id="commercial-control"
      className="w-full bg-[#FFFFFF] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
              <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
                CLEARER COMMERCIAL CONTROL
              </span>
            </div>

            <h2 className="text-4xl sm:text-[52px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.08] max-w-2xl">
              Scope, milestones, <br />
              acceptance <span className="text-[#0E5A44]">
                and payment
              </span>{" "}
              <br />
              <span className="text-[#0E5A44]">state — together.</span>
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-[#6B7280] font-normal max-w-xs leading-relaxed">
            Where supported, payment state connects to work state; applicable
            terms are disclosed before use.
          </p>
        </div>

        {/* 2-Column Comparison Cards: Work state vs Payment state */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          {/* Work State Card */}
          <div className="bg-white rounded-[32px] p-6 sm:p-8 border border-black/10 shadow-[0_4px_12px_#0000001A] flex flex-col gap-8">
            <div className="flex items-center justify-between pb-4 border-b border-black/10">
              <h3 className="text-base sm:text-lg font-bold text-[#111827]">
                Work state
              </h3>
              <span className="text-[10px] font-mono font-bold tracking-widest text-[#6B7280] uppercase">
                CONTRACTS &amp; MILESTONES
              </span>
            </div>

            {/* Vertical Timeline Steps */}
            <div className="flex flex-col gap-6">
              {WORK_STATE_STEPS.map((step, idx) => (
                <div
                  key={idx}
                  className="relative flex items-start justify-between gap-4"
                >
                  {/* Timeline Connecting Line */}
                  {idx < WORK_STATE_STEPS.length - 1 && (
                    <div className="absolute left-3.5 top-8 bottom-[-24px] w-[2px] bg-black/10" />
                  )}

                  <div className="flex items-start gap-4">
                    {/* Circle Indicator */}
                    <div
                      className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 z-10 ${
                        step.isCompleted
                          ? "bg-[#0E5A44] text-white"
                          : "border-2 border-black/20 bg-white"
                      }`}
                    >
                      {step.isCompleted && (
                        <div className="w-2.5 h-2.5 rounded-full bg-white" />
                      )}
                    </div>

                    <div className="flex flex-col">
                      <h4 className="text-xs sm:text-sm font-bold text-[#111827]">
                        {step.title}
                      </h4>
                      <p className="text-[11px] font-mono text-[#6B7280]">
                        {step.subtitle}
                      </p>
                    </div>
                  </div>

                  <span
                    className={`text-[10px] font-mono font-bold px-3 py-1 rounded-full border shrink-0 ${step.statusStyle}`}
                  >
                    {step.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Payment State Card */}
          <div className="bg-white rounded-[32px] p-6 sm:p-8 border border-black/10 shadow-[0_4px_12px_#0000001A] flex flex-col gap-8">
            <div className="flex items-center justify-between pb-4 border-b border-black/10">
              <h3 className="text-base sm:text-lg font-bold text-[#111827]">
                Payment state
              </h3>
              <span className="text-[10px] font-mono font-bold tracking-widest text-[#6B7280] uppercase">
                PAYMENT PROTECTION · WHERE SUPPORTED
              </span>
            </div>

            {/* Vertical Timeline Steps */}
            <div className="flex flex-col gap-6">
              {PAYMENT_STATE_STEPS.map((step, idx) => (
                <div
                  key={idx}
                  className="relative flex items-start justify-between gap-4"
                >
                  {/* Timeline Connecting Line */}
                  {idx < PAYMENT_STATE_STEPS.length - 1 && (
                    <div className="absolute left-3.5 top-8 bottom-[-24px] w-[2px] bg-black/10" />
                  )}

                  <div className="flex items-start gap-4">
                    {/* Circle Indicator */}
                    <div
                      className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 z-10 ${
                        step.isCompleted
                          ? "bg-[#0E5A44] text-white"
                          : "border-2 border-black/20 bg-white"
                      }`}
                    >
                      {step.isCompleted && (
                        <div className="w-2.5 h-2.5 rounded-full bg-white" />
                      )}
                    </div>

                    <div className="flex flex-col">
                      <h4 className="text-xs sm:text-sm font-bold text-[#111827]">
                        {step.title}
                      </h4>
                      <p className="text-[11px] font-mono text-[#6B7280]">
                        {step.subtitle}
                      </p>
                    </div>
                  </div>

                  <span
                    className={`text-[10px] font-mono font-bold px-3 py-1 rounded-full border shrink-0 ${step.statusStyle}`}
                  >
                    {step.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
