"use client";

import React from "react";
import { motion } from "framer-motion";

const FAILURE_ITEMS = [
  {
    term: "Sign-in is unavailable",
    description:
      "There should be an approved way back in, never a shortcut around security.",
  },
  {
    term: "A connection expires",
    description:
      "It should be marked as needing attention until an authorized person reconnects it.",
  },
  {
    term: "Two systems disagree",
    description:
      "Unclear updates should be held for review, not silently overwritten.",
  },
  {
    term: "Access is revoked",
    description: "Revoked credentials should stop working straight away.",
  },
];

export default function SsoFailureModes() {
  return (
    <section className="w-full bg-[#F5F5F2] py-[88px]">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-[80px]">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
        >
          <h2 className="text-3xl sm:text-[44px] font-bold leading-[1.12] lg:leading-[49px] tracking-[-0.968px] text-[#14202B]">
            Ask what happens when something fails
          </h2>
          <p className="mt-[14px] max-w-[680px] text-lg sm:text-[21px] font-normal leading-[1.52] lg:leading-[32px] text-[#4B5763]">
            Use these as the standard to test any setup against.
          </p>
        </motion.div>

        <dl className="mt-[40px] grid grid-cols-1 md:grid-cols-2 gap-[20px]">
          {FAILURE_ITEMS.map((item, idx) => (
            <motion.div
              key={item.term}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.05, ease: "easeOut" }}
              className="bg-white border-[0.8px] border-[#D9DDD8] rounded-[20px] px-[30px] py-[28px]"
            >
              <dt className="text-[21px] font-bold leading-[28px] text-[#14202B]">
                {item.term}
              </dt>
              <dd className="mt-[6px] text-[17px] font-normal leading-[27px] text-[#4B5763]">
                {item.description}
              </dd>
            </motion.div>
          ))}
        </dl>
      </div>
    </section>
  );
}
