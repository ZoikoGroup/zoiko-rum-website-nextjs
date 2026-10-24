"use client";

import React from "react";

interface RailStep {
  title: string;
  subtitle: string;
  badgeText: string;
  badgeStyle: string;
  dotStyle: string;
  lineStyle?: string;
}

const DISPUTE_RAIL_STEPS: RailStep[] = [
  {
    title: "Case opened",
    subtitle: "Neutral · not a finding",
    badgeText: "Open",
    badgeStyle: "bg-gray-100 text-[#4B5563] border border-black/10",
    dotStyle: "bg-[#0E5A44] border-2 border-[#0E5A44]",
    lineStyle: "bg-[#0E5A44]",
  },
  {
    title: "Review",
    subtitle: "Evidence requested from both parties",
    badgeText: "In review",
    badgeStyle: "bg-[#FAF3E8] text-[#855B14] border border-[#855B14]/20",
    dotStyle: "bg-white border-2 border-[#0E5A44]",
    lineStyle: "bg-gray-200",
  },
  {
    title: "Authorized outcome",
    subtitle: "Recorded by the authority",
    badgeText: "Pending",
    badgeStyle: "bg-gray-100 text-[#6B7280] border border-black/10",
    dotStyle: "bg-white border-2 border-gray-300",
  },
];

const PAYMENT_RAIL_STEPS: RailStep[] = [
  {
    title: "Funding",
    subtitle: "Source-confirmed",
    badgeText: "Confirmed",
    badgeStyle: "bg-[#E1EDE8] text-[#0E5A44] border border-[#0E5A44]/20",
    dotStyle: "bg-[#0E5A44] border-2 border-[#0E5A44]",
    lineStyle: "bg-[#0E5A44]",
  },
  {
    title: "Release",
    subtitle: "Authoritative hold, where supported",
    badgeText: "On hold",
    badgeStyle: "bg-[#FAF3E8] text-[#855B14] border border-[#855B14]/20",
    dotStyle: "bg-white border-2 border-[#0E5A44]",
    lineStyle: "bg-gray-200",
  },
  {
    title: "Downstream execution",
    subtitle: "Provider-confirmed only — an outcome isn't execution",
    badgeText: "Not started",
    badgeStyle: "bg-gray-100 text-[#6B7280] border border-black/10",
    dotStyle: "bg-white border-2 border-gray-300",
  },
];

export default function PaymentImpactSection() {
  return (
    <section
      id="payment-impact"
      className="w-full bg-[#FFFFFF] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-12">
        {/* Header Section */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
            <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
              PAYMENT IMPACT
            </span>
          </div>

          <h2 className="text-4xl sm:text-[52px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.08] max-w-3xl">
            A dispute can affect <br />
            payment <span className="text-[#0E5A44]">
              without becoming
            </span>{" "}
            <br />
            <span className="text-[#0E5A44]">the payment system.</span>
          </h2>
        </div>

        {/* Dual Parallel Rail Card Comparison Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {/* Dispute Rail Card */}
          <div className="bg-white rounded-[32px] p-6 sm:p-8 border border-black/10 shadow-[0_4px_12px_#0000001A] flex flex-col justify-between gap-8">
            <div className="flex items-center justify-between border-b border-black/10 pb-4">
              <h3 className="text-base sm:text-lg font-bold text-[#111827]">
                Dispute rail
              </h3>
              <span className="text-[10px] font-mono font-bold tracking-widest text-[#9CA3AF] uppercase">
                DISPUTE RESOLUTION
              </span>
            </div>

            {/* Timeline Steps */}
            <div className="flex flex-col gap-8 relative pl-2">
              {DISPUTE_RAIL_STEPS.map((step, idx) => (
                <div
                  key={idx}
                  className="relative flex items-start justify-between gap-4 group"
                >
                  {/* Left Step Circle & Vertical Connector Line */}
                  <div className="flex items-start gap-4">
                    <div className="relative flex flex-col items-center">
                      <div
                        className={`w-4 h-4 rounded-full shrink-0 mt-0.5 z-10 ${step.dotStyle}`}
                      />
                      {idx < DISPUTE_RAIL_STEPS.length - 1 && (
                        <span
                          className={`absolute top-4 w-[2px] h-[calc(100%+20px)] ${step.lineStyle}`}
                        />
                      )}
                    </div>

                    <div className="flex flex-col">
                      <h4 className="text-xs sm:text-sm font-bold text-[#111827]">
                        {step.title}
                      </h4>
                      <p className="text-[11px] sm:text-xs text-[#6B7280] font-normal leading-relaxed">
                        {step.subtitle}
                      </p>
                    </div>
                  </div>

                  {/* Right Status Badge */}
                  <span
                    className={`text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full shrink-0 ${step.badgeStyle}`}
                  >
                    {step.badgeText}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Payment Rail Card */}
          <div className="bg-white rounded-[32px] p-6 sm:p-8 border border-black/10 shadow-[0_4px_12px_#0000001A] flex flex-col justify-between gap-8">
            <div className="flex items-center justify-between border-b border-black/10 pb-4">
              <h3 className="text-base sm:text-lg font-bold text-[#111827]">
                Payment rail
              </h3>
              <span className="text-[10px] font-mono font-bold tracking-widest text-[#9CA3AF] uppercase">
                PAYMENTS / PROVIDER
              </span>
            </div>

            {/* Timeline Steps */}
            <div className="flex flex-col gap-8 relative pl-2">
              {PAYMENT_RAIL_STEPS.map((step, idx) => (
                <div
                  key={idx}
                  className="relative flex items-start justify-between gap-4 group"
                >
                  {/* Left Step Circle & Vertical Connector Line */}
                  <div className="flex items-start gap-4">
                    <div className="relative flex flex-col items-center">
                      <div
                        className={`w-4 h-4 rounded-full shrink-0 mt-0.5 z-10 ${step.dotStyle}`}
                      />
                      {idx < PAYMENT_RAIL_STEPS.length - 1 && (
                        <span
                          className={`absolute top-4 w-[2px] h-[calc(100%+20px)] ${step.lineStyle}`}
                        />
                      )}
                    </div>

                    <div className="flex flex-col">
                      <h4 className="text-xs sm:text-sm font-bold text-[#111827]">
                        {step.title}
                      </h4>
                      <p className="text-[11px] sm:text-xs text-[#6B7280] font-normal leading-relaxed">
                        {step.subtitle}
                      </p>
                    </div>
                  </div>

                  {/* Right Status Badge */}
                  <span
                    className={`text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full shrink-0 ${step.badgeStyle}`}
                  >
                    {step.badgeText}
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
