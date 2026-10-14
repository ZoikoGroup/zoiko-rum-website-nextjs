"use client";

import React, { useState } from "react";

type SpendAmount = 5000 | 10000 | 25000;

interface CostData {
  servicesAmount: string;
  essentialsFee: string;
  businessFee: string;
  essentialsSubtotal: string;
  businessSubtotal: string;
  essentialsSubscription: string;
  businessSubscription: string;
  taxProcessing: string;
  essentialsTotal: string;
  businessTotal: string;
  calloutBold: string;
  calloutText: string;
}

const COST_DATA: Record<SpendAmount, CostData> = {
  5000: {
    servicesAmount: "$5,000",
    essentialsFee: "$250 (5%)",
    businessFee: "$150 (3%)",
    essentialsSubtotal: "$5,250",
    businessSubtotal: "$5,150",
    essentialsSubscription: "$0 / month",
    businessSubscription: "$199 / month",
    taxProcessing: "Shown separately",
    essentialsTotal: "$250",
    businessTotal: "$349",
    calloutBold: "Essentials costs less at this spend.",
    calloutText:
      "Business becomes cheaper in platform cost at about $9,950 of eligible monthly spend, before the value of team controls.",
  },
  10000: {
    servicesAmount: "$10,000",
    essentialsFee: "$500 (5%)",
    businessFee: "$300 (3%)",
    essentialsSubtotal: "$10,500",
    businessSubtotal: "$10,300",
    essentialsSubscription: "$0 / month",
    businessSubscription: "$199 / month",
    taxProcessing: "Shown separately",
    essentialsTotal: "$500",
    businessTotal: "$499",
    calloutBold: "Business costs less at this spend.",
    calloutText:
      "At $10,000 monthly spend, Business platform cost ($499) is lower than Essentials ($500), plus includes full team controls.",
  },
  25000: {
    servicesAmount: "$25,000",
    essentialsFee: "$1,250 (5%)",
    businessFee: "$750 (3%)",
    essentialsSubtotal: "$26,250",
    businessSubtotal: "$25,750",
    essentialsSubscription: "$0 / month",
    businessSubscription: "$199 / month",
    taxProcessing: "Shown separately",
    essentialsTotal: "$1,250",
    businessTotal: "$949",
    calloutBold: "Business saves $301/month at this spend.",
    calloutText:
      "At $25,000 monthly spend, Business platform cost ($949) is lower than Essentials ($1,250), plus includes full team controls.",
  },
};

const KEY_TERMS = [
  {
    label: "Fee base",
    description:
      "Approved professional service compensation. Expenses, bonuses, refunds and taxes are treated per the published schedule.",
  },
  {
    label: "Processing",
    description:
      "Pass-through or included per market; never added after you authorize.",
  },
  {
    label: "Cross-border",
    description:
      "FX source, any spread, settlement and payout currency, and who pays, before funds move.",
  },
  {
    label: "Verification",
    description: "A safety gate, not a paid badge.",
  },
  {
    label: "Subscriptions",
    description:
      "Renewal, proration, cancellation and effect on active engagements explained up front.",
  },
  {
    label: "Cancellations",
    description:
      "Refund eligibility defined in approved terms. No universal refund promise.",
  },
];

