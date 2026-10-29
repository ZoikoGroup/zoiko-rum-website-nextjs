"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Plus, Minus } from "lucide-react";

type CategoryTab = "basics" | "how-it-works" | "objections";

interface FaqItem {
  question: string;
  answer: string;
  category: CategoryTab;
}

const FAQ_ITEMS: FaqItem[] = [
  // The basics
  {
    category: "basics",
    question: "Why should I use Zoikorum?",
    answer:
      "Zoikorum connects professional discovery with explicit trust signals, structured scope, governed approvals, supported payment-protection workflows, and durable engagement records[cite: 7].",
  },
  {
    category: "basics",
    question: "How is Zoikorum different from a directory?",
    answer:
      "Directories focus primarily on listing and discovery[cite: 15]. Zoikorum keeps the entire engagement connected—bringing discovery, identity verification, contract scope, approvals, and payment states into one governed lifecycle[cite: 7, 8, 15].",
  },
  {
    category: "basics",
    question: "Does Zoikorum guarantee professional quality?",
    answer:
      "No[cite: 10]. Verification and reputation signals provide useful evidence, but buyers remain responsible for assessing suitability and professionals remain responsible for their services[cite: 10].",
  },
  {
    category: "basics",
    question: "Are all professionals verified?",
    answer:
      "Verification status, license checks, and identity signals are displayed with explicit contextual meaning per service and jurisdiction, rather than an unexplained universal badge[cite: 10].",
  },
  {
    category: "basics",
    question: "Does Zoikorum employ the professionals?",
    answer:
      "No[cite: 16]. Zoikorum provides marketplace and engagement infrastructure connecting independent professionals and clients[cite: 16].",
  },
  {
    category: "basics",
    question: "Does Zoikorum provide legal or accounting advice?",
    answer:
      "No[cite: 16]. Zoikorum supplies engagement and workflow technology[cite: 16]. Regulated services and legal counsel remain solely between the practicing professional and client[cite: 10, 16].",
  },

  // How it works
  {
    category: "how-it-works",
    question: "How does payment state connect to work state?",
    answer:
      "Where supported, funding releases are tied directly to authorized milestone acceptances and agreed SOW criteria rather than disconnected third-party checkouts[cite: 11, 12].",
  },
  {
    category: "how-it-works",
    question: "How do governance approvals work for teams?",
    answer:
      "Organization administrators receive program context summaries and case tracking while reporter identity and restricted evidence remain protected by default[cite: 4, 12, 13].",
  },
  {
    category: "how-it-works",
    question: "What happens if scope or milestones need adjustment?",
    answer:
      "All scope modifications and milestone updates move through governed approval steps, creating an immutable audit trail connected to the engagement record[cite: 9, 11, 15].",
  },

  // Objections
  {
    category: "objections",
    question: "Can I use my existing tools alongside Zoikorum?",
    answer:
      "Yes, but bringing scope, approvals, and milestone releases into Zoikorum's connected framework prevents critical context loss across fragmented communication channels[cite: 8, 15].",
  },
  {
    category: "objections",
    question: "What if a disagreement arises during an engagement?",
    answer:
      "Contested facts, scope disagreements, and delivery reviews follow defined Dispute Resolution pathways with clear policy boundaries[cite: 3, 5, 6].",
  },
];

export default function WhyZoikorumFaqSection() {
  const [activeCategory, setActiveCategory] = useState<CategoryTab>("basics");
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const filteredItems = FAQ_ITEMS.filter(
    (item) => item.category === activeCategory,
  );

  const handleTabChange = (category: CategoryTab) => {
    setActiveCategory(category);
    setOpenIndex(null);
  };

  const toggleAccordion = (index: number) => {
    setOpenIndex((prevIndex) => (prevIndex === index ? null : index));
  };

  return (
    <section
      id="faq"
      className="w-full bg-[#F7F5F0] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Column: Heading & About Link */}
        <div className="lg:col-span-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
              <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
                QUESTIONS
              </span>
            </div>

            <h2 className="text-4xl sm:text-[52px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.08] mb-8">
              Why Zoikorum, <br />
              <span className="text-[#0E5A44]">answered.</span>
            </h2>
          </div>

          <Link
            href="/about"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#111827] hover:text-[#0E5A44] transition-colors group font-mono"
          >
            <span>About Zoikorum</span>
            <ArrowRight className="w-4 h-4 text-[#0E5A44] group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Right Column: Category Tabbed Accordion */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          {/* Top Segmented Category Tabs */}
          <div className="p-1 rounded-2xl bg-[#EBE8E0] inline-flex border border-black/5 self-start max-w-full overflow-x-auto no-scrollbar">
            <button
              type="button"
              onClick={() => handleTabChange("basics")}
              className={`rounded-xl px-4 py-2 text-xs sm:text-sm font-medium transition-all cursor-pointer whitespace-nowrap ${
                activeCategory === "basics"
                  ? "bg-white text-[#111827] font-bold shadow-2xs"
                  : "text-[#6B7280] hover:text-[#111827]"
              }`}
            >
              The basics
            </button>

            <button
              type="button"
              onClick={() => handleTabChange("how-it-works")}
              className={`rounded-xl px-4 py-2 text-xs sm:text-sm font-medium transition-all cursor-pointer whitespace-nowrap ${
                activeCategory === "how-it-works"
                  ? "bg-white text-[#111827] font-bold shadow-2xs"
                  : "text-[#6B7280] hover:text-[#111827]"
              }`}
            >
              How it works
            </button>

            <button
              type="button"
              onClick={() => handleTabChange("objections")}
              className={`rounded-xl px-4 py-2 text-xs sm:text-sm font-medium transition-all cursor-pointer whitespace-nowrap ${
                activeCategory === "objections"
                  ? "bg-white text-[#111827] font-bold shadow-2xs"
                  : "text-[#6B7280] hover:text-[#111827]"
              }`}
            >
              Objections
            </button>
          </div>

          {/* Collapsible FAQ Accordion List */}
          <div className="flex flex-col divide-y divide-black/10 border-t border-b border-black/10">
            {filteredItems.map((item, index) => {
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
      </div>
    </section>
  );
}
