"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";

const DISTINCTION_ITEMS = [
  {
    term: "AI expertise you hire",
    description:
      "Independent professionals or firms advise on, build or evaluate AI under terms you agree with them.",
  },
  {
    term: "AI on the platform",
    description:
      "If ZoikoRum uses AI assistance, AI Transparency is the place that explains it and its limits.",
  },
  {
    term: "Who decides",
    description:
      "You do. Nothing on this page selects a provider, awards work or gives approval.",
  },
];

export default function TechAiPlatformDistinction() {
  return (
    <section className="w-full bg-[#102029] py-16 lg:py-[96px]">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-[80px]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-[96px] items-start">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="flex flex-col items-start"
          >
            <h2 className="text-3xl sm:text-[44px] font-bold leading-[1.12] lg:leading-[49px] tracking-[-0.968px] text-[#EDF4F2]">
              AI expertise and platform AI are different things
            </h2>

            <p className="mt-[14px] max-w-[680px] text-lg sm:text-[21px] font-normal leading-[1.52] lg:leading-[32px] text-[#B9C7C4]">
              This category is about people and firms you can hire. It doesn’t
              describe what ZoikoRum’s own software does.
            </p>

            <div className="mt-[30px]">
              <Link
                href="/governance/ai-transparency"
                className="inline-flex items-center justify-center min-h-[48px] px-[23px] rounded-[28px] bg-[#5FD6AE] border-[0.8px] border-transparent text-[#06261F] text-[16.3px] font-semibold leading-[22px] transition-colors duration-200 hover:bg-[#4ec89f]"
              >
                AI Transparency
              </Link>
            </div>
          </motion.div>

          {/* Right Column */}
          <motion.dl
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: 0.08, ease: "easeOut" }}
            className="w-full"
          >
            {DISTINCTION_ITEMS.map((item, idx) => {
              const isLast = idx === DISTINCTION_ITEMS.length - 1;
              return (
                <div
                  key={item.term}
                  className={`border-t-[0.8px] border-white/[0.22] py-[24px] ${
                    isLast ? "border-b-[0.8px]" : ""
                  }`}
                >
                  <dt className="text-[21px] font-bold leading-[28px] text-[#EDF4F2]">
                    {item.term}
                  </dt>
                  <dd className="mt-[5px] text-[17px] font-normal leading-[27px] text-[#C6D4D1]">
                    {item.description}
                  </dd>
                </div>
              );
            })}
          </motion.dl>
        </div>
      </div>
    </section>
  );
}
