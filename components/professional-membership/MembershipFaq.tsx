import React from "react";
import { ArrowRight, Plus } from "lucide-react";

interface FaqItem {
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    question: "What is ZoikoRum Professional Membership?",
    answer:
      "Professional Membership provides structured access options, defined commercial entitlements, and toolsets for individual professionals and firms operating on ZoikoRum.",
  },
  {
    question: "Is membership required?",
    answer:
      "No. Base participation on ZoikoRum does not require a paid membership option. Paid options offer defined commercial entitlements and advanced workspace features.",
  },
  {
    question: "What does membership include?",
    answer:
      "Entitlements vary strictly by option defined in the Membership Catalog, such as specific feature limits, support options, and commercial terms.",
  },
  {
    question: "How much does it cost?",
    answer:
      "Pricing and billing frequency are published in the Membership Catalog per market and service tier with no hidden fees or unlisted recurring charges.",
  },
  {
    question: "Can I change or cancel?",
    answer:
      "Yes. Upgrades, downgrades, and cancellations are fully supported through transparent preview steps before any change is committed.",
  },
  {
    question: "Does membership affect verification, tiers or ranking?",
    answer:
      "No. Paid membership never assigns, accelerates, or implies verification status, professional tier standing, or marketplace ranking.",
  },
] as const;

export default function MembershipFaq() {
  return (
    <section
      id="membership-faq"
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
              Professional membership,{" "}
              <span className="text-[#0E5A44]">answered.</span>
            </h2>
          </div>

          {/* Navigation Link */}
          <a
            href="#"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#111827] hover:text-[#0E5A44] transition-colors group"
          >
            <span>Membership support</span>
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
