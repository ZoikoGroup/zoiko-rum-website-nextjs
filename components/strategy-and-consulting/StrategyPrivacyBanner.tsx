"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

const LEAVE_OUT_ITEMS = [
  "Board papers",
  "Confidential financial forecasts",
  "Employee records",
  "Source contracts",
  "Merger or transaction plans",
];

export default function StrategyPrivacyBanner() {
  return (
    <section className="w-full bg-white pb-16 lg:pb-[96px]">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-[80px]">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="bg-[#DCEBE8] rounded-[26px] p-8 sm:p-[52px] grid grid-cols-1 lg:grid-cols-[1.35fr_1fr] gap-8 lg:gap-[72px] items-start"
        >
          {/* Left Column */}
          <div>
            <h2 className="text-[28px] sm:text-[38px] font-bold leading-[1.15] lg:leading-[43px] tracking-[-0.836px] text-[#14202B]">
              Describe the decision, not the documents
            </h2>
            <p className="mt-[16px] text-[18px] font-normal leading-[29px] text-[#2F3E4A]">
              When you post a requirement, a few plain sentences are enough to
              start. Confidential details can wait until you’ve chosen a
              provider and agreed who may see them.
            </p>
          </div>

          {/* Right Column */}
          <div>
            <h3 className="text-[20px] font-bold leading-[27px] tracking-[-0.2px] text-[#14202B]">
              Leave these out
            </h3>

            <ul className="mt-[16px] space-y-[12px]">
              {LEAVE_OUT_ITEMS.map((item) => (
                <li key={item} className="flex items-start gap-[13px]">
                  <span className="pt-[7px] shrink-0">
                    <Image
                      src="/images/strategy-and-consulting/icon-cross-private.svg"
                      alt=""
                      width={12}
                      height={12}
                      className="w-[12px] h-[12px]"
                    />
                  </span>
                  <span className="text-[17px] font-normal leading-[26px] text-[#14202B]">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
