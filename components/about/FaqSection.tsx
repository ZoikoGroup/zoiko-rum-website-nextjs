"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, X } from "lucide-react";

interface FAQItem {
  id: number;
  category: "company" | "trust" | "contracts" | "enterprise";
  question: string;
  answer: string;
}

const faqs: FAQItem[] = [
  {
    id: 1,
    category: "company",
    question: "What is Zoikorum?",
    answer:
      "Zoikorum is a global marketplace for governed professional services. It connects buyers with vetted professionals and provides infrastructure for discovery, verification, proposals, contracts, engagement controls, payment workflows and records.",
  },
  {
    id: 2,
    category: "company",
    question: "Who can use Zoikorum?",
    answer:
      "Zoikorum is built for individuals, growing companies and enterprise organizations seeking verified professional expertise, as well as qualified independent professionals and specialized advisory firms.",
  },
  {
    id: 3,
    category: "enterprise",
    question: "What kinds of professionals can be found on Zoikorum?",
    answer:
      "Zoikorum focuses on high-value, governed domains including corporate law, accounting, tax advisory, software engineering & cloud architecture, executive strategy consulting, marketing, and regulated professional services.",
  },
  {
    id: 4,
    category: "trust",
    question: "What does “vetted” mean?",
    answer:
      "Vetting on Zoikorum means identity verification, license validation where required, check of active regulatory status and confirmation of professional standing—surfaced by dimension rather than reduced to an opaque composite score.",
  },
  {
    id: 5,
    category: "company",
    question: "Does Zoikorum employ the professionals?",
    answer:
      "No. Professionals and firms on Zoikorum are independent third-party practitioners or corporate practices. Zoikorum provides the marketplace, verification, contracting, and governance infrastructure.",
  },
  {
    id: 6,
    category: "trust",
    question: "Does Zoikorum guarantee a professional’s work?",
    answer:
      "Zoikorum does not provide substantive professional warranties. Instead, it enforces clear scopes, milestone acceptance criteria, and escrow-backed payment protection so buyers only pay for accepted deliverables.",
  },
  {
    id: 7,
    category: "trust",
    question: "Does Zoikorum provide legal, accounting or other professional advice?",
    answer:
      "No. Zoiko Tech Inc. is a technology platform and marketplace operator, not a law firm, accounting firm or regulated advisory practice. All advice is rendered directly by the engaged professionals.",
  },
  {
    id: 8,
    category: "contracts",
    question: "How are contracts handled?",
    answer:
      "Contracts are operational digital records generated directly from agreed Statements of Work, with version tracking, authorized approvals, and integrated digital signatures.",
  },
  {
    id: 9,
    category: "contracts",
    question: "How does payment protection work?",
    answer:
      "Milestones are funded in advance into protected escrow-style accounts. Funds remain held securely until the buyer formally reviews and accepts the submitted milestone deliverables.",
  },
  {
    id: 10,
    category: "contracts",
    question: "What happens if there is a dispute?",
    answer:
      "Zoikorum provides structured dispute resolution protocols supported by the complete, immutable engagement record (scope history, approvals, submissions, and communications).",
  },
  {
    id: 11,
    category: "trust",
    question: "How does Zoikorum use AI?",
    answer:
      "AI is used for discovery assistance, requirement matching, and drafting summarization. Crucially, consequential decisions—approvals, funds releases, and dispute resolutions—remain exclusively with accountable humans.",
  },
  {
    id: 12,
    category: "company",
    question: "Is Zoikorum global?",
    answer:
      "Yes. Zoikorum supports cross-border engagements worldwide while surfacing jurisdiction-specific regulatory, tax, and contracting constraints for each party.",
  },
  {
    id: 13,
    category: "company",
    question: "How does Zoikorum make money?",
    answer:
      "Zoikorum earns revenue through transparent marketplace platform fees, professional subscription memberships, enterprise governance licenses, and verification services, disclosed up front.",
  },
  {
    id: 14,
    category: "enterprise",
    question: "Why should an enterprise use Zoikorum?",
    answer:
      "Enterprises benefit from enterprise-grade procurement controls, approval hierarchies, consolidated audit trails, and multi-jurisdiction compliance without sacrificing the agility of specialized outside talent.",
  },
  {
    id: 15,
    category: "enterprise",
    question: "Why should a professional join Zoikorum?",
    answer:
      "Professionals gain access to qualified buyers, protected payment terms, structured Statements of Work that prevent scope creep, and a portable, evidence-based trust record.",
  },
  {
    id: 16,
    category: "company",
    question: "Where is Zoikorum based?",
    answer:
      "Zoikorum is operated by Zoiko Tech Inc., headquartered in Sacramento, California, USA, with European headquarters in London, United Kingdom.",
  },
];

