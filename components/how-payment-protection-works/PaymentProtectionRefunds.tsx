"use client";

import React, { useState } from "react";

const REFUND_STAGES = [
  {
    number: "01",
    title: "Requested",
    description: "A refund has been requested.",
  },
  {
    number: "02",
    title: "Under review",
    description: "Governing terms and current state are evaluated.",
  },
  {
    number: "03",
    title: "Approved",
    description: "A refund decision is authorized.",
  },
  {
    number: "04",
    title: "Refunded",
    description: "Provider-confirmed outcome.",
  },
] as const;

export default function PaymentProtectionRefunds() {
  const [activeStageIndex, setActiveStageIndex] = useState<number>(1); // Default to stage 02 (Under review)

  return (
    <section
      id="refunds"
      className="relative w-full bg-[#F7F5F0] text-[#0E2430] px-6 md:px-12 lg:px-20 py-16 lg:py-24 overflow-hidden"
    >
      <div className="max-w-7xl w-full mx-auto flex flex-col items-start text-left">
        {/* Header Layout */}
        <div className="w-full flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-16">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <span className="w-6 h-[2px] bg-[#0B6657]" />
              <span className="text-xs md:text-sm font-semibold tracking-widest text-[#0B6657] uppercase">
                REFUNDS AND CANCELLATION
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.15] tracking-tight text-[#0E2430] max-w-2xl">
              A refund request{" "}
              <span className="text-[#0B6657]">is not a completed refund.</span>
              
            </h2>
          </div>

          <div className="flex items-center space-x-2 text-xs sm:text-sm font-semibold text-[#0E2430] cursor-pointer group">
            <span>Refund & Cancellation</span>
            <span className="group-hover:translate-x-1 transition-transform">
              →
            </span>
          </div>
        </div>

        {/* 4 Stages Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full mb-8">
          {REFUND_STAGES.map((stage, idx) => {
            const isActive = activeStageIndex === idx;
            return (
              <div
                key={idx}
                onClick={() => setActiveStageIndex(idx)}
                className={`rounded-3xl p-6 sm:p-8 cursor-pointer transition-all flex flex-col justify-between border ${
                  isActive
                    ? "bg-[#0E2430] text-white border-[#0E2430] shadow-md"
                    : "bg-white text-[#0E2430] border-gray-200/80 hover:border-gray-300"
                }`}
              >
                <div>
                  <span
                    className={`text-xs font-mono font-bold block mb-6 ${isActive ? "text-[#0B6657]" : "text-[#0B6657]"}`}
                  >
                    {stage.number}
                  </span>
                  <h3
                    className={`text-lg font-bold mb-2 ${isActive ? "text-white" : "text-[#0E2430]"}`}
                  >
                    {stage.title}
                  </h3>
                </div>
                <p
                  className={`text-xs sm:text-sm leading-relaxed ${isActive ? "text-gray-300" : "text-gray-600"}`}
                >
                  {stage.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Bottom Action & Note Bar */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 w-full items-center">
          {/* Note Left */}
          <div className="lg:col-span-7 bg-white rounded-2xl p-6 border border-gray-200/80 shadow-sm flex items-center">
            <p className="text-xs sm:text-sm text-gray-700 leading-relaxed font-medium">
              Outcome depends on terms, policy, current work/payment state and
              provider mechanics.
            </p>
          </div>

          {/* Action Buttons Right */}
          <div className="lg:col-span-5 flex flex-col sm:flex-row items-stretch sm:items-center gap-4 justify-end">
            <button className="px-6 py-3.5 rounded-xl bg-[#0E2430] hover:bg-[#1a3644] text-white font-semibold text-xs sm:text-sm transition-colors shadow-sm cursor-pointer text-center">
              Open Refund & Cancellation
            </button>
            <button className="px-6 py-3.5 rounded-xl bg-white hover:bg-gray-50 text-[#0E2430] border border-gray-200/80 font-semibold text-xs sm:text-sm transition-colors shadow-sm cursor-pointer text-center">
              Dispute Resolution
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
