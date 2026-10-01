"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Plus, Minus } from "lucide-react";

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
      "Zoikorum is designed for individuals, growing businesses, and enterprises looking for verified expertise, as well as independent professionals and consulting firms seeking governed, reliable client engagements.",
  },
  {
    id: 3,
    category: "company",
    question: "What kinds of professionals can be found on Zoikorum?",
    answer:
      "Zoikorum hosts licensed and certified professionals across corporate law, accounting & tax advisory, software engineering & cloud architecture, executive strategy consulting, marketing, and regulated professional services.",
  },
  {
    id: 4,
    category: "trust",
    question: "What does “vetted” mean?",
    answer:
      "Vetting is a multi-dimensional verification process covering legal identity, active professional credentials, regulatory eligibility in specific jurisdictions, and verified platform performance history—never a single vanity badge.",
  },
  {
    id: 5,
    category: "company",
    question: "Does Zoikorum employ the professionals?",
    answer:
      "No. Professionals and firms on Zoikorum are independent service providers. Zoikorum provides the technology platform, verification, contracting rails, payment protection, and governance infrastructure.",
  },
  {
    id: 6,
    category: "trust",
    question: "Does Zoikorum guarantee a professional’s work?",
    answer:
      "Zoikorum provides structured milestone acceptance, evidence retention, and dispute resolution mechanisms, but does not guarantee the substantive outcomes of independent professional advisory work.",
  },
  {
    id: 7,
    category: "trust",
    question: "Does Zoikorum provide legal, accounting or other professional advice?",
    answer:
      "No. Zoiko Tech Inc. is a technology provider, not a law firm, accounting practice, or licensed financial advisor. Professional advice is provided solely by the respective professionals engaged on the marketplace.",
  },
  {
    id: 8,
    category: "contracts",
    question: "How are contracts handled?",
    answer:
      "Engagements use standardized, jurisdiction-aware digital agreements with Statements of Work (SOWs), version-tracked scope changes, and authority-based approval workflows executed directly on the platform.",
  },
  {
    id: 9,
    category: "contracts",
    question: "How does payment protection work?",
    answer:
      "Buyers fund milestones in advance into a protected escrow-grade framework. Funds are only released to the professional when the buyer approves the completed milestone or upon formal resolution.",
  },
  {
    id: 10,
    category: "contracts",
    question: "What happens if there is a dispute?",
    answer:
      "Parties can submit milestone evidence and change logs into an objective dispute workflow. Mediators or arbitrators review the immutable audit record to reach an equitable resolution.",
  },
  {
    id: 11,
    category: "trust",
    question: "How does Zoikorum use AI?",
    answer:
      "AI is utilized to assist with search discovery, capability matching, proposal summarization, and draft scope generation. Consequential commercial, financial, and governance decisions are always reserved for humans.",
  },
  {
    id: 12,
    category: "company",
    question: "Is Zoikorum global?",
    answer:
      "Yes, Zoikorum serves cross-border engagements worldwide with multi-currency processing and jurisdiction-specific regulatory boundaries clearly displayed for each professional and transaction.",
  },
  {
    id: 13,
    category: "contracts",
    question: "How does Zoikorum make money?",
    answer:
      "Zoikorum operates on a transparent commercial model comprising marketplace transaction fees, professional subscription memberships, enterprise governance access, and specialized verification services.",
  },
  {
    id: 14,
    category: "enterprise",
    question: "Why should an enterprise use Zoikorum?",
    answer:
      "Enterprises gain access to elite verified expertise combined with internal procurement policies, multi-tier approval hierarchies, spend visibility, and legally defensible audit logs.",
  },
  {
    id: 15,
    category: "enterprise",
    question: "Why should a professional join Zoikorum?",
    answer:
      "Top professionals gain access to qualified buyers, protected milestone compensation, structured scopes that prevent scope creep, and a portable, verifiable record of professional delivery.",
  },
  {
    id: 16,
    category: "company",
    question: "Where is Zoikorum based?",
    answer:
      "Zoikorum is operated by Zoiko Tech Inc., headquartered in Sacramento, California, USA, with European headquarters in London, United Kingdom.",
  },
];

