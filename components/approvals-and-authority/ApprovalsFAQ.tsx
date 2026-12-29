"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

const RELATED_PAGES = [
  { label: "Milestones & Deliverables", href: "/milestones-and-deliverables" },
  { label: "Payment Protection", href: "/escrow-protection" },
  { label: "Post a Requirement", href: "/marketplace/post-requirement" },
  { label: "Request Proposals", href: "/marketplace" },
  { label: "Buyer Guides", href: "/resources/guides" },
];

const FAQ_ITEMS = [
  {
    id: "approval-authority",
    question: "What is approval authority in professional services?",
    answer:
      "It defines who may authorize a particular engagement decision, and the scope and conditions of that authorization.",
  },
  {
    id: "assigned-reviewer",
    question: "Is an assigned reviewer automatically authorized?",
    answer:
      "No. Assignment identifies a reviewer; actual authority depends on applicable rules and permissions.",
  },
  {
    id: "delegated",
    question: "Can a decision be delegated?",
    answer:
      "Where allowed, delegation should specify who may decide, for which actions and for how long. Confirm the applicable rules.",
  },
  {
    id: "request-changes",
    question: "What happens when a request changes?",
    answer:
      "A changed agreement, scope or submission should be reviewed against its current version under the applicable process.",
  },
  {
    id: "contract-payment",
    question: "Does approval execute a contract or release payment?",
    answer:
      "Not necessarily. Contract execution, acceptance and payment are separate processes governed by applicable terms and supported workflows.",
  },
  {
    id: "unclear-authority",
    question: "How can I handle unclear authority?",
    answer:
      "Check the agreement and applicable rules, then use the authorized engagement owner or support route.",
  },
];

export default function ApprovalsFAQ() {
  const [openId, setOpenId] = useState<string | null>("approval-authority");

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section className="w-full bg-white py-16 lg:py-[96px]">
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
                      src="/images/approvals-and-authority/icon-arrow-related.svg"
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
                      src="/images/approvals-and-authority/icon-chevron.svg"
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
