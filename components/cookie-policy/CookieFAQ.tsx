"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Plus, Minus, ArrowRight } from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
}

const faqs: FAQItem[] = [
  {
    question: "What are cookies and similar technologies?",
    answer:
      "Cookies are small text files stored on your browser or device by web servers. Similar technologies include local storage, session storage, software development kits (SDKs), pixels, and web beacons that perform related technical functions.",
  },
  {
    question: "What cookies does ZoikoRum use?",
    answer:
      "ZoikoRum uses only cookies and technologies listed in our approved registry. This includes essential cookies required for session security and service operation, alongside optional analytics or functional cookies where chosen.",
  },
  {
    question: "Can I reject cookies?",
    answer:
      "Yes. You can reject all non-essential and optional cookie categories at any time through our Cookie Settings consent interface or via your browser configuration.",
  },
  {
    question: "Are necessary cookies optional?",
    answer:
      "No. Strictly necessary cookies are required to provide fundamental services such as user authentication, session security, fraud prevention, and route governance. They cannot be toggled off.",
  },
  {
    question: "How long do cookies last?",
    answer:
      "Session cookies expire as soon as you close your browser. Persistent cookies remain on your device for the duration specified in the Technology Inventory above, or until you manually clear your cache.",
  },
  {
    question: "Does ZoikoRum use analytics?",
    answer:
      "Where deployed and consented to, analytics technologies help us understand marketplace demand, page load latency, and service reliability without profiling or selling your personal information.",
  },
  {
    question: "Does ZoikoRum sell or share data?",
    answer:
      "No. ZoikoRum does not sell personal data, nor do we share personal browsing data across unrelated third-party websites for targeted cross-context behavioral advertising.",
  },
  {
    question: "How do I exercise privacy rights?",
    answer:
      "You can exercise your data access, rectification, deletion, and portability rights at any time by visiting our dedicated Privacy Center or contacting our Data Protection Officer.",
  },
  {
    question: "Do my choices sync across devices?",
    answer:
      "Cookie preferences stored in your browser apply only to that specific browser and device profile unless you are signed in to an authenticated account with unified account preferences.",
  },
  {
    question: "How do I reopen cookie settings?",
    answer:
      "You can reopen the Cookie Settings panel at any time by clicking the 'Open Cookie settings' link below or through the persistent link in our website footer.",
  },
];

export default function CookieFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section id="faq" className="relative w-full bg-[#FAF9F5] text-[#0D1C27] px-4 sm:px-8 lg:px-16 xl:px-20 py-8 lg:py-16 border-b border-gray-200/60">
      {/* ============================================================== */}
      {/* DESKTOP VIEW (hidden on mobile, visible on lg and above)      */}
      {/* ============================================================== */}
      <div className="hidden lg:grid max-w-7xl w-full mx-auto grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* Left Column: Heading, cp11.png visual & link (4 cols) */}
        <div className="lg:col-span-4 flex flex-col items-start">
          <span className="text-[#5A6A78] text-xs sm:text-[13px] font-semibold tracking-wider uppercase font-mono mb-2">
            — QUESTIONS
          </span>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#0D1C27] leading-[1.12] mb-6">
            Cookies,{" "}
            <span className="text-[#0B6657]">answered.</span>
          </h2>

          <div className="relative w-full rounded-3xl overflow-hidden shadow-md aspect-[411/300] mb-5">
            <Image
              src="/images/Cookie-Policy/cp11.png"
              alt="Portrait representing privacy assistance"
              fill
              className="object-cover"
            />
          </div>

          <button
            type="button"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B6657] hover:text-[#084e42] transition-colors"
          >
            <span>Open Cookie settings</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Right Column: Accordion (8 cols) */}
        <div className="lg:col-span-8 flex flex-col divide-y divide-gray-200/80 border-t border-b border-gray-200/80">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={idx} className="py-4 sm:py-4.5">
                <button
                  type="button"
                  onClick={() => toggle(idx)}
                  className="w-full flex items-center justify-between text-left gap-4 focus:outline-none group cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <span className="text-xs sm:text-[14px] font-semibold text-[#0D1C27] group-hover:text-[#0B6657] transition-colors">
                    {faq.question}
                  </span>
                  <div className="w-6 h-6 rounded-full border border-gray-300 flex items-center justify-center shrink-0 text-gray-500 group-hover:border-[#0B6657] group-hover:text-[#0B6657] transition-colors">
                    {isOpen ? (
                      <Minus className="w-3.5 h-3.5" />
                    ) : (
                      <Plus className="w-3.5 h-3.5" />
                    )}
                  </div>
                </button>

                {isOpen && (
                  <p className="pt-3 pb-1 text-xs text-[#5A6A78] leading-relaxed max-w-2xl">
                    {faq.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* ============================================================== */}
      {/* MOBILE VIEW (visible on mobile, hidden on lg and above)        */}
      {/* ============================================================== */}
      <div className="block lg:hidden w-full max-w-md mx-auto">
        {/* Section Header */}
        <div className="flex flex-col gap-2 mb-4">
          <span className="text-[#0B6657] text-xs font-semibold tracking-wider uppercase font-mono">
            — QUESTIONS
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0D1C27] leading-snug">
            Cookies,{" "}
            <span className="text-[#0B6657]">answered.</span>
          </h2>
        </div>

        {/* Mobile Image: cp27.png */}
        <div className="relative w-full rounded-2xl overflow-hidden shadow-xs aspect-[350/220] mb-3">
          <Image
            src="/images/Cookie-Policy/cp27.png"
            alt="Portrait representing privacy assistance"
            fill
            className="object-cover"
          />
        </div>

        {/* Open Cookie Settings Link */}
        <div className="mb-5">
          <button
            type="button"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B6657] hover:text-[#084e42]"
          >
            <span>Open Cookie settings</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Accordion List */}
        <div className="flex flex-col divide-y divide-gray-200/80 border-t border-b border-gray-200/80">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={idx} className="py-3.5">
                <button
                  type="button"
                  onClick={() => toggle(idx)}
                  className="w-full flex items-center justify-between text-left gap-3 focus:outline-none"
                  aria-expanded={isOpen}
                >
                  <span className="text-xs font-semibold text-[#0D1C27]">
                    {faq.question}
                  </span>
                  <div className="w-5 h-5 rounded-full border border-gray-300 flex items-center justify-center shrink-0 text-gray-500">
                    {isOpen ? (
                      <Minus className="w-3 h-3" />
                    ) : (
                      <Plus className="w-3 h-3" />
                    )}
                  </div>
                </button>

                {isOpen && (
                  <p className="pt-2.5 pb-1 text-[11px] text-[#5A6A78] leading-relaxed">
                    {faq.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
