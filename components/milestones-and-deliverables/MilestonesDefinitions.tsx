"use client";

import React from "react";
import { motion } from "framer-motion";

const DEFINITIONS = [
  {
    title: "Milestone",
    description:
      "A defined stage or checkpoint within an engagement, with agreed scope and review conditions.",
  },
  {
    title: "Deliverable",
    description:
      "An output expected within the engagement, such as a report, design or agreed service result.",
  },
];

export default function MilestonesDefinitions() {
  return (
    <section className="w-full bg-white py-[88px]">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-[80px]">
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="text-3xl sm:text-[44px] font-bold leading-[1.12] lg:leading-[49px] tracking-[-0.968px] text-[#14202B]"
        >
          What are milestones and deliverables?
        </motion.h2>

        <div className="mt-[36px] grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-[48px]">
          {DEFINITIONS.map((item, idx) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.08, ease: "easeOut" }}
              className="border-t-[2.4px] border-[#0B6E69] pt-[20px]"
            >
              <h3 className="text-[28px] font-bold leading-[36px] tracking-[-0.28px] text-[#14202B]">
                {item.title}
              </h3>
              <p className="mt-[8px] text-[19px] font-normal leading-[30px] text-[#2F3E4A]">
                {item.description}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
