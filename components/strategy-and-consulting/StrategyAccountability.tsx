"use client";

import React from "react";
import { motion } from "framer-motion";

const ACCOUNTABILITY_COLUMNS = [
  {
    term: "You",
    description:
      "Set the objectives, assess fit, approve the scope and make the business decisions.",
  },
  {
    term: "Independent provider",
    description:
      "Supplies the advice or work, under the engagement terms you agree together.",
  },
  {
    term: "ZoikoRum",
    description:
      "Provides the marketplace and professional-engagement infrastructure. It doesn’t assign consultants or recommend a provider.",
  },
];

export default function StrategyAccountability() {
  return (
    <section className="w-full bg-[#102029] py-16 lg:py-[96px]">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-[80px]">
        <motion.h2
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="max-w-[760px] text-3xl sm:text-[44px] font-bold leading-[1.12] lg:leading-[49px] tracking-[-0.968px] text-[#EDF4F2]"
        >
          Advice comes from the provider. Decisions stay with you.
        </motion.h2>

        <dl className="mt-[48px] pb-[40px] grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-[40px]">
          {ACCOUNTABILITY_COLUMNS.map((item, idx) => (
            <motion.div
              key={item.term}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.06, ease: "easeOut" }}
              className="border-t-[0.8px] border-white/25 pt-[22px]"
            >
              <dt className="text-[23px] font-bold leading-[30px] text-[#EDF4F2]">
                {item.term}
              </dt>
              <dd className="mt-[8px] text-[17px] font-normal leading-[27px] text-[#C6D4D1]">
                {item.description}
              </dd>
            </motion.div>
          ))}
        </dl>
      </div>
    </section>
  );
}
