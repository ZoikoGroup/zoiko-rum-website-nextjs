"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Plus, Minus } from "lucide-react";

interface PressFaqItem {
  question: string;
  answer: string;
}

const PRESS_FAQ_ITEMS: PressFaqItem[] = [
  {
    question: "What is ZoikoRum?",
    answer:
      "ZoikoRum is a global marketplace for governed professional services, operated by Zoiko Tech Inc., a Zoiko Group company.",
  },
  {
    question: "Who operates ZoikoRum?",
    answer:
      "Zoikorum™ is operated by Zoiko Tech Inc., distinct from underlying independent professional service providers.",
  },
  {
    question: "Where can I find official announcements?",
    answer:
      "Official announcements and statements are published exclusively in our Latest Official Updates section from the controlled publication registry.",
  },
  {
    question: "Can I download the ZoikoRum logo?",
    answer:
      "Approved logo assets for light and dark backgrounds are available in our Media Resources section, subject to brand guidance and rights approval.",
  },
  {
    question: "How do I request an interview or comment?",
    answer:
      "Interview and comment requests can be submitted via our Media Enquiries intake form; scheduling is subject to availability and never promised.",
  },
  {
    question: "Who can speak for ZoikoRum?",
    answer:
      "Only explicitly approved spokespeople or authorized company statements represent ZoikoRum on a given topic.",
  },
  {
    question: "Can I reuse photos or screenshots?",
    answer:
      "Approved photography and editorial imagery are available in Media Resources and must be used with correct rights and credit lines per asset records.",
  },
  {
    question: "Where can I report a security issue?",
    answer:
      "Potential security vulnerabilities should be submitted through our Responsible Disclosure intake channel in Media Enquiries.",
  },
  {
    question: "How do corrections work?",
    answer:
      "Material corrections or supersession are shown directly on the affected official publication — never silently rewritten.",
  },
];

export default function PressFaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleAccordion = (index: number) => {
    setOpenIndex((prevIndex) => (prevIndex === index ? null : index));
  };

  return (
    <section
      id="faq"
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
              Press &amp; Media, <br />
              <span className="text-[#0E5A44]">answered.</span>
            </h2>
          </div>

          <div>
            <Link
              href="#media-enquiries"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#111827] hover:text-[#0E5A44] transition-colors group font-mono"
            >
              <span>Submit a media enquiry</span>
              <ArrowRight className="w-4 h-4 text-[#0E5A44] group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>

        {/* Right Column: Accordion Questions List */}
        <div className="lg:col-span-7 flex flex-col divide-y divide-black/10 border-t border-b border-black/10">
          {PRESS_FAQ_ITEMS.map((item, index) => {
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
