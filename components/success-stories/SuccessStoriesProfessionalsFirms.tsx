"use client";

import React from "react";
import { motion } from "framer-motion";

interface Pillar {
  title: string;
  description: string;
}

const PILLARS: Pillar[] = [
  {
    title: "No paid placement",
    description: "Featuring can’t be bought and doesn’t depend on plan or tier.",
  },
  {
    title: "Your claims stay yours",
    description:
      "Self-described expertise is labeled as professional-supplied, never merged with verified credentials.",
  },
  {
    title: "Your permission, granularly",
    description:
      "Name, logo, quote and portrait are approved separately, and can be withdrawn.",
  },
];

export default function SuccessStoriesProfessionalsFirms() {
  return (
    <section className="relative w-full bg-[#0E2430] text-white px-6 sm:px-10 lg:px-20 py-20 md:py-28 overflow-hidden">
      <div className="max-w-[1136px] w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        {/* Left Column: Eyebrow, Headline & Copy (w: 594px in Figma) */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="lg:col-span-7 flex flex-col items-start justify-center"
        >
          {/* Eyebrow */}
          <div className="flex items-center gap-2.5 mb-3">
            <span className="w-5 h-[2px] bg-[#63D6A6] rounded-full" />
            <span className="text-sm font-semibold tracking-wide text-[#63D6A6]">
              For professionals & firms
            </span>
          </div>

          {/* Headline */}
          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-bold leading-[1.08] tracking-tight text-white mb-4">
            Build a professional record on
            <br className="hidden sm:inline" /> evidence, not noise.
          </h2>

          {/* Subtitle */}
          <p className="text-[#C6D2D7] text-base md:text-[18px] leading-[1.5] font-normal max-w-[594px]">
            Strong delivery can contribute to a durable record of completed
            engagements and outcomes. Verification, eligibility and current trust
            status stay separate, on your profile and trust surfaces.
          </p>
        </motion.div>

        {/* Right Column: 3 Stacked Horizontal Cards (w: 486px in Figma) */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="lg:col-span-5 flex flex-col gap-3"
        >
          {PILLARS.map((pillar) => (
            <div
              key={pillar.title}
              className="w-full p-[18px] sm:px-5 rounded-[14px] bg-white/[0.06] border border-white/[0.12] transition-colors hover:bg-white/[0.08]"
            >
              <h3 className="text-base font-semibold text-white mb-1">
                {pillar.title}
              </h3>
              <p className="text-sm text-[#B9C4C9] leading-snug">
                {pillar.description}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
