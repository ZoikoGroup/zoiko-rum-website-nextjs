import React from "react";
import { ArrowRight, Plus } from "lucide-react";

interface FaqItem {
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    question: "What does verification mean on ZoikoRum?",
    answer:
      "Verification confirms that presented credentials, identity evidence, or professional standing were validated against authoritative sources or direct evidence within a specific scope.",
  },
  {
    question:
      "Does verification guarantee the quality of a professional’s work?",
    answer:
      "No. Verification confirms source authenticity, identity, and compliance prerequisites. It does not evaluate ongoing performance, work quality, or guarantee contractual outcomes.",
  },
  {
    question: "What may be verified?",
    answer:
      "Identity records, professional credentials, organizational affiliations, licensing authority, and jurisdictional eligibility prerequisites.",
  },
  {
    question: "Can verification expire or need updating?",
    answer:
      "Yes. Verification statuses with authoritative expiry dates or policy-based thresholds transition to stale when expired or when underlying entity parameters change.",
  },
  {
    question: "Is my verification evidence public?",
    answer:
      "No. Raw evidence, personal identifier numbers, and reviewer notes remain strictly confidential. Only high-level verified statuses and scopes are projected publicly.",
  },
] as const;

export default function VerificationFaq() {
  return (
    <section
      id="verification-faq"
      className="w-full bg-[#F7F5F0] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Column: Heading & Navigation Link */}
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
              Verification, <span className="text-[#0E5A44]">answered.</span>
            </h2>
          </div>

          {/* Navigation Link */}
          <a
            href="#"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#111827] hover:text-[#0E5A44] transition-colors group"
          >
            <span>How verification works</span>
            <ArrowRight className="w-4 h-4 text-[#0E5A44] group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

        {/* Right Column: Accordion-Style Questions List */}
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