export default function PricingCostEstimator() {
  const [selectedSpend, setSelectedSpend] = useState<SpendAmount>(5000);
  const data = COST_DATA[selectedSpend];

  return (
    <section className="relative w-full bg-white text-[#0D1C27] px-6 sm:px-10 lg:px-16 xl:px-20 py-16 lg:py-24 overflow-hidden border-b border-gray-100">
      <div className="max-w-7xl w-full mx-auto">
        {/* Tag line */}
        <div className="flex items-center gap-2 mb-3">
          <span className="w-4 h-[2px] bg-[#0B6657]" />
          <span className="text-xs sm:text-[13px] font-bold text-[#0B6657] tracking-wide">
            What buyers actually pay
          </span>
        </div>

        {/* Heading */}
        <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#0D1C27] tracking-tight mb-3">
          Know your costs before you commit.
        </h2>

        {/* Subtitle */}
        <p className="text-[#5A6A78] text-sm sm:text-base max-w-3xl leading-relaxed mb-10">
          Select an illustrative amount of eligible professional fees in a month.
          Taxes, processing and pass-through charges are shown separately where
          they apply.
        </p>

        {/* Two Columns Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Interactive Calculator Table (7 cols) */}
          <div className="lg:col-span-7 bg-white rounded-[24px] border border-gray-200/90 shadow-[0_4px_24px_rgba(0,0,0,0.04)] overflow-hidden flex flex-col justify-between">
            {/* Table Top Controls Bar */}
            <div className="p-4 sm:p-5 border-b border-gray-100 flex items-center justify-between gap-4 flex-wrap bg-[#FCFCFB]">
              {/* Amount Pills */}
              <div className="inline-flex items-center bg-[#F1F3F0] rounded-full p-1 border border-black/[0.04]">
                {([5000, 10000, 25000] as SpendAmount[]).map((amt) => {
                  const label = `$${amt.toLocaleString()}`;
                  const isActive = selectedSpend === amt;
                  return (
                    <button
                      key={amt}
                      type="button"
                      onClick={() => setSelectedSpend(amt)}
                      className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                        isActive
                          ? "bg-[#10212B] text-white shadow-sm"
                          : "text-[#5A6A78] hover:text-[#10212B]"
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>

              {/* Illustrative USD badge */}
              <span className="px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-[#FBEED6] text-[#92400E]">
                Illustrative-USD
              </span>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs sm:text-[13px]">
                <thead>
                  <tr className="border-b border-gray-100 bg-white">
                    <th className="py-3.5 px-5 font-bold text-[#0D1C27] w-[46%]">
                      Cost item
                    </th>
                    <th className="py-3.5 px-4 font-bold text-[#0D1C27] w-[27%]">
                      Essentials
                    </th>
                    <th className="py-3.5 px-4 font-bold text-[#0D1C27] w-[27%]">
                      Business
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-[#3B4D5B]">
                  <tr>
                    <td className="py-3 px-5 text-[#5A6A78]">
                      Professional services amount
                    </td>
                    <td className="py-3 px-4 font-medium text-[#0D1C27]">
                      {data.servicesAmount}
                    </td>
                    <td className="py-3 px-4 font-medium text-[#0D1C27]">
                      {data.servicesAmount}
                    </td>
                  </tr>

                  <tr>
                    <td className="py-3 px-5 text-[#5A6A78]">
                      Buyer platform fee
                    </td>
                    <td className="py-3 px-4 font-medium text-[#0D1C27]">
                      {data.essentialsFee}
                    </td>
                    <td className="py-3 px-4 font-medium text-[#0D1C27]">
                      {data.businessFee}
                    </td>
                  </tr>

                  <tr className="bg-gray-50/40">
                    <td className="py-3.5 px-5 font-bold text-[#0D1C27]">
                      Engagement checkout subtotal
                    </td>
                    <td className="py-3.5 px-4 font-bold text-[#0D1C27]">
                      {data.essentialsSubtotal}
                    </td>
                    <td className="py-3.5 px-4 font-bold text-[#0D1C27]">
                      {data.businessSubtotal}
                    </td>
                  </tr>

                  <tr>
                    <td className="py-3 px-5 text-[#5A6A78]">
                      Organization subscription
                    </td>
                    <td className="py-3 px-4 font-medium text-[#0D1C27]">
                      {data.essentialsSubscription}
                    </td>
                    <td className="py-3 px-4 font-medium text-[#0D1C27]">
                      {data.businessSubscription}
                    </td>
                  </tr>

                  <tr>
                    <td className="py-3 px-5 text-[#5A6A78]">
                      Tax, processing, third-party checks
                    </td>
                    <td className="py-3 px-4 text-[#667683]">
                      {data.taxProcessing}
                    </td>
                    <td className="py-3 px-4 text-[#667683]">
                      {data.taxProcessing}
                    </td>
                  </tr>

                  <tr className="bg-gray-50/60 border-t border-gray-200">
                    <td className="py-3.5 px-5 font-bold text-[#0D1C27]">
                      Platform cost this month
                    </td>
                    <td className="py-3.5 px-4 font-bold text-[#0D1C27] text-sm">
                      {data.essentialsTotal}
                    </td>
                    <td className="py-3.5 px-4 font-bold text-[#0D1C27] text-sm">
                      {data.businessTotal}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Bottom Callout Banner */}
            <div className="bg-[#E3F1EA] px-5 py-3.5 text-xs sm:text-[13px] text-[#13382D] leading-relaxed border-t border-[#CCE5D9]">
              <span className="font-bold mr-1">{data.calloutBold}</span>
              <span>{data.calloutText}</span>
            </div>
          </div>

          {/* Right Column: Explanations / Terms Card (5 cols) */}
          <div className="lg:col-span-5 bg-white rounded-[24px] p-6 sm:p-7 border border-gray-200/90 shadow-[0_4px_24px_rgba(0,0,0,0.04)]">
            <div className="space-y-4">
              {KEY_TERMS.map((term, idx) => (
                <div
                  key={term.label}
                  className={`grid grid-cols-12 gap-3 pb-3.5 ${
                    idx !== KEY_TERMS.length - 1 ? "border-b border-gray-100" : ""
                  }`}
                >
                  <div className="col-span-4 text-xs sm:text-[13px] font-bold text-[#0D1C27]">
                    {term.label}
                  </div>
                  <div className="col-span-8 text-xs sm:text-[13px] text-[#5A6A78] leading-relaxed">
                    {term.description}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
