import React from "react";
import { ArrowRight, Plus } from "lucide-react";

interface FaqItem {
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    question: "What does “Available now” mean on ZoikoRum?",
    answer:
      "It indicates that the professional or firm is open to relevant opportunities immediately, with exact start dates and project timing confirmed during engagement.",
  },
  {
    question: "Can a professional choose which services they offer?",
    answer:
      "Yes. Professionals configure and publish specific services individually based on their capability and operational capacity.",
  },
  {
    question:
      "Does remote availability mean a professional can work in every country?",
    answer:
      "No. Work mode specifies operational style, but service geography and legal jurisdiction requirements remain strictly enforced.",
  },
  {
    question: "What pricing can a professional show?",
    answer:
      "Pricing options depend on approved catalog display modes such as rates, starting prices, or contact for quote options.",
  },
  {
    question: "Can a professional pause availability?",
    answer:
      "Yes. Services or entire availability profiles can be paused at any time without destroying underlying history or workspace data.",
  },
  {
    question: "Why might a service not appear in marketplace discovery?",
    answer:
      "A service may be hidden due to stale availability declarations, taxonomy configuration issues, or unverified jurisdiction eligibility.",
  },
  {
    question: "Is availability verified by ZoikoRum?",
    answer:
      "No. Availability is an authoritative declaration made directly by the professional or firm, whereas eligibility credentials are verified independently.",
  },
  {
    question:
      "Can a firm’s availability come from its team members automatically?",
    answer:
      "No. Firm availability requires explicit, authoritative declarations and does not automatically aggregate from individual team member statuses.",
  },
] as const;

export default function AvailabilityFaq() {
  return (
    <section
      id="faq"
      className="w-full bg-white py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Column: Title & Link */}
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
              Availability & services,{" "}
              <span className="text-[#0E5A44]">answered.</span>
            </h2>
          </div>

          {/* Verification Link */}
          <a
            href="#verification"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#111827] hover:text-[#0E5A44] transition-colors group"
          >
            <span>Verification</span>
            <ArrowRight className="w-4 h-4 text-[#0E5A44] group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

        {/* Right Column: FAQ Items List */}
        <div className="lg:col-span-7 flex flex-col divide-y divide-black/10 border-t border-b border-black/10">
          {FAQ_ITEMS.map((item, index) => (
            <div key={index} className="py-5 sm:py-6">
              <div className="w-full flex items-start justify-between text-left gap-4 group cursor-pointer">
                <div className="flex flex-col">
                  <span className="text-base sm:text-lg font-bold text-[#111827] leading-snug mb-1">
                    {item.question}
                  </span>
                  <p className="text-xs sm:text-sm text-[#4B5563] leading-relaxed font-normal mt-1">
                    {item.answer}
                  </p>
                </div>
                <div className="w-7 h-7 rounded-full border border-black/15 flex items-center justify-center shrink-0 text-[#6B7280] mt-0.5 group-hover:border-[#0E5A44] group-hover:text-[#0E5A44] transition-colors">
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
