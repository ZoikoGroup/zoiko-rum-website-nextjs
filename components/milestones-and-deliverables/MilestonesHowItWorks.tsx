"use client";

import React from "react";
import { motion } from "framer-motion";

const MILESTONE_FLOW = [
  {
    title: "Agree",
    description:
      "Settle the scope, outputs, dates and acceptance criteria before work starts.",
  },
  {
    title: "Work",
    description: "The professional or firm carries out the agreed work.",
  },
  {
    title: "Submit",
    description:
      "They send in a specific version, with the evidence you agreed on.",
  },
  {
    title: "Review",
    description: "An authorized reviewer checks it against each criterion.",
  },
  {
    title: "Record decision",
    description: "The outcome, the version and the reason are written down.",
  },
];

export default function MilestonesHowItWorks() {
  return (
    <section
      id="how-milestones-work"
      className="w-full bg-[#102029] py-[88px] scroll-mt-24"
    >
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-[80px]">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
        >
          <h2 className="text-3xl sm:text-[44px] font-bold leading-[1.12] lg:leading-[49px] tracking-[-0.968px] text-[#EDF4F2]">
            How milestones work
          </h2>
          <p className="mt-[14px] max-w-[680px] text-lg sm:text-[21px] font-normal leading-[1.52] lg:leading-[32px] text-[#B9C7C4]">
            Your agreement sets the actual steps. This is the usual shape.
          </p>
        </motion.div>

        <ol className="mt-[48px] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-0">
          {MILESTONE_FLOW.map((step, idx) => {
            const isLast = idx === MILESTONE_FLOW.length - 1;
            return (
              <motion.li
                key={step.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.05, ease: "easeOut" }}
                className="relative pt-[66px] lg:pr-[26px]"
              >
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-0 w-[46px] h-[46px] rounded-[23px] bg-[#5FD6AE]"
                />
                {!isLast && (
                  <span
                    aria-hidden="true"
                    className="hidden lg:block absolute left-[46px] right-0 top-[22px] h-[2px] bg-[#5FD6AE]/45"
                  />
                )}

                <h3 className="text-[23px] font-bold leading-[30px] tracking-[-0.23px] text-[#EDF4F2]">
                  {step.title}
                </h3>
                <p className="mt-[6px] text-[16.5px] font-normal leading-[26px] text-[#C6D4D1]">
                  {step.description}
                </p>
              </motion.li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
