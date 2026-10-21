import React from "react";
import { ArrowRight, Plus } from "lucide-react";

interface FaqItem {
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    question: "What does Payment Support help with?",
    answer:
      "Payment Support diagnoses funding, release, payout, refund, and billing issues, explaining current state and routing requests to authoritative owners without altering contract terms.",
  },
  {
    question: "Can support release or refund money for me?",
    answer:
      "No. Support cannot manually move money or approve milestone actions. Releasing or refunding funds requires authorization from the designated budget owner or governing board.",
  },
  {
    question: "Why is my payment still processing?",
    answer:
      "Payments remain in a processing state while awaiting financial institution settlement, provider webhooks, or required approval step confirmation.",
  },
  {
    question: "Is release the same as professional payout?",
    answer:
      "No. Release authorizes funds to transition out of escrow, whereas payout is the subsequent settlement transfer to the professional’s payout method.",
  },
  {
    question: "Can support waive or change a fee?",
    answer:
      "Fee structures are established by platform program rules and contract terms. Support cannot arbitrarily alter or waive calculated platform fees.",
  },
  {
    question: "What should I do if a payment looks unfamiliar?",
    answer:
      "Route unfamiliar or suspicious transactions immediately through the Payment Security workflow rather than filing a general billing inquiry.",
  },
  {
    question: "What information should I never send in a support case?",
    answer:
      "Never attach full credit card numbers, bank account secrets, account passwords, PINs, or sensitive multi-factor authorization codes.",
  },
  {
    question: "Does opening a support case change my payment status?",
    answer:
      "No. Opening a support case records and routes the issue for diagnostic review; it does not automatically modify active financial or contract states.",
  },
] as const;

export default function PaymentSupportFaq() {
  return (
    <section
      id="payment-faq"
      className="w-full bg-white py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Column: Heading & Support Link */}
        <div className="lg:col-span-5 flex flex-col justify-between">
          <div>
            {/* Subtitle Kicker */}
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
              <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
                QUESTIONS
              </span>
            </div>

            {/* Main Title */}
            <h2 className="text-4xl sm:text-[54px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.1] mb-8">
              Payment support, <span className="text-[#0E5A44]">answered.</span>
            </h2>
          </div>

          {/* Payment Support Link */}
          <a
            href="#"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#111827] hover:text-[#0E5A44] transition-colors group"
          >
            <span>Get Payment Support</span>
            <ArrowRight className="w-4 h-4 text-[#0E5A44] group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

        {/* Right Column: Accordion List with Static Items and Plus Icons */}
        <div className="lg:col-span-7 flex flex-col divide-y divide-black/10 border-t border-b border-black/10">
          {FAQ_ITEMS.map((item, index) => (
            <div key={index} className="py-4 sm:py-5">
              <div className="w-full flex items-start justify-between text-left gap-4 group">
                <div className="flex flex-col">
                  <span className="text-base sm:text-lg font-bold text-[#111827] leading-snug mb-1">
                    {item.question}
                  </span>
                  <p className="text-xs sm:text-sm text-[#4B5563] leading-relaxed font-normal mt-1">
                    {item.answer}
                  </p>
                </div>
                <div className="w-7 h-7 rounded-full border border-black/15 flex items-center justify-center shrink-0 text-[#6B7280] mt-0.5">
                  <Plus className="w-3.5 h-3.5" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
