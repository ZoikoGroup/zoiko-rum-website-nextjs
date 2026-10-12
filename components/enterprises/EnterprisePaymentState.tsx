"use client";

import React from "react";
import Image from "next/image";

const PAYMENT_STATE_ITEMS = [
  {
    label: "Funding",
    description:
      "Shows whether a supported funding action exists for this engagement. No implication that ZoikoRum holds funds unless approved.",
  },
  {
    label: "Hold or dispute",
    description:
      "A visible blocker routed to the applicable specialist process.",
  },
  {
    label: "Settlement and payout",
    description:
      "Professional payout follows settlement and isn't the same as buyer approval.",
  },
  {
    label: "Refund or cancellation",
    description:
      "A separate governed process. Cancellation doesn't automatically mean refund.",
  },
  {
    label: "Payment record",
    description:
      "Source-linked funding, release, hold and refund references for authorized roles.",
  },
] as const;

export default function EnterprisePaymentState() {
  return (
    <section className="relative w-full bg-white text-[#0E2430] px-6 md:px-12 lg:px-20 py-16 lg:py-24 overflow-hidden">
      <div className="max-w-7xl w-full mx-auto flex flex-col items-start text-left">
        {/* Section Header */}
        <div className="max-w-3xl mb-16 flex flex-col items-start text-left">
          <div className="flex items-center space-x-2 mb-4">
            <span className="w-6 h-[2px] bg-[#0B6657]" />
            <span className="text-xs md:text-sm font-semibold tracking-wide text-[#0B6657] uppercase">
              Payment-state control
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.15] tracking-tight text-[#0E2430] mb-4">
            Financial state follows accepted work and approvals, where
            supported.
          </h2>

          <p className="text-gray-600 text-base md:text-lg leading-relaxed">
            Each state is shown separately and sourced from the payment domain.
            Sensitive financial and provider details are masked by role.
          </p>
        </div>

        {/* Content Grid: Left Image, Right Table/List */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center w-full">
          {/* Left Column: Image */}
          <div className="lg:col-span-5 flex items-center justify-center w-full">
            <div className="relative w-full rounded-3xl overflow-hidden shadow-sm">
              <Image
                src="/images/enterprises/5.png"
                alt="Payment state control illustration showing financial settlement, funding status, and masked payment records"
                width={800}
                height={800}
                className="w-full h-auto object-cover"
                priority
              />
            </div>
          </div>

          {/* Right Column: Information Card List */}
          <div className="lg:col-span-7 w-full bg-white rounded-2xl border border-gray-200/80 shadow-sm overflow-hidden">
            <div className="flex flex-col w-full">
              {PAYMENT_STATE_ITEMS.map((item, index) => {
                const isLast = index === PAYMENT_STATE_ITEMS.length - 1;
                return (
                  <div
                    key={index}
                    className={`grid grid-cols-1 sm:grid-cols-12 p-6 gap-2 sm:gap-6 items-center ${
                      !isLast ? "border-b border-gray-200/80" : ""
                    }`}
                  >
                    <div className="sm:col-span-4 font-bold text-sm text-[#0E2430]">
                      {item.label}
                    </div>
                    <div className="sm:col-span-8 text-sm text-gray-600 leading-relaxed">
                      {item.description}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
