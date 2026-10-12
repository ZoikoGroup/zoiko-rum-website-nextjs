"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

export default function SuccessStoriesDiscovery() {
  return (
    <section className="w-full bg-[#F3F4F0] px-6 sm:px-10 lg:px-20 py-16 md:py-20">
      <div className="max-w-[1136px] w-full mx-auto">
        {/* Main Card with exact Figma specs: bg #ffffff, border #e1e3dd, radius 24px, padding 44px */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="w-full bg-white border border-[#E1E3DD] rounded-[24px] p-8 sm:p-11 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
        >
          {/* Left Column: Eyebrow, Title & Copy (w: 553px in Figma) */}
          <div className="lg:col-span-7 flex flex-col items-start justify-center">
            {/* Eyebrow */}
            <div className="flex items-center gap-2.5 mb-3">
              <span className="w-5 h-[2px] bg-[#0B6657] rounded-full" />
              <span className="text-sm font-semibold tracking-wide text-[#0B6657]">
                Success Stories
              </span>
            </div>

            {/* Main Headline */}
            <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-bold leading-[1.08] tracking-tight text-[#10212B] mb-4">
              Real stories require real
              <br className="hidden sm:inline" /> evidence and permission.
            </h2>

            {/* Lede / Body Copy */}
            <p className="text-[#56636B] text-base md:text-[18px] leading-[1.5] font-normal max-w-[553px]">
              No public Success Stories are available yet. Stories will appear
              here only after the relevant engagement facts, participant
              permissions and publication rights have been approved. You can
              still find vetted professional expertise across the marketplace.
            </p>
          </div>

          {/* Right Column: Visual Zero Inventory Illustration Card (w: 453px h: 253px in Figma) */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[453px] rounded-[18px] overflow-hidden border border-[#E1E3DD] shadow-sm bg-[#F7F8F5]">
              <Image
                src="/images/success-stories/zero-inventory-card.png"
                alt="Governance and permission verification in progress"
                width={906}
                height={506}
                className="w-full h-auto object-cover rounded-[18px]"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
