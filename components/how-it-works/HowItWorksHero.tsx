"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function HowItWorksHero() {
  return (
    <section className="relative w-full bg-[#0E2430] text-white px-6 sm:px-10 lg:px-16 xl:px-20 py-16 lg:py-20 xl:py-24 overflow-hidden">
      <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 xl:gap-16 items-center">
        {/* Left Column: Content (6 cols) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="lg:col-span-6 flex flex-col items-start justify-center"
        >
          {/* Badge / Pill */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#132E3D] border border-[#1E4154] text-[#63D6A6] text-xs sm:text-[13px] font-medium tracking-wide mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-[#63D6A6]" />
            <span>Platform • How It Works</span>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-[54px] xl:text-[58px] font-bold leading-[1.08] tracking-tight text-white mb-6">
            From need to<br />
            completed<br />
            engagement, in one<br />
            governed flow.
          </h1>

          {/* Body Paragraph */}
          <p className="text-[#9DB0BD] text-base lg:text-[16px] leading-relaxed font-normal mb-8 lg:mb-10 max-w-xl">
            ZoikoRum connects discovery, evaluation, proposals, contracts,
            milestones, supported payment protection and engagement records,
            so buyers and professionals can move through important work with
            clearer expectations and evidence.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="/find-professionals"
              className="inline-flex items-center justify-center px-6 py-3.5 rounded-full bg-[#63D6A6] text-[#0E2430] font-bold text-sm md:text-base hover:bg-[#52c595] transition-all shadow-md group"
            >
              <span>Find Professionals</span>
              <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
            </Link>

            <Link
              href="/post-a-requirement"
              className="inline-flex items-center justify-center px-6 py-3.5 rounded-full text-white font-medium text-sm md:text-base border border-white/20 hover:bg-white/10 hover:border-white/30 transition-all"
            >
              <span>Post a Requirement</span>
            </Link>
          </div>
        </motion.div>

        {/* Right Column: Hero Visual hiw1.png (6 cols) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.15, ease: "easeOut" }}
          className="lg:col-span-6 flex items-center justify-center w-full"
        >
          <Image
            src="/images/how-it-works/hiw1.png"
            alt="From need to completed engagement in one governed flow"
            width={1000}
            height={800}
            className="w-full h-auto"
            priority
          />
        </motion.div>
      </div>
    </section>
  );
}
