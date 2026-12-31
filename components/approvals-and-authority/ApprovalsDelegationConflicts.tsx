"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

const DELEGATION_RULES = [
  {
    title: "Set the limits",
    description: "Say who may decide, for which actions, and for how long.",
  },
  {
    title: "Stay within them",
    description:
      "A delegate can’t have more authority than the person who delegated it.",
  },
  {
    title: "Stop when it ends",
    description:
      "Expired or revoked authority can’t be used for a new decision.",
  },
  {
    title: "Avoid conflicts",
    description: "Don’t decide on your own request where the rules forbid it.",
  },
  {
    title: "If nobody is authorized",
    description:
      "Ask the engagement owner. Silence or a missed deadline is never an approval.",
  },
];

export default function ApprovalsDelegationConflicts() {
  return (
    <section className="w-full bg-white py-16 lg:py-[96px]">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-[80px]">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_480px] gap-12 lg:gap-[80px] items-center">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
          >
            <h2 className="text-3xl sm:text-[44px] font-bold leading-[1.12] lg:leading-[49px] tracking-[-0.968px] text-[#14202B]">
              Delegation and conflicts
            </h2>
            <p className="mt-[14px] max-w-[680px] text-lg sm:text-[21px] font-normal leading-[1.52] lg:leading-[32px] text-[#4B5763]">
              Delegation lends someone decision rights where your rules allow
              it.
            </p>

            <ol className="mt-[26px] w-full">
              {DELEGATION_RULES.map((rule) => (
                <li
                  key={rule.title}
                  className="border-t-[0.8px] border-[#D9DDD8] py-[15px] pl-6 sm:pl-[52px]"
                >
                  <h3 className="text-[20px] font-bold leading-[28px] tracking-[-0.2px] text-[#14202B]">
                    {rule.title}
                  </h3>
                  <p className="mt-[2px] text-[17px] font-normal leading-[26px] text-[#4B5763]">
                    {rule.description}
                  </p>
                </li>
              ))}
            </ol>
          </motion.div>

          {/* Right Column: Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: 0.08, ease: "easeOut" }}
            className="relative w-full max-w-[480px] h-[380px] sm:h-[480px] lg:h-[600px] rounded-[26px] overflow-hidden"
          >
            <Image
              src="/images/approvals-and-authority/delegation-desk-lamplight.webp"
              alt="A man reading documents at a desk by lamplight"
              fill
              sizes="(max-width: 1024px) 100vw, 480px"
              className="object-cover"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
