"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

const MORE_ENTERPRISE_PAGES = [
  { label: "Enterprise Procurement", href: "/procurement-teams" },
  { label: "Policy Controls", href: "/policy-engine" },
  { label: "Approvals & Authority", href: "/approvals-and-authority" },
  { label: "Reporting & Exports", href: "/audit-and-reporting" },
];

const FAQ_ITEMS = [
  {
    id: "what-is-sso",
    question: "What is single sign-on?",
    answer:
      "Single sign-on lets users authenticate through an organization’s identity system when supported and configured.",
  },
  {
    id: "supported-idps",
    question: "Which identity providers are supported?",
    answer:
      "Compatibility depends on the current product scope. Contact the enterprise team to confirm your provider.",
  },
  {
    id: "sso-approvals",
    question: "Does SSO control procurement approvals?",
    answer:
      "No. Authentication and procurement decision authority are separate responsibilities.",
  },
  {
    id: "connect-systems",
    question: "Can ZoikoRum connect to our business systems?",
    answer:
      "Integration availability and data exchange requirements must be assessed for your environment.",
  },
  {
    id: "security-evaluation",
    question: "How is integration security evaluated?",
    answer:
      "Review authentication, permissions, data scope, monitoring and contractual requirements with the enterprise team.",
  },
];

export default function SsoFAQ() {
  const [openId, setOpenId] = useState<string | null>("what-is-sso");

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
              More for enterprise
            </h3>

            <ul className="mt-[8px] flex flex-col">
              {MORE_ENTERPRISE_PAGES.map((page) => (
                <li key={page.label}>
                  <Link
                    href={page.href}
                    className="group inline-flex items-center gap-[9px] min-h-[38px] text-[16.5px] font-semibold leading-[24.75px] text-[#085651] hover:underline"
                  >
                    <span>{page.label}</span>
                    <Image
                      src="/images/enterprise-sso-and-integrations/icon-arrow-related.svg"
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
                      src="/images/enterprise-sso-and-integrations/icon-chevron.svg"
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
