"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

const RELATED_PAGES = [
  { label: "Platform Overview", href: "/platform-overview" },
  { label: "SSO & Integrations", href: "/enterprise-sso-and-integrations" },
  { label: "Technology & AI", href: "/technology-and-ai" },
];

const FAQ_ITEMS = [
  {
    id: "what-is-changelog",
    question: "What is the ZoikoRum Changelog?",
    answer:
      "The changelog lists published developer updates, describes affected integration surfaces and identifies whether an action may be required.",
  },
  {
    id: "live-status-page",
    question: "Is the changelog a live status page?",
    answer:
      "No. It describes published changes. Use Developer Status for service availability and operational information, where available.",
  },
  {
    id: "find-api-webhook-changes",
    question: "How can I find API or webhook changes?",
    answer:
      "Use the available search and surface filters, then open the relevant update and linked documentation.",
  },
  {
    id: "requires-action",
    question: "How do I know if a change requires action?",
    answer:
      "Review the impact and compatibility information in the release note, including any verified migration guidance and applicable dates.",
  },
  {
    id: "everyone-access",
    question: "Does a published update mean everyone has access?",
    answer:
      "Not necessarily. Review the availability and scope described in that note; rollout or eligibility may differ.",
  },
  {
    id: "implementation-details",
    question: "Where can I find implementation details?",
    answer:
      "Follow the verified API Documentation, Webhooks or Integrations references associated with an update.",
  },
  {
    id: "corrections-handled",
    question: "How are corrections handled?",
    answer:
      "Substantive corrections should identify updated information and preserve the original reference where safe.",
  },
  {
    id: "receive-updates",
    question: "Can I receive developer updates?",
    answer:
      "If an update subscription or feed is supported, use the published option. Otherwise, return to this changelog for published notes.",
  },
];

export default function ChangelogFAQ() {
  const [openId, setOpenId] = useState<string | null>("what-is-changelog");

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
              Frequently Asked Questions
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
                      src="/images/changelog-and-release-notes/icon-arrow-related.svg"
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
                      src="/images/changelog-and-release-notes/icon-chevron.svg"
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
