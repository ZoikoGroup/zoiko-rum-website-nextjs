import React from "react";
import { Check, X } from "lucide-react";

interface CapabilityItem {
  text: string;
}

const CAN_ITEMS: CapabilityItem[] = [
  {
    text: "Explain the current permitted payment state and its authoritative owner.",
  },
  {
    text: "Identify a missing prerequisite, stale context or source-unavailable condition.",
  },
  {
    text: "Route you to the correct specialist action without losing context.",
  },
  { text: "Create and track a payment-support case with safe context." },
  {
    text: "Invoke only support-safe remediation exposed by authoritative services.",
  },
  { text: "Link source events and Records/Audit evidence where permitted." },
] as const;

const CANNOT_ITEMS: CapabilityItem[] = [
  { text: "Create or fabricate a funding, release, refund or payout state." },
  { text: "Approve a milestone, budget, release, refund or dispute outcome." },
  {
    text: "Bypass an active hold, dispute, policy rule or organization permission.",
  },
  {
    text: "Change provider/payment credentials or ask for prohibited secrets.",
  },
  {
    text: "Invent or guarantee provider, settlement, payout or refund timing.",
  },
  {
    text: "Rewrite authoritative payment history or use case notes as a ledger.",
  },
] as const;

export default function PaymentSupportCapabilities() {
  return (
    <section
      id="capabilities"
      className="w-full bg-white py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="mb-12 sm:mb-16">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
            <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
              WHAT PAYMENT SUPPORT CAN AND CANNOT DO
            </span>
          </div>

          <h2 className="text-4xl sm:text-[54px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.1] max-w-3xl">
            Support can diagnose and route.{" "}
            <span className="text-[#0E5A44]">
              It does not silently move money.
            </span>
          </h2>
        </div>

        {/* Side-by-Side Comparison Container */}
        <div className="bg-white rounded-[32px] border border-black/10 shadow-sm overflow-hidden grid grid-cols-1 lg:grid-cols-2">
          {/* Left Column: Payment Support Can (White Background) */}
          <div className="p-6 sm:p-8 lg:p-10 bg-white flex flex-col justify-between">
            <div>
              {/* Card Header */}
              <div className="flex items-center gap-3 mb-8">
                <div className="w-7 h-7 rounded-full bg-[#E1EDE8] text-[#0E5A44] flex items-center justify-center shrink-0">
                  <Check className="w-4 h-4 stroke-[2.5]" />
                </div>
                <h3 className="text-base sm:text-lg font-bold text-[#111827]">
                  Payment Support can
                </h3>
              </div>

              {/* Items List */}
              <div className="flex flex-col divide-y divide-black/5">
                {CAN_ITEMS.map((item, index) => (
                  <div
                    key={index}
                    className="py-3.5 first:pt-0 last:pb-0 flex items-start gap-3"
                  >
                    <Check className="w-4 h-4 text-[#0E5A44] shrink-0 mt-0.5" />
                    <span className="text-xs sm:text-sm text-[#374151] leading-relaxed font-normal">
                      {item.text}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Payment Support Cannot (Dark Background) */}
          <div className="p-6 sm:p-8 lg:p-10 bg-[#111827] text-white flex flex-col justify-between rounded-b-[32px] lg:rounded-b-none lg:rounded-r-[32px]">
            <div>
              {/* Card Header */}
              <div className="flex items-center gap-3 mb-8">
                <div className="w-7 h-7 rounded-full bg-white/10 text-gray-300 flex items-center justify-center shrink-0">
                  <X className="w-4 h-4 stroke-[2.5]" />
                </div>
                <h3 className="text-base sm:text-lg font-bold text-white">
                  Payment Support cannot
                </h3>
              </div>

              {/* Items List */}
              <div className="flex flex-col divide-y divide-white/10">
                {CANNOT_ITEMS.map((item, index) => (
                  <div
                    key={index}
                    className="py-3.5 first:pt-0 last:pb-0 flex items-start gap-3"
                  >
                    <X className="w-4 h-4 text-gray-400 shrink-0 mt-0.5" />
                    <span className="text-xs sm:text-sm text-gray-300 leading-relaxed font-normal">
                      {item.text}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
