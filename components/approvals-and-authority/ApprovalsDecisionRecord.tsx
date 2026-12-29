"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

const RECORD_FIELDS = [
  "The type of decision",
  "The exact version reviewed",
  "Who decided, and in what role",
  "The authority they relied on",
  "The outcome and the reason",
  "The date, time and time zone",
];

export default function ApprovalsDecisionRecord() {
  return (
    <section className="w-full bg-[#F5F5F2] py-[88px]">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-[80px]">
        <div className="grid grid-cols-1 lg:grid-cols-[480px_1fr] gap-12 lg:gap-[80px] items-center">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
          >
            <h2 className="text-3xl sm:text-[44px] font-bold leading-[1.12] lg:leading-[49px] tracking-[-0.968px] text-[#14202B]">
              What a decision record should show
            </h2>
            <p className="mt-[14px] max-w-[680px] text-lg sm:text-[21px] font-normal leading-[1.52] lg:leading-[32px] text-[#4B5763]">
              If a decision needs correcting, add a new entry. Don’t overwrite
              the old one. Keep private engagement details out of public forms.
            </p>
          </motion.div>

          {/* Right Column */}
          <motion.ul
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: 0.08, ease: "easeOut" }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-x-[40px]"
          >
            {RECORD_FIELDS.map((field) => (
              <li
                key={field}
                className="border-t-[0.8px] border-[#C6CCC7] py-[18px] flex items-start gap-[13px]"
              >
                <span className="pt-[5px] shrink-0">
                  <Image
                    src="/images/approvals-and-authority/icon-check-record.svg"
                    alt=""
                    width={18}
                    height={18}
                    className="w-[18px] h-[18px]"
                  />
                </span>
                <span className="text-[18px] font-semibold leading-[27px] text-[#14202B]">
                  {field}
                </span>
              </li>
            ))}
          </motion.ul>
        </div>
      </div>
    </section>
  );
}
