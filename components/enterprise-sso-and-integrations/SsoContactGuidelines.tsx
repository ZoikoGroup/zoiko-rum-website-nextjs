"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

const HELPFUL_ITEMS = [
  "The type of identity provider you use",
  "The kinds of business systems involved",
  "Your region",
  "When you hope to evaluate",
];

const NEVER_SEND_ITEMS = [
  "Passwords, tokens or client secrets",
  "Certificates or sign-in metadata files",
  "Exports of your user directory",
  "Confidential architecture diagrams",
];

export default function SsoContactGuidelines() {
  return (
    <section className="w-full bg-[#F5F5F2] pb-16 lg:pb-[96px]">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-[80px]">
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="text-3xl sm:text-[44px] font-bold leading-[1.12] lg:leading-[49px] tracking-[-0.968px] text-[#14202B]"
        >
          What to share when you get in touch
        </motion.h2>

        <div className="mt-[36px] grid grid-cols-1 md:grid-cols-2 gap-[20px]">
          {/* Helpful to include */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="bg-[#DCEBE8] rounded-[24px] px-[34px] pt-[32px] pb-[24px]"
          >
            <h3 className="text-[23px] font-bold leading-[30px] tracking-[-0.23px] text-[#14202B]">
              Helpful to include
            </h3>
            <p className="mt-[4px] text-[16.5px] font-normal leading-[26px] text-[#3B4953]">
              Keep it high level. Leave out anything you’re unsure about.
            </p>

            <ul className="mt-[14px]">
              {HELPFUL_ITEMS.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-[12px] py-[10px]"
                >
                  <span className="pt-[5px] shrink-0">
                    <Image
                      src="/images/enterprise-sso-and-integrations/icon-check-helpful.svg"
                      alt=""
                      width={16}
                      height={16}
                      className="w-[16px] h-[16px]"
                    />
                  </span>
                  <span className="text-[17px] font-normal leading-[26px] text-[#14202B]">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Never send */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.08, ease: "easeOut" }}
            className="bg-[#FBF5E8] rounded-[24px] px-[34px] pt-[32px] pb-[24px]"
          >
            <h3 className="text-[23px] font-bold leading-[30px] tracking-[-0.23px] text-[#14202B]">
              Never send
            </h3>
            <p className="mt-[4px] text-[16.5px] font-normal leading-[26px] text-[#3B4953]">
              This page doesn’t accept files, credentials or private details.
            </p>

            <ul className="mt-[14px]">
              {NEVER_SEND_ITEMS.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-[12px] py-[10px]"
                >
                  <span className="pt-[5px] shrink-0">
                    <Image
                      src="/images/enterprise-sso-and-integrations/icon-cross-never.svg"
                      alt=""
                      width={16}
                      height={16}
                      className="w-[16px] h-[16px]"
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
