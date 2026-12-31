"use client";

import React from "react";
import { motion } from "framer-motion";

const LIFECYCLE_ITEMS = [
  {
    term: "Joiners",
    description:
      "How is a new person matched to the right organization and role?",
  },
  {
    term: "Movers",
    description:
      "When a team or role changes, which system’s information wins?",
  },
  {
    term: "Leavers",
    description: "How soon must access end, and who checks that it did?",
  },
  {
    term: "Leftovers",
    description:
      "How do you find accounts that no longer belong to anyone?",
  },
];

export default function SsoLifecycle() {
  return (
    <section
      id="lifecycle"
      className="w-full bg-[#F5F5F2] py-[88px] scroll-mt-24"
    >
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-[80px]">
        <div className="grid grid-cols-1 lg:grid-cols-[430px_1fr] gap-12 lg:gap-[80px] items-start">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
          >
            <h2 className="text-3xl sm:text-[44px] font-bold leading-[1.12] lg:leading-[49px] tracking-[-0.968px] text-[#14202B]">
              Plan for people joining, moving and leaving
            </h2>
            <p className="mt-[14px] text-lg sm:text-[21px] font-normal leading-[1.52] lg:leading-[32px] text-[#4B5763]">
              Your organization owns these answers. Settle them before you
              compare features.
            </p>
          </motion.div>

          {/* Right Card */}
          <motion.dl
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: 0.08, ease: "easeOut" }}
            className="bg-white border-[0.8px] border-[#D9DDD8] rounded-[14px] px-7 sm:px-[40px] py-[14px] shadow-[0_16px_20px_rgba(20,32,43,0.08)]"
          >
            {LIFECYCLE_ITEMS.map((item, idx) => (
              <div
                key={item.term}
                className={`py-[22px] grid grid-cols-1 sm:grid-cols-[140px_1fr] gap-2 sm:gap-[24px] items-baseline ${
                  idx > 0 ? "border-t-[0.8px] border-[#D9DDD8]" : ""
                }`}
              >
                <dt className="text-[19px] font-bold leading-[28px] text-[#14202B]">
                  {item.term}
                </dt>
                <dd className="text-[17px] font-normal leading-[27px] text-[#4B5763]">
                  {item.description}
                </dd>
              </div>
            ))}
          </motion.dl>
        </div>
      </div>
    </section>
  );
}
