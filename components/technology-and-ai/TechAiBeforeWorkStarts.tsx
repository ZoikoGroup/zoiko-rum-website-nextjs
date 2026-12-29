"use client";

import React from "react";
import { motion } from "framer-motion";

const AGREEMENT_ITEMS = [
  {
    term: "Fit",
    description:
      "Relevant experience, examples of work, and what any verification check covers.",
  },
  {
    term: "Deliverables",
    description: "Scope, dependencies, acceptance, ownership and handover.",
  },
  {
    term: "AI work",
    description:
      "How results are evaluated, who reviews them and how data is used.",
  },
  {
    term: "Security work",
    description:
      "Written authorization and the exact systems in scope, before anything starts.",
  },
  {
    term: "Commercial terms",
    description:
      "Price and terms are agreed with the provider. They aren’t set on this page.",
  },
];

export default function TechAiBeforeWorkStarts() {
  return (
    <section className="w-full bg-[#F5F5F2] py-16 lg:py-[96px]">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-[80px]">
        <div className="grid grid-cols-1 lg:grid-cols-[430px_1fr] gap-12 lg:gap-[80px] items-start">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
          >
            <h2 className="text-3xl sm:text-[44px] font-bold leading-[1.12] lg:leading-[49px] tracking-[-0.968px] text-[#14202B]">
              What to agree before work starts
            </h2>
            <p className="mt-[14px] text-lg sm:text-[21px] font-normal leading-[1.52] lg:leading-[32px] text-[#4B5763]">
              Settle these points with your provider. Defined checks do not
              guarantee suitability, accuracy or outcomes.
            </p>
          </motion.div>

          {/* Right Column */}
          <motion.dl
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: 0.08, ease: "easeOut" }}
            className="w-full"
          >
            {AGREEMENT_ITEMS.map((item, idx) => {
              const isLast = idx === AGREEMENT_ITEMS.length - 1;
              return (
                <div
                  key={item.term}
                  className={`border-t-[0.8px] border-[#C6CCC7] py-[20px] grid grid-cols-1 sm:grid-cols-[200px_1fr] gap-2 sm:gap-[24px] ${
                    isLast ? "border-b-[0.8px]" : ""
                  }`}
                >
                  <dt className="text-[18.5px] font-bold leading-[27px] text-[#14202B]">
                    {item.term}
                  </dt>
                  <dd className="text-[17px] font-normal leading-[27px] text-[#4B5763]">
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
