"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Plus, Minus } from "lucide-react";

interface FaqItem {
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    question: "Who operates Zoikorum?",
    answer:
      "Zoikorum™ is operated by Zoiko Tech Inc., a Zoiko Group company[cite: 5, 11]. All public platform operations and technology infrastructure are governed under Zoiko Tech Inc.[cite: 8]",
  },
  {
    question: "Is Zoikorum a separate company?",
    answer:
      "Zoikorum is the public marketplace brand and platform identity operated directly by Zoiko Tech Inc., rather than an independent legal corporation[cite: 5, 8, 9].",
  },
  {
    question: "What is Zoiko Group's relationship to Zoikorum?",
    answer:
      "Zoiko Group provides the parent group context for the approved 'a Zoiko Group company' affiliation[cite: 5, 9]. This represents group affiliation without implying direct transaction counterparty status[cite: 8, 9].",
  },
  {
    question: "Are professionals employed by Zoikorum?",
    answer:
      "No. Professionals and firms on the marketplace operate as independent third parties or members of professional-services organizations[cite: 8, 10]. They are not employees or direct agents of Zoiko Tech Inc.[cite: 8, 10]",
  },
  {
    question: "Where is Zoikorum headquartered?",
    answer:
      "Approved corporate presence facts include US Headquarters in Sacramento, CA, and European Headquarters in London, UK[cite: 11].",
  },
  {
    question: "Where can I find legal entity details?",
    answer:
      "Exact legal operator specifications, entity notices, and compliance frameworks are maintained within official Legal & Regulatory Notices[cite: 5, 8].",
  },
  {
    question: "Where can media get company information?",
    answer:
      "Media and public inquiries should reference source-controlled corporate disclosures and official brand press channels.",
  },
  {
    question: "Where can I find jobs?",
    answer:
      "Corporate careers with the platform operator are managed separately from marketplace professional participation.",
  },
];

export default function CorporateStructureFaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleAccordion = (index: number) => {
    setOpenIndex((prevIndex) => (prevIndex === index ? null : index));
  };

  return (
    <section
      id="corporate-structure-faq"
      className="w-full bg-[#FFFFFF] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Column: Heading, Image Card & Link */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
              <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
                QUESTIONS
              </span>
            </div>

            <h2 className="text-4xl sm:text-[52px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.08] mb-6">
              Corporate <br />
              structure, <br />
              <span className="text-[#0E5A44]">answered.</span>
            </h2>
          </div>

          {/* Office Image Box using /images/corporate/18.png */}
          <div className="relative w-full aspect-[4/3] rounded-[28px] overflow-hidden border border-black/10 shadow-[0_4px_12px_#0000001A] bg-gray-900">
            <Image
              src="/images/corporate/18.png"
              alt="Professional seated in modern blue interior working on laptop"
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover"
              priority
            />
          </div>

          <div className="pt-2">
            <Link
              href="/about"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#111827] hover:text-[#0E5A44] transition-colors group font-mono"
            >
              <span>About Zoikorum</span>
              <ArrowRight className="w-4 h-4 text-[#0E5A44] group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>

        {/* Right Column: Accordion Questions List */}
        <div className="lg:col-span-7 flex flex-col divide-y divide-black/10 border-t border-b border-black/10">
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openIndex === index;

            return (
              <div key={index} className="py-5 sm:py-6">
                <button
                  type="button"
                  onClick={() => toggleAccordion(index)}
                  className="w-full flex items-center justify-between text-left gap-4 group cursor-pointer focus:outline-hidden"
                  aria-expanded={isOpen}
                >
                  <h3 className="text-base sm:text-lg font-bold text-[#111827] leading-snug group-hover:text-[#0E5A44] transition-colors">
                    {item.question}
                  </h3>

                  <div
                    className={`w-7 h-7 rounded-full border flex items-center justify-center shrink-0 transition-colors ${
                      isOpen
                        ? "border-[#0E5A44] bg-[#0E5A44] text-white"
                        : "border-black/15 text-[#6B7280] group-hover:border-[#0E5A44] group-hover:text-[#0E5A44]"
                    }`}
                  >
                    {isOpen ? (
                      <Minus className="w-3.5 h-3.5" />
                    ) : (
                      <Plus className="w-3.5 h-3.5" />
                    )}
                  </div>
                </button>

                {/* Accordion Content */}
                {isOpen && (
                  <div className="mt-3 pr-8">
                    <p className="text-xs sm:text-sm text-[#4B5563] leading-relaxed font-normal">
                      {item.answer}
                    </p>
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
