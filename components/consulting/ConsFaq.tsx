import React from "react";
import Link from "next/link";
import { ArrowRight, Plus } from "lucide-react";

interface ConsFaqItem {
  question: string;
  answer: string;
}

const CONS_FAQ_ITEMS: ConsFaqItem[] = [
  {
    question: "Does ZoikoRum provide consulting advice?",
    answer:
      "No. ZoikoRum provides marketplace and professional-engagement infrastructure; consulting services are delivered independently by verified consultants and firms.",
  },
  {
    question: "What consulting services can I find?",
    answer:
      "You can find independent consultants and firms across source-approved areas such as corporate strategy, operations, transformation, market research, and PMO.",
  },
  {
    question: "How do I know a consultant is qualified?",
    answer:
      "Through source-backed verification of identity and exact credentials, never through inferred competence or unverified ratings.",
  },
  {
    question: "Can ZoikoRum recommend the best consultant?",
    answer:
      'No. Matching uses explainable, objective factors and live taxonomy inventory; the platform never designates an unsupported "best" consultant.',
  },
  {
    question: "Does ZoikoRum guarantee savings or transformation results?",
    answer:
      "No. ZoikoRum provides infrastructure and transparency tools, but does not guarantee cost-savings, ROI, or successful transformation outcomes.",
  },
  {
    question:
      "Can I share confidential strategy documents when posting a requirement?",
    answer:
      "No. Confidential strategy documents, board materials, or unreleased financials should not be posted publicly; share them only within an authorized engagement workflow.",
  },
  {
    question: "How are consulting engagements structured?",
    answer:
      "Engagements follow a governed workflow from proposals, statements of work, and approvals to milestones, change control, and secure records.",
  },
  {
    question: "Can enterprises govern external consulting work?",
    answer:
      "Yes. Enterprise access allows organizations to implement procurement policies, review routes, and source-linked audit trails at scale.",
  },
  {
    question:
      "What if my project also needs legal, finance or technology expertise?",
    answer:
      "Consulting does not authorize other disciplines; projects requiring legal, finance, or tech work should route through dedicated specialist solutions.",
  },
  {
    question: "What if a consulting engagement is disputed?",
    answer:
      "Disputes are managed through governing engagement terms, milestone records, and platform support protocols as defined in your agreement.",
  },
] as const;

export default function ConsFaq() {
  return (
    <section
      id="faq"
      className="w-full bg-[#FFFFFF] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Column: Title & Link */}
        <div className="lg:col-span-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
              <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
                QUESTIONS
              </span>
            </div>

            <h2 className="text-4xl sm:text-[54px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.08] mb-8">
              Consulting, <br />
              <span className="text-[#0E5A44]">answered.</span>
            </h2>
          </div>

          <Link
            href="/find-professionals"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#111827] hover:text-[#0E5A44] transition-colors group font-mono"
          >
            <span>Find consultants</span>
            <ArrowRight className="w-4 h-4 text-[#0E5A44] group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Right Column: FAQ Accordion List */}
        <div className="lg:col-span-7 flex flex-col divide-y divide-black/10 border-t border-b border-black/10">
          {CONS_FAQ_ITEMS.map((item, index) => (
            <div key={index} className="py-5 sm:py-6">
              <div className="w-full flex items-start justify-between text-left gap-4 group cursor-pointer">
                <div className="flex flex-col">
                  <h3 className="text-base sm:text-lg font-bold text-[#111827] leading-snug mb-1">
                    {item.question}
                  </h3>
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
