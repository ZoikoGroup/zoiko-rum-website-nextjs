"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

export default function SuccessStoriesGovernanceCorrections() {
  return (
    <section className="w-full bg-white border-y border-[#E1E3DD] px-6 sm:px-10 lg:px-20 py-20 md:py-28">
      <div className="max-w-[1136px] w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        {/* Left Column: Eyebrow, Headline & Copy (w: 539px in Figma) */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="lg:col-span-6 flex flex-col items-start justify-center"
        >
          {/* Eyebrow */}
          <div className="flex items-center gap-2.5 mb-3">
            <span className="w-5 h-[2px] bg-[#0B6657] rounded-full" />
            <span className="text-sm font-semibold tracking-wide text-[#0B6657]">
              Story governance & corrections
            </span>
          </div>

          {/* Headline */}
          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-bold leading-[1.08] tracking-tight text-[#10212B] mb-4">
            Something in a story isn’t
            <br />
            right? Tell us.
          </h2>

          {/* Lede / Body Copy */}
          <p className="text-[#56636B] text-base md:text-[18px] leading-[1.5] font-normal max-w-[539px]">
            Participants can request a correction or withdraw permission.
            Material issues can hide a claim or a story while it’s reviewed.
          </p>
        </motion.div>

        {/* Right Column: Governance Card Visual Asset (541x271 in Figma) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="lg:col-span-6 flex justify-center lg:justify-end"
        >
          <div className="relative w-full max-w-[541px] rounded-2xl overflow-hidden border border-[#E1E3DD] shadow-sm bg-[#F7F8F5]">
            <Image
              src="/images/success-stories/governance-corrections.png"
              alt="Story governance and correction workflow interface"
              width={1082}
              height={542}
              className="w-full h-auto object-cover rounded-2xl"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
