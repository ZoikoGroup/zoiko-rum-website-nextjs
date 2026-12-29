"use client";

import React from "react";
import { motion } from "framer-motion";

const AUTHORITY_TERMS = [
  {
    title: "Approval",
    description:
      "A recorded decision about a specific request or revision under applicable rules.",
  },
  {
    title: "Authority",
    description:
      "The permission to make a particular decision within a defined scope, time and limit.",
  },
  {
    title: "Assignment",
    description:
      "A request directed to a reviewer. Being assigned doesn’t give someone authority.",
  },
];

export default function ApprovalsAuthorityDefinitions() {
  return (
    <section className="w-full bg-white py-[88px]">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-[80px]">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
        >
          <h2 className="text-3xl sm:text-[44px] font-bold leading-[1.12] lg:leading-[49px] tracking-[-0.968px] text-[#14202B]">
            What is approval authority?
          </h2>
          <p className="mt-[14px] text-lg sm:text-[21px] font-normal leading-[1.52] lg:leading-[32px] text-[#4B5763]">
            Three words that often get mixed up. A job title or a sign-in proves
            none of them.
          </p>
        </motion.div>

        <div className="mt-[38px] grid grid-cols-1 md:grid-cols-3 gap-[20px]">
          {AUTHORITY_TERMS.map((item, idx) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.06, ease: "easeOut" }}
              className="bg-[#DCEBE8] rounded-[22px] p-[30px]"
            >
              <h3 className="text-[26px] font-bold leading-[33px] tracking-[-0.26px] text-[#14202B]">
                {item.title}
              </h3>
              <p className="mt-[8px] text-[17.5px] font-normal leading-[28px] text-[#2F3E4A]">
                {item.description}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
