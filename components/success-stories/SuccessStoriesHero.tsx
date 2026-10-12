"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

export default function SuccessStoriesHero() {
  return (
    <section className="relative w-full bg-[#0E2430] text-white px-6 sm:px-10 lg:px-20 pt-16 pb-20 md:pt-[72px] md:pb-[96px] overflow-hidden">
      <div className="max-w-[1136px] w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        {/* Left Column: Hero Copy (w: 553px in Figma) */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="lg:col-span-7 flex flex-col items-start justify-center text-left"
        >
          {/* Eyebrow: simple clean row with green dot, no pill frame */}
          <div className="flex items-center gap-2 mb-[18px]">
            <span className="w-2 h-2 rounded-full bg-[#63D6A6] shrink-0" />
            <span className="text-sm font-semibold tracking-wide text-[#8FE3BF]">
              Professionals · Success Stories
            </span>
            <span className="text-sm font-medium text-[#93A5AD]">
              — Real client outcomes
            </span>
          </div>

          {/* Main Headline: 62px / 700 / leading-[64px] */}
          <h1 className="text-4xl sm:text-5xl lg:text-[62px] font-bold leading-[1.03] tracking-tight text-white mb-[18px] max-w-[553px]">
            Professional work,
            <br />
            shown through real
            <br />
            outcomes.
          </h1>

          {/* Subtitle: 18.5px / 400 / leading-[28.7px] / color #C6D2D7 */}
          <p className="text-[#C6D2D7] text-base md:text-[18.5px] leading-[1.55] font-normal max-w-[553px]">
            Explore rights-approved stories of professional engagements: the
            challenge, how the work was structured, what was delivered, and what
            evidence supports the published outcome.
          </p>
        </motion.div>

        {/* Right Column: Hero Illustration Card (527x491 in Figma) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
          className="lg:col-span-5 flex justify-center lg:justify-end"
        >
          <div className="relative w-full max-w-[527px] rounded-[22px] overflow-hidden shadow-2xl">
            <Image
              src="/images/success-stories/hero-preview.png"
              alt="Professional work, shown through real outcomes"
              width={1054}
              height={982}
              priority
              className="w-full h-auto object-cover rounded-[22px]"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
