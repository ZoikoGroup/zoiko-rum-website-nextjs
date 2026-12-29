"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

const ENGAGE_ITEMS = [
  {
    term: "Context",
    description:
      "Affected teams, constraints, time horizon and who owns the decision.",
  },
  {
    term: "Fit",
    description:
      "Relevant experience, how they work, and current verification where available.",
  },
  {
    term: "Outputs",
    description:
      "Deliverables, boundaries, review milestones and the evidence behind them.",
  },
  {
    term: "Conflicts",
    description:
      "Any conflicts of interest, confidentiality and who may access what.",
  },
  {
    term: "Commercial terms",
    description:
      "Fees, terms and obligations, agreed separately with the provider.",
  },
];

export default function StrategyBeforeEngage() {
  return (
    <section className="w-full bg-white py-16 lg:py-[96px]">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-[80px]">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_460px] gap-12 lg:gap-[88px] items-center">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
          >
            <h2 className="text-3xl sm:text-[44px] font-bold leading-[1.12] lg:leading-[49px] tracking-[-0.968px] text-[#14202B]">
              What to settle before you engage
            </h2>
            <p className="mt-[14px] max-w-[680px] text-lg sm:text-[21px] font-normal leading-[1.52] lg:leading-[32px] text-[#4B5763]">
              Defined checks do not confirm advisory quality, project
              suitability or future outcomes, so ask directly.
            </p>

            <dl className="mt-[32px] w-full">
              {ENGAGE_ITEMS.map((item) => (
                <div
                  key={item.term}
                  className="border-t-[0.8px] border-[#D9DDD8] py-[18px] grid grid-cols-1 sm:grid-cols-[190px_1fr] gap-2 sm:gap-[24px]"
                >
                  <dt className="text-[18px] font-bold leading-[27px] text-[#14202B]">
                    {item.term}
                  </dt>
                  <dd className="text-[16.5px] font-normal leading-[26px] text-[#4B5763]">
                    {item.description}
                  </dd>
                </div>
              ))}
            </dl>
          </motion.div>

          {/* Right Column: Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: 0.08, ease: "easeOut" }}
            className="relative w-full max-w-[460px] h-[360px] sm:h-[460px] lg:h-[600px] rounded-[24px] overflow-hidden"
          >
            <Image
              src="/images/strategy-and-consulting/engage-proposals-review.webp"
              alt="Two people comparing printed proposals at a table"
              fill
              sizes="(max-width: 1024px) 100vw, 460px"
              className="object-cover"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
