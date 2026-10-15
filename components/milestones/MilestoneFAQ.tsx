"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Plus, ArrowRight } from "lucide-react";

export default function MilestoneFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: "What is a milestone on ZoikoRum?",
      answer:
        "A milestone on ZoikoRum represents a clear, governed stage of delivery connected directly to your SOW baseline, defining expectations, governance rules, and required evidence.",
    },
    {
      question: "Does milestone acceptance automatically release payment?",
      answer:
        "No. Milestone acceptance and payment release are distinct lifecycle stages. While acceptance can trigger payment workflows where configured, commercial release remains separate.",
    },
    {
      question: "What evidence can be attached to a milestone?",
      answer:
        "Evidence can include documents, links, repository tags, design assets, or custom verification metadata defined by your engagement configuration.",
    },
    {
      question: "Who can accept a milestone?",
      answer:
        "Acceptance authority is explicitly defined by the engagement governing role — typically the designated Buyer or Finance Lead.",
    },
    {
      question: "What happens if the scope changes after work is submitted?",
      answer:
        "If the SOW baseline changes, the current submission is marked as stale to prevent accidental acceptance against an obsolete target until revalidated.",
    },
    {
      question: "Can a professional change evidence after submission?",
      answer:
        "Submissions are immutable once sent for review. Any updated evidence creates a new submission version with full audit history.",
    },
    {
      question: "Are milestones the same as project-management tasks?",
      answer:
        "No. Milestones represent high-level delivery governance and commercial criteria, whereas tasks manage daily operational execution.",
    },
    {
      question: "What happens if a milestone is disputed?",
      answer:
        "Disputes route directly into an explicit hold and dispute resolution workflow, maintaining full traceability without altering historical records.",
    },
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="bg-white text-[#1A1A1A] py-24 px-6 md:px-12 flex flex-col items-center justify-start font-sans antialiased overflow-hidden">
      <div className="max-w-7xl w-full flex flex-col">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Heading, Image, and Contact Sales */}
          <div className="lg:col-span-5 flex flex-col">
            {/* Top Tag */}
            <div className="flex items-center gap-3 mb-6">
              <span className="w-6 h-[1px] bg-[#0A6660]"></span>
              <span className="text-[#0A6660] text-xs font-semibold tracking-[0.2em] uppercase">
                QUESTIONS
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl sm:text-5xl font-semibold text-left tracking-tight leading-[1.1] mb-8">
              Milestones,{" "}
              <span className="text-[#0A6660] font-semibold block sm:inline">
                answered.
              </span>
            </h1>

            {/* Side Image */}
            <div className="relative rounded-3xl overflow-hidden aspect-[4/3] w-full bg-neutral-200 border border-[#E6E2D8] shadow-sm mb-6">
              <Image
                src="/images/milestone/14.png"
                alt="Milestones answered"
                fill
                className="object-cover"
              />
            </div>

            {/* Contact Sales Link */}
            <a
              href="#"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#1A1A1A] hover:text-[#0A6660] transition-colors self-start"
            >
              Contact Sales
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          {/* Right Column: FAQ Accordion List */}
          <div className="lg:col-span-7 flex flex-col border-t border-[#E6E2D8]">
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index;
              return (
                <div
                  key={index}
                  className="border-b border-[#E6E2D8] transition-colors"
                >
                  <button
                    onClick={() => toggleFAQ(index)}
                    className="w-full py-6 flex items-center justify-between text-left gap-4 group"
                  >
                    <span className="text-xs sm:text-sm font-semibold text-[#1A1A1A] group-hover:text-[#0A6660] transition-colors leading-snug">
                      {faq.question}
                    </span>
                    <div
                      className={`w-7 h-7 rounded-full border border-[#E6E2D8] flex items-center justify-center flex-shrink-0 transition-transform duration-200 ${
                        isOpen
                          ? "rotate-45 bg-[#EAF2F0] border-[#0A6660]"
                          : "bg-white"
                      }`}
                    >
                      <Plus
                        className={`w-3.5 h-3.5 ${
                          isOpen ? "text-[#0A6660]" : "text-[#555555]"
                        }`}
                      />
                    </div>
                  </button>

                  {isOpen && (
                    <div className="pb-6 text-xs sm:text-sm text-[#555555] leading-relaxed pr-8">
                      {faq.answer}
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
