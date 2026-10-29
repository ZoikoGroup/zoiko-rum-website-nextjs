"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function ProfessionalTiersHero() {
  return (
    <section className="relative w-full bg-[#0E2430] text-white px-6 sm:px-10 lg:px-20 pt-16 pb-20 md:pt-[72px] md:pb-[96px] overflow-hidden">
      <div className="max-w-[1136px] w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        {/* Left Column: Hero Copy */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="lg:col-span-7 flex flex-col items-start justify-center text-left"
        >
          {/* Eyebrow */}
          <div className="flex items-center gap-2 mb-[18px]">
            <span className="w-2 h-2 rounded-full bg-[#63D6A6] shrink-0" />
            <span className="text-sm font-semibold tracking-wide text-[#8FE3BF]">
              Professionals · Professional Tiers
            </span>
            <span className="text-sm font-medium text-[#93A5AD]">
              — Emerging to Pinnacle
            </span>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-[60px] font-bold leading-[1.03] tracking-tight text-white mb-[18px] max-w-[567px]">
            See where you stand,
            <br />
            and what your
            <br />
            professional record
            <br />
            supports.
          </h1>

          {/* Subtitle */}
          <p className="text-[#C6D2D7] text-base md:text-[18px] leading-[1.6] font-normal max-w-[565px] mb-8">
            Professional Tiers provide an explainable view of approved marketplace
            standing using defined evidence and rules. Your tier can complement
            verification and delivery history, but it does not replace buyer
            judgment, service eligibility, or the exact trust facts on your
            profile.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="#tier-framework"
              className="inline-flex items-center gap-2 px-[26px] py-[16px] rounded-full bg-[#63D6A6] text-[#0A2A22] font-semibold text-[15px] leading-none transition-all duration-200 hover:bg-[#52c896] hover:shadow-lg hover:shadow-[#63D6A6]/20 active:scale-[0.98]"
            >
              <span>Explore the tier framework</span>
              <ArrowRight className="w-4 h-4 stroke-[2.2]" />
            </Link>

            <Link
              href="/become-a-professional"
              className="inline-flex items-center justify-center px-[26px] py-[16px] rounded-full border border-white text-white font-semibold text-[15px] leading-none transition-all duration-200 hover:bg-white/10 active:scale-[0.98]"
            >
              Become a Professional
            </Link>
          </div>
        </motion.div>

        {/* Right Column: Hero Visual Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
          className="lg:col-span-5 flex justify-center lg:justify-end"
        >
          <div className="relative w-full max-w-[486px] rounded-[22px] overflow-hidden border border-white/20 shadow-2xl bg-[#0B1B24]">
            <Image
              src="/images/professional-tiers/hero-tier-card.png"
              alt="Professional Tiers overview and tier standing breakdown"
              width={972}
              height={1108}
              priority
              className="w-full h-auto object-cover rounded-[22px]"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
