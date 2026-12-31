"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";

const CONFIRM_CATEGORIES = [
  {
    title: "Identity",
    items: [
      "Your identity provider",
      "The sign-in protocol and version",
      "How sessions end",
    ],
  },
  {
    title: "Users",
    items: [
      "How accounts are added and removed",
      "Who controls each attribute",
      "Who can administer access",
    ],
  },
  {
    title: "Data",
    items: [
      "Which system owns each field",
      "How fields, languages and currencies match",
      "What data is needed, and what isn’t",
    ],
  },
  {
    title: "Reliability",
    items: [
      "What happens if sign-in is down",
      "How failed updates are retried",
      "How conflicting updates are resolved",
    ],
  },
  {
    title: "Security",
    items: [
      "What each connection may access",
      "How secrets are stored and revoked",
      "What is logged, and who can see it",
    ],
  },
  {
    title: "Agreement",
    items: [
      "Which features your agreement includes",
      "Regions and data requirements",
      "Support and escalation contacts",
    ],
  },
];

export default function SsoConfirmChecklist() {
  return (
    <section
      id="confirm-before-connect"
      className="w-full bg-white py-[88px] scroll-mt-24"
    >
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-[80px]">
        {/* Top Split Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="grid grid-cols-1 lg:grid-cols-[1fr_560px] gap-8 lg:gap-[72px] items-start"
        >
          <h2 className="text-3xl sm:text-[44px] font-bold leading-[1.12] lg:leading-[49px] tracking-[-0.968px] text-[#14202B]">
            What to confirm before you connect
          </h2>

          <div className="flex flex-col items-start">
            <p className="text-lg sm:text-[21px] font-normal leading-[1.52] lg:leading-[32px] text-[#4B5763]">
              We don’t list providers or connectors here, because support has to
              be verified for your product and agreement.
            </p>

            <div className="mt-[22px]">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center min-h-[48px] px-[23px] rounded-[28px] bg-[#0B6E69] border-[0.8px] border-transparent text-white text-[16.3px] font-semibold leading-[22px] transition-colors duration-200 hover:bg-[#095a56]"
              >
                Contact Us to Confirm Compatibility
              </Link>
            </div>
          </div>
        </motion.div>

        {/* 6-Card Grid */}
        <div className="mt-[52px] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-[48px] gap-y-[36px]">
          {CONFIRM_CATEGORIES.map((category, idx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.04, ease: "easeOut" }}
              className="border-t-[0.8px] border-[#C6CCC7] pt-[18px]"
            >
              <h3 className="text-[21px] font-bold leading-[28px] tracking-[-0.21px] text-[#14202B]">
                {category.title}
              </h3>

              <ul className="mt-[8px]">
                {category.items.map((item) => (
                  <li
                    key={item}
                    className="relative pl-[20px] py-[5px] text-[17px] font-normal leading-[26px] text-[#2F3E4A]"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute left-0 top-[14px] w-[8px] h-[8px] rounded-[4px] bg-[#0B6E69]"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