export default function FaqSection() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [openItems, setOpenItems] = useState<number[]>([1]); // First item open by default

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
    <section className="relative w-full bg-[#F5F5F4] py-20 lg:py-24 text-gray-900">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Heading & Category Filters */}
          <div className="lg:col-span-4 flex flex-col items-start sticky top-28">
            <div className="flex items-center gap-2 mb-4">
              <span className="w-5 h-0.5 bg-teal-700 rounded-full" />
              <span className="text-emerald-800 text-sm font-semibold tracking-wide uppercase">
                Frequently asked questions
              </span>
            </div>

            <h2 className="text-gray-900 text-3xl sm:text-4xl font-bold leading-[1.15] tracking-tight mb-8">
              Questions about Zoikorum, answered directly.
            </h2>

            {/* Filter buttons */}
            <div className="flex flex-col gap-2 w-full mb-8">
              <button
                onClick={() => setActiveCategory("all")}
                className={`text-left px-5 py-3 rounded-2xl text-sm font-semibold transition-all ${
                  activeCategory === "all"
                    ? "bg-gray-900 text-white shadow-sm"
                    : "bg-white text-gray-700 hover:bg-zinc-100 border border-zinc-200"
                }`}
              >
                All (16 questions)
              </button>
              <button
                onClick={() => setActiveCategory("company")}
                className={`text-left px-5 py-3 rounded-2xl text-sm font-semibold transition-all ${
                  activeCategory === "company"
                    ? "bg-gray-900 text-white shadow-sm"
                    : "bg-white text-gray-700 hover:bg-zinc-100 border border-zinc-200"
                }`}
              >
                Company
              </button>
              <button
                onClick={() => setActiveCategory("trust")}
                className={`text-left px-5 py-3 rounded-2xl text-sm font-semibold transition-all ${
                  activeCategory === "trust"
                    ? "bg-gray-900 text-white shadow-sm"
                    : "bg-white text-gray-700 hover:bg-zinc-100 border border-zinc-200"
                }`}
              >
                Trust & responsibility
              </button>
              <button
                onClick={() => setActiveCategory("contracts")}
                className={`text-left px-5 py-3 rounded-2xl text-sm font-semibold transition-all ${
                  activeCategory === "contracts"
                    ? "bg-gray-900 text-white shadow-sm"
                    : "bg-white text-gray-700 hover:bg-zinc-100 border border-zinc-200"
                }`}
              >
                Contracts & payments
              </button>
              <button
                onClick={() => setActiveCategory("enterprise")}
                className={`text-left px-5 py-3 rounded-2xl text-sm font-semibold transition-all ${
                  activeCategory === "enterprise"
                    ? "bg-gray-900 text-white shadow-sm"
                    : "bg-white text-gray-700 hover:bg-zinc-100 border border-zinc-200"
                }`}
              >
                Enterprises & professionals
              </button>
            </div>

            <button
              onClick={handleExpandAll}
              className="text-teal-800 hover:text-teal-900 font-bold text-sm underline underline-offset-4 transition-colors"
            >
              {allExpanded ? "Collapse all" : "Expand all"}
            </button>
          </div>

          {/* Right Column: Accordion Items */}
          <div className="lg:col-span-8 divide-y divide-zinc-200 bg-white rounded-3xl p-6 sm:p-8 border border-zinc-200 shadow-sm">
            {filteredFaqs.map((faq) => {
              const isOpen = openItems.includes(faq.id);

              return (
                <div key={faq.id} className="py-5 first:pt-0 last:pb-0">
                  <button
                    onClick={() => toggleItem(faq.id)}
                    className="w-full flex items-center justify-between text-left gap-4 py-2 group"
                  >
                    <span className="text-gray-900 text-lg font-bold group-hover:text-teal-800 transition-colors">
                      {faq.question}
                    </span>
                    <div className="w-9 h-9 rounded-full bg-stone-100 flex items-center justify-center text-gray-700 flex-shrink-0 group-hover:bg-teal-50 group-hover:text-teal-800 transition-colors">
                      {isOpen ? (
                        <Minus className="w-4 h-4 stroke-[2.5]" />
                      ) : (
                        <Plus className="w-4 h-4 stroke-[2.5]" />
                      )}
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <p className="text-gray-600 text-base leading-relaxed pt-3 pb-2 pr-6">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
