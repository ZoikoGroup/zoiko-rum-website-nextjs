"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

const USEFUL_TO_SHARE = [
  "The business problem",
  "The outcome you want",
  "Constraints, such as timing",
  "The type of system, in general terms",
];

const KEEP_PRIVATE = [
  "Passwords, keys or tokens",
  "Private source code or prompts",
  "Customer or personal records",
  "Confidential architecture or network maps",
];

export default function TechAiPrivacyBrief() {
  return (
    <section className="w-full bg-[#F5F5F2] pb-16 lg:pb-[96px]">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-[80px]">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
        >
          <h2 className="text-3xl sm:text-[44px] font-bold leading-[1.12] lg:leading-[49px] tracking-[-0.968px] text-[#14202B]">
            Share the problem, keep the secrets
          </h2>
          <p className="mt-[14px] max-w-[680px] text-lg sm:text-[21px] font-normal leading-[1.52] lg:leading-[32px] text-[#4B5763]">
            When you post a requirement, include only what someone needs to
            understand the work.
          </p>
        </motion.div>

        <div className="mt-[36px] grid grid-cols-1 md:grid-cols-2 gap-[20px]">
          {/* Useful to share */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="bg-[#DCEBE8] rounded-[22px] px-[34px] py-[32px]"
          >
            <h3 className="text-[22px] font-bold leading-[29px] tracking-[-0.22px] text-[#14202B]">
              Useful to share
            </h3>

            <ul className="mt-[18px] space-y-[13px]">
              {USEFUL_TO_SHARE.map((item) => (
                <li key={item} className="flex items-start gap-[13px]">
                  <span className="pt-[5px] shrink-0">
                    <Image
                      src="/images/technology-and-ai/icon-check-useful.svg"
                      alt=""
                      width={15}
                      height={15}
                      className="w-[15px] h-[15px]"
                    />
                  </span>
                  <span className="text-[17px] font-normal leading-[26px] text-[#14202B]">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Keep private */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.08, ease: "easeOut" }}
            className="bg-white border-[0.8px] border-[#D9DDD8] rounded-[22px] px-[34px] py-[32px]"
          >
            <h3 className="text-[22px] font-bold leading-[29px] tracking-[-0.22px] text-[#14202B]">
              Keep private
            </h3>

            <ul className="mt-[18px] space-y-[13px]">
              {KEEP_PRIVATE.map((item) => (
                <li key={item} className="flex items-start gap-[13px]">
                  <span className="pt-[7px] shrink-0">
                    <Image
                      src="/images/technology-and-ai/icon-cross-private.svg"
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
          </motion.div>
        </div>
      </div>
    </section>
  );
}
