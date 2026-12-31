"use client";

import React from "react";
import { motion } from "framer-motion";

const EXCEPTION_ITEMS = [
  {
    term: "Revision",
    description:
      "The reviewer explains what needs to change. The provider sends a new version, and the earlier one stays on record.",
  },
  {
    term: "Change in scope",
    description:
      "A proposed change isn’t active until it’s approved through your agreed change process.",
  },
  {
    term: "Partial delivery",
    description:
      "Some outputs may be accepted while others wait. A part-finished milestone isn’t an accepted one.",
  },
  {
    term: "Overdue",
    description:
      "A missed date is a flag. It doesn’t reject the work or release a payment.",
  },
  {
    term: "Dispute",
    description:
      "Keep the evidence, and use the approved support or dispute route.",
  },
  {
    term: "Cancellation",
    description:
      "Record the reason and check your terms. Canceling doesn’t mean a refund is due.",
  },
];

export default function MilestonesExceptions() {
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
            When things don’t go to plan
          </h2>
          <p className="mt-[14px] max-w-[680px] text-lg sm:text-[21px] font-normal leading-[1.52] lg:leading-[32px] text-[#4B5763]">
            Price, scope, terms and dates only change through your agreed
            process.
          </p>
        </motion.div>

        <dl className="mt-[40px] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-[40px] gap-y-[36px]">
          {EXCEPTION_ITEMS.map((item, idx) => (
            <motion.div
              key={item.term}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.04, ease: "easeOut" }}
              className="border-t-[0.8px] border-[#C6CCC7] pt-[18px]"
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
