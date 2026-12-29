"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

const STAGE_ITEMS = [
  {
    title: "Before work starts",
    description:
      "Agree the outputs, milestones, exclusions, dependencies, review method, time zone and change procedure.",
  },
  {
    title: "During the work",
    description:
      "Submit agreed outputs through the authorized process, with a short note on what they are.",
  },
  {
    title: "At review",
    description:
      "Check each criterion as met, not met or not assessed. Record specific gaps, and keep feedback separate from a final decision.",
  },
  {
    title: "For revisions",
    description:
      "Use the revision rights you agreed. Don’t quietly change the original criteria.",
  },
  {
    title: "At completion",
    description:
      "Keep the decision and its documents. Check payment status separately.",
  },
];

export default function MilestonesStageActions() {
  return (
    <section className="w-full bg-white py-16 lg:py-[96px]">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-[80px]">
        <div className="grid grid-cols-1 lg:grid-cols-[480px_1fr] gap-12 lg:gap-[80px] items-center">
          {/* Left Column: Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="relative w-full max-w-[480px] h-[380px] sm:h-[520px] lg:h-[680px] rounded-[26px] overflow-hidden"
          >
            <Image
              src="/images/milestones-and-deliverables/stage-engineer-plans.webp"
              alt="An engineer checking site plans outdoors"
              fill
              sizes="(max-width: 1024px) 100vw, 480px"
              className="object-cover"
            />
          </motion.div>

          {/* Right Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
          >
            <h2 className="text-3xl sm:text-[44px] font-bold leading-[1.12] lg:leading-[49px] tracking-[-0.968px] text-[#14202B]">
              What to do at each stage
            </h2>
            <p className="mt-[14px] max-w-[680px] text-lg sm:text-[21px] font-normal leading-[1.52] lg:leading-[32px] text-[#4B5763]">
              Useful for both sides of the engagement, whether you’re buying or
              delivering.
            </p>

            <ol className="mt-[26px] w-full">
              {STAGE_ITEMS.map((stage) => (
                <li
                  key={stage.title}
                  className="border-t-[0.8px] border-[#D9DDD8] py-[15px] pl-6 sm:pl-[52px]"
                >
                  <h3 className="text-[20px] font-bold leading-[28px] tracking-[-0.2px] text-[#14202B]">
                    {stage.title}
                  </h3>
                  <p className="mt-[2px] text-[17px] font-normal leading-[26px] text-[#4B5763]">
                    {stage.description}
                  </p>
                </li>
              ))}
            </ol>

            <div className="mt-[8px] bg-[#F5F5F2] rounded-[16px] px-[24px] py-[20px]">
              <p className="text-[16.5px] leading-[26px] text-[#14202B]">
                <strong className="font-bold">Stay safe:</strong> never share
                credentials, confidential client records or sensitive files in
                public forms. This page doesn’t accept uploads.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
