"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Plus, Minus } from "lucide-react";

interface ContactFaqItem {
  question: string;
  answer: string;
}

const CONTACT_FAQ_ITEMS: ContactFaqItem[] = [
  {
    question: "How do I contact Zoikorum?",
    answer:
      "Select a contact topic above or choose a specialist route. General enquiries reach our primary intake, while dedicated support routes route directly to specialized teams.",
  },
  {
    question: "How do I contact sales?",
    answer:
      "Sales and enterprise partnership enquiries can be submitted through the general contact form by selecting 'Partnership enquiry' or visiting our dedicated Sales route.",
  },
  {
    question: "I need help with my account.",
    answer:
      "For active account issues, billing, or technical help, please visit the Help Center or use the Payment Support / Dispute Resolution specialist channels.",
  },
  {
    question: "How do I make a privacy request?",
    answer:
      "Privacy, data deletion, and subject access requests are handled through our dedicated Privacy Center and Privacy Officer intake form.",
  },
  {
    question: "How do I report a security vulnerability?",
    answer:
      "Security vulnerabilities should be reported directly to our Responsible Disclosure team via the security intake form — never through general contact.",
  },
  {
    question: "I am a journalist.",
    answer:
      "Journalists and media representatives should use our Press & Media portal and Journalist Quick Access form for official statements, assets, and interview requests.",
  },
  {
    question: "How do I apply for a job?",
    answer:
      "Current corporate roles and application routes are listed exclusively in our Careers Registry.",
  },
  {
    question: "Can I visit an office for support?",
    answer:
      "No. Corporate location addresses are informational only. No walk-in support or in-person office hours are offered at any headquarters.",
  },
];

export default function ContactFaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleAccordion = (index: number) => {
    setOpenIndex((prevIndex) => (prevIndex === index ? null : index));
  };

  return (
    <section
      id="contact-faq"
      className="w-full bg-[#F7F5F0] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Column: Heading & Link */}
        <div className="lg:col-span-5 flex flex-col justify-between h-full gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
              <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
                QUESTIONS
              </span>
            </div>

            <h2 className="text-4xl sm:text-[52px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.08] mb-6">
              Contact, <br />
              <span className="text-[#0E5A44]">answered.</span>
            </h2>
          </div>

          <div>
            <Link
              href="#contact-reasons"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#111827] hover:text-[#0E5A44] transition-colors group font-mono"
            >
              <span>Choose a contact reason</span>
              <ArrowRight className="w-4 h-4 text-[#0E5A44] group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>

        {/* Right Column: Accordion Questions List */}
        <div className="lg:col-span-7 flex flex-col divide-y divide-black/10 border-t border-b border-black/10">
          {CONTACT_FAQ_ITEMS.map((item, index) => {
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