type CategoryKey = "all" | "company" | "trust" | "contracts" | "enterprise";

export default function FaqSection() {
  const [activeCategory, setActiveCategory] = useState<CategoryKey>("all");
  const [openItems, setOpenItems] = useState<number[]>([1]); // First question open by default

  const filteredFaqs = faqs.filter((item) => {
    if (activeCategory === "all") return true;
    return item.category === activeCategory;
  });

  const toggleItem = (id: number) => {
    setOpenItems((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleExpandAll = () => {
    if (openItems.length === filteredFaqs.length) {
      setOpenItems([]);
    } else {
      setOpenItems(filteredFaqs.map((f) => f.id));
    }
  };

  const allExpanded = openItems.length === filteredFaqs.length;

  return (
    <section className="relative w-full bg-white py-20 lg:py-28 text-gray-900 border-t border-b border-zinc-300">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-0">
        
        <div className="flex flex-col lg:flex-row items-start justify-between gap-12 lg:gap-14">
          
          {/* Left Column: Heading & Category Filters (w-96 / 384px) */}
          <div className="w-full lg:w-[384px] lg:max-w-[384px] flex flex-col items-start lg:sticky lg:top-28 flex-shrink-0">
            {/* Tag line with teal bar */}
            <div className="flex items-center gap-2 mb-4">
              <span className="w-5 h-0.5 bg-teal-700 rounded-full" />
              <span className="text-emerald-800 text-base font-semibold font-['Schibsted_Grotesk'] leading-6">
                Frequently asked questions
              </span>
            </div>

            {/* Headline */}
            <h2 className="text-gray-900 text-4xl sm:text-5xl font-bold font-['Schibsted_Grotesk'] leading-[53px] tracking-tight mb-8">
              Questions<br />about Zoikorum,<br />answered<br />directly.
            </h2>

            {/* Category Filter Pills */}
            <div className="w-full flex flex-wrap gap-2.5">
              <button
                onClick={() => setActiveCategory("all")}
                className={`h-11 px-5 rounded-[999px] text-base font-medium font-['Schibsted_Grotesk'] leading-6 transition-all ${
                  activeCategory === "all"
                    ? "bg-gray-900 text-white outline outline-1 outline-offset-[-1px] outline-gray-900"
                    : "bg-white text-gray-700 hover:bg-zinc-50 outline outline-1 outline-offset-[-1px] outline-zinc-300"
                }`}
              >
                All
              </button>

              <button
                onClick={() => setActiveCategory("company")}
                className={`h-11 px-5 rounded-[999px] text-base font-medium font-['Schibsted_Grotesk'] leading-6 transition-all ${
                  activeCategory === "company"
                    ? "bg-gray-900 text-white outline outline-1 outline-offset-[-1px] outline-gray-900"
                    : "bg-white text-gray-700 hover:bg-zinc-50 outline outline-1 outline-offset-[-1px] outline-zinc-300"
                }`}
              >
                Company
              </button>

              <button
                onClick={() => setActiveCategory("trust")}
                className={`h-11 px-5 rounded-[999px] text-base font-medium font-['Schibsted_Grotesk'] leading-6 transition-all ${
                  activeCategory === "trust"
                    ? "bg-gray-900 text-white outline outline-1 outline-offset-[-1px] outline-gray-900"
                    : "bg-white text-gray-700 hover:bg-zinc-50 outline outline-1 outline-offset-[-1px] outline-zinc-300"
                }`}
              >
                Trust &amp; responsibility
              </button>

              <button
                onClick={() => setActiveCategory("contracts")}
                className={`h-11 px-5 rounded-[999px] text-base font-medium font-['Schibsted_Grotesk'] leading-6 transition-all ${
                  activeCategory === "contracts"
                    ? "bg-gray-900 text-white outline outline-1 outline-offset-[-1px] outline-gray-900"
                    : "bg-white text-gray-700 hover:bg-zinc-50 outline outline-1 outline-offset-[-1px] outline-zinc-300"
                }`}
              >
                Contracts &amp; payments
              </button>

              <button
                onClick={() => setActiveCategory("enterprise")}
                className={`h-11 px-5 rounded-[999px] text-base font-medium font-['Schibsted_Grotesk'] leading-6 transition-all ${
                  activeCategory === "enterprise"
                    ? "bg-gray-900 text-white outline outline-1 outline-offset-[-1px] outline-gray-900"
                    : "bg-white text-gray-700 hover:bg-zinc-50 outline outline-1 outline-offset-[-1px] outline-zinc-300"
                }`}
              >
                Enterprises &amp; professionals
              </button>
            </div>
          </div>

          {/* Right Column: Header bar + FAQ Items (w-[810.67px]) */}
          <div className="w-full lg:w-[811px] lg:max-w-[811px] flex flex-col flex-shrink-0">
            
            {/* Top Bar: Question Count & Expand All Button */}
            <div className="w-full flex items-center justify-between pb-4">
              <span className="text-gray-600 text-base font-normal font-['Schibsted_Grotesk'] leading-6">
                {filteredFaqs.length} questions
              </span>

              <button
                onClick={handleExpandAll}
                className="h-11 px-6 rounded-[999px] outline outline-1 outline-offset-[-1px] outline-stone-300 bg-white hover:bg-zinc-50 text-gray-900 text-base font-semibold font-['Schibsted_Grotesk'] leading-6 transition-colors"
              >
                {allExpanded ? "Collapse all" : "Expand all"}
              </button>
            </div>

            {/* Top Border Divider */}
            <div className="w-full border-t border-zinc-300" />

            {/* Accordion Questions List */}
            <div className="w-full">
              {filteredFaqs.map((faq) => {
                const isOpen = openItems.includes(faq.id);

                return (
                  <div
                    key={faq.id}
                    className="border-b border-zinc-300 transition-colors"
                  >
                    <button
                      onClick={() => toggleItem(faq.id)}
                      className="w-full flex items-center justify-between text-left gap-4 py-5 group cursor-pointer"
                    >
                      <span className="text-gray-900 text-lg font-semibold font-['Schibsted_Grotesk'] leading-7 group-hover:text-teal-800 transition-colors">
                        {faq.question}
                      </span>

                      {/* Icon Button: Dark circle with cross if OPEN, rounded outline with plus if CLOSED */}
                      {isOpen ? (
                        <div className="size-9 rounded-full bg-gray-900 text-white flex items-center justify-center flex-shrink-0 group-hover:bg-black transition-colors">
                          <X className="w-4 h-4 stroke-[2.2]" />
                        </div>
                      ) : (
                        <div className="size-9 rounded-2xl outline outline-1 outline-offset-[-1px] outline-stone-300 bg-white flex items-center justify-center text-gray-900 flex-shrink-0 group-hover:outline-gray-900 transition-colors">
                          <Plus className="w-4 h-4 stroke-[1.8]" />
                        </div>
                      )}
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.2 }}
                          className="overflow-hidden"
                        >
                          <div className="w-full max-w-[730px] pb-6 text-gray-700 text-base font-normal font-['Schibsted_Grotesk'] leading-7">
                            {faq.answer}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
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
