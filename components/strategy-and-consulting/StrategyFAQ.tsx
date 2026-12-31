"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

const RELATED_PAGES = [
  { label: "Professional Verification", href: "/professionals/verification" },
  { label: "Professional Disclaimer", href: "/disclaimer" },
  { label: "Privacy", href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
  { label: "Customer Support", href: "/support/customer" },
  { label: "Platform Overview", href: "/platform" },
];

const FAQ_ITEMS = [
  {
    id: "explore",
    question: "What can I explore?",
    answer:
      "Review the six consulting topics. The expertise actually available is shown in Browse Firms.",
  },
  {
    id: "consultancy",
    question: "Does ZoikoRum provide consultancy?",
    answer:
      "This category helps you explore independent expertise. It does not itself deliver consultancy or regulated advice.",
  },
  {
    id: "assess-fit",
    question: "How do I assess fit?",
    answer:
      "Review relevant experience, scope, available verification and proposed deliverables. Defined checks do not guarantee outcomes.",
  },
  {
    id: "what-to-share",
    question: "What should I share?",
    answer:
      "Only the necessary, non-sensitive context, through Post a Requirement. Do not share confidential board or employee records.",
  },
  {
    id: "guarantee",
    question: "Can a consultant guarantee growth or savings?",
    answer:
      "No result is guaranteed here. Agree how progress will be measured before work starts.",
  },
  {
    id: "tech-advisory",
    question: "Is technology advisory part of this category?",
    answer:
      "No. Technology & AI covers technical choices and systems. Strategy & Consulting covers business direction, operations and organizational change.",
  },
];

export default function StrategyFAQ() {
  const [openId, setOpenId] = useState<string | null>("explore");

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section className="w-full bg-[#F5F5F2] py-16 lg:py-[96px]">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-[80px]">
        <div className="grid grid-cols-1 lg:grid-cols-[430px_1fr] gap-12 lg:gap-[80px] items-start">
          {/* Left Column */}
          <div>
            <h2 className="text-3xl sm:text-[44px] font-bold leading-[1.12] lg:leading-[49px] tracking-[-0.968px] text-[#14202B]">
              Common questions
            </h2>

            <h3 className="mt-[36px] text-[17px] font-bold leading-[25.5px] tracking-[-0.17px] text-[#14202B]">
              Related pages
            </h3>

            <ul className="mt-[8px] flex flex-col">
              {RELATED_PAGES.map((page) => (
                <li key={page.label}>
                  <Link
                    href={page.href}
                    className="group inline-flex items-center gap-[9px] min-h-[38px] text-[16.5px] font-semibold leading-[24.75px] text-[#085651] hover:underline"
                  >
                    <span>{page.label}</span>
                    <Image
                      src="/images/strategy-and-consulting/icon-arrow-related.svg"
                      alt=""
                      width={13}
                      height={13}
                      className="w-[13px] h-[13px] shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Column: Accordion */}
          <div className="w-full">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div
                  key={item.id}
                  className="border-b-[0.8px] border-[#D9DDD8]"
                >
                  <button
                    type="button"
                    onClick={() => toggleItem(item.id)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 min-h-[64px] py-[12px] text-left cursor-pointer group"
                  >
                    <span className="text-[18px] font-semibold leading-[26px] text-[#14202B] group-hover:text-[#085651] transition-colors">
                      {item.question}
                    </span>
                    <Image
                      src="/images/strategy-and-consulting/icon-chevron.svg"
                      alt=""
                      width={12}
                      height={12}
                      className={`w-[12px] h-[12px] shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22, ease: "easeOut" }}
                        className="overflow-hidden"
                      >
                        <p className="pb-[24px] pr-[40px] text-[16.5px] font-normal leading-[26px] text-[#4B5763]">
                          {item.answer}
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
