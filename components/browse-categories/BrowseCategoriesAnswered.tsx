"use client";

import React, { useState } from "react";
import { Plus, Minus, ArrowRight } from "lucide-react";

export default function BrowseCategoriesAnswered() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: "What is Browse Categories on ZoikoRum?",
      answer:
        "Browse Categories provides a structured, top-level taxonomy of professional disciplines. It allows procurement teams and buyers to systematically navigate services, understand representative needs, and inspect subcategories in approved order.",
    },
    {
      question: "What is the difference between a category and a service?",
      answer:
        "A category represents a broad professional discipline (e.g., Finance & Accounting), whereas a service is a specific type of deliverable or engagement scope within that discipline (e.g., CFO Advisory or FP&A).",
    },
    {
      question: "Which categories can I browse?",
      answer:
        "You can browse all eight approved disciplines: Strategy & Consulting, Technology & AI, Finance & Accounting, Legal & Compliance, Marketing & Growth, Design & Creative, People & HR, and Engineering & Architecture.",
    },
    {
      question: "Does a category mean professionals are verified?",
      answer:
        "No. Category membership alone does not imply professional verification. Identity, credentials, and eligibility are verified and displayed at the individual professional or firm profile level.",
    },
    {
      question: "Are categories ranked by popularity?",
      answer:
        "No. The category order is strictly editorial and approved. Categories are never ordered by professional popularity, sponsored placement, or arbitrary ranking.",
    },
    {
      question: "Why do some categories mention jurisdiction?",
      answer:
        "Regulated and credential-sensitive disciplines (such as Legal or Engineering) carry inline notices regarding local jurisdictional rules, regulatory constraints, and regional eligibility requirements.",
    },
    {
      question: "What if my need does not fit a category?",
      answer:
        "If your requirement doesn't fit cleanly into a pre-defined category, you can post a custom requirement in plain language, preserving your exact context throughout the sourcing workflow.",
    },
  ];

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section
      id="faq"
      className="bg-white text-[#1A1A1A] py-24 px-6 md:px-12 flex flex-col items-center justify-start font-sans antialiased overflow-hidden"
    >
      <div className="max-w-7xl w-full flex flex-col">
        {/* Main Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start w-full">
          {/* Left Column: Heading & Sticky CTA Link */}
          <div className="lg:col-span-5 flex flex-col justify-between items-start gap-8 lg:sticky lg:top-24">
            <div className="flex flex-col gap-6">
              {/* Top Tag */}
              <div className="flex items-center gap-3">
                <span className="w-6 h-[1px] bg-[#0A6660]"></span>
                <span className="text-[#0A6660] text-xs font-semibold tracking-[0.2em] uppercase">
                  QUESTIONS
                </span>
              </div>

              {/* Main Heading */}
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold text-left tracking-tight leading-[1.08]">
                Browse Categories,{" "}
                <span className="text-[#0A6660] font-semibold block sm:inline">
                  answered.
                </span>
              </h1>
            </div>

            {/* Browse Services CTA */}
            <a
              href="#category-detail"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#1A1A1A] hover:text-[#0A6660] transition-colors pt-2"
            >
              Browse Services
              <ArrowRight className="w-4 h-4 text-[#0A6660]" />
            </a>
          </div>

          {/* Right Column: Accordion FAQ List */}
          <div className="lg:col-span-7 border-t border-[#E6E2D8] flex flex-col w-full">
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index;

              return (
                <div
                  key={index}
                  className="border-b border-[#E6E2D8] transition-colors"
                >
                  <button
                    onClick={() => toggleAccordion(index)}
                    className="w-full py-6 flex items-center justify-between text-left gap-4 cursor-pointer group"
                  >
                    <span className="text-sm sm:text-base font-semibold text-[#1A1A1A] group-hover:text-[#0A6660] transition-colors">
                      {faq.question}
                    </span>
                    <div className="w-7 h-7 rounded-full border border-[#E6E2D8] group-hover:border-[#0A6660] flex items-center justify-center flex-shrink-0 transition-colors bg-[#FBF9F5]/60">
                      {isOpen ? (
                        <Minus className="w-3.5 h-3.5 text-[#0A6660]" />
                      ) : (
                        <Plus className="w-3.5 h-3.5 text-[#777777] group-hover:text-[#0A6660]" />
                      )}
                    </div>
                  </button>

                  {/* Accordion Answer Content */}
                  {isOpen && (
                    <div className="pb-6 pr-8">
                      <p className="text-xs sm:text-sm text-[#555555] leading-relaxed">
                        {faq.answer}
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
