"use client";

import React, { useState } from "react";
import { ChevronUp, ChevronDown } from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
}

const FAQ_ITEMS: FAQItem[] = [
  {
    question: "Is ZoikoRum free to join?",
    answer:
      "Yes. In the proposed model, creating a buyer or professional account doesn't require a monthly subscription. Buyers pay an applicable platform fee when a qualifying engagement is funded. Any exceptional third-party services are disclosed before purchase.",
  },
  {
    question: "How much does ZoikoRum charge buyers?",
    answer:
      "On Essentials, buyers pay a transparent 5% platform fee on eligible funded professional fees with no monthly subscription. On the Business plan, the platform fee reduces to 3% plus a $199/month organization subscription for shared workspaces and advanced governance controls.",
  },
  {
    question: "Do professionals pay a commission?",
    answer:
      "No seller-side commission is charged to professionals in the proposed launch market. Professionals keep 100% of their contracted project compensation, with all terms agreed and transparently confirmed before work begins.",
  },
  {
    question: "What does the platform fee cover?",
    answer:
      "The platform fee supports verified credential reviews, digital contracting, escrow-protected milestone payments, dispute intake and resolution infrastructure, and immutable, audit-ready engagement records.",
  },
  {
    question: "Are payment processing fees, tax and currency conversion included?",
    answer:
      "Payment processing and pass-through charges are shown separately where they apply. Currency exchange rates, spreads, and applicable taxes are clearly disclosed before funds move with zero hidden fees.",
  },
  {
    question: "Does ZoikoRum hold money in escrow?",
    answer:
      "Funds are held securely through licensed and regulated payment partners and banking institutions, release-gated until milestone deliverables are formally reviewed and accepted by the client.",
  },
  {
    question: "Can we use ZoikoRum for one project without subscribing?",
    answer:
      "Yes. The Essentials plan allows individuals and organizations to execute single or occasional engagements with $0 monthly subscription—paying only the clear 5% platform fee upon milestone funding.",
  },
  {
    question: "What happens if we cancel Business?",
    answer:
      "If you cancel your Business subscription, you retain team access through the end of your billing cycle. Your account then transitions smoothly to Essentials, preserving historical records, receipts, and completed contracts.",
  },
  {
    question: "Are all professionals verified?",
    answer:
      "Yes. Professionals complete multi-jurisdiction identity vetting, professional credential checks, and qualification reviews. Verification is a safety gate earned through rigorous review, never purchased.",
  },
  {
    question: "Can an enterprise get tailored pricing and governance?",
    answer:
      "Yes. Our Enterprise tier offers custom negotiated fee structures, volume minimums, dedicated SLA response times, custom contract templates, SSO/SCIM provisioning, and procurement integration.",
  },
  {
    question: "Which countries and currencies are supported?",
    answer:
      "ZoikoRum supports cross-border professional engagements across major jurisdictions worldwide including the US, UK, EU, Canada, and Australia, with multi-currency settlement options.",
  },
  {
    question: "Can we get purchase-order and consolidated billing support?",
    answer:
      "Yes. Consolidated subscription invoicing and purchase-order workflows are available on the Business tier and custom Enterprise agreements, aligned with corporate procurement policies.",
  },
];

export default function PricingFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="relative w-full bg-white text-[#0D1C27] px-6 sm:px-10 lg:px-16 xl:px-20 py-16 lg:py-24 overflow-hidden">
      <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Column: Heading (5 cols) */}
        <div className="lg:col-span-5 lg:sticky lg:top-24">
          {/* Tag line */}
          <div className="flex items-center gap-2 mb-3">
            <span className="w-4 h-[2px] bg-[#0B6657]" />
            <span className="text-xs sm:text-[13px] font-bold text-[#0B6657] tracking-wide">
              Pricing questions
            </span>
          </div>

          {/* Heading */}
          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-bold text-[#0D1C27] tracking-tight leading-[1.1]">
            Frequently asked<br />questions
          </h2>
        </div>

        {/* Right Column: FAQ Accordion (7 cols) */}
        <div className="lg:col-span-7 divide-y divide-gray-200">
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={item.question} className="py-4 sm:py-5">
                <button
                  type="button"
                  onClick={() => toggleFAQ(index)}
                  className="flex items-center justify-between w-full text-left font-bold text-sm sm:text-base text-[#0D1C27] focus:outline-none group cursor-pointer"
                >
                  <span className="group-hover:text-[#0B6657] transition-colors pr-4">
                    {item.question}
                  </span>
                  <span className="text-gray-500 shrink-0">
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4" />
                    ) : (
                      <ChevronDown className="w-4 h-4" />
                    )}
                  </span>
                </button>

                {isOpen && (
                  <div className="mt-3 text-xs sm:text-[13px] text-[#5A6A78] leading-relaxed pr-6">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
