"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Plus } from "lucide-react";

export default function StartupHero() {
  return (
    <section className="relative w-full bg-[#0E2430] text-white px-6 sm:px-10 lg:px-20 pt-16 pb-20 overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-[#63D6A6]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-[1136px] w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
        {/* Left Column: Hero Copy & Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="lg:col-span-7 flex flex-col items-start justify-center text-left"
        >
          {/* Eyebrow Badge */}
          <div className="inline-flex items-center gap-2 mb-6">
            <span className="w-2 h-2 rounded-full bg-[#63D6A6] ring-4 ring-[#63D6A6]/20" />
            <span className="text-xs md:text-sm font-semibold tracking-wide text-[#63D6A6]">
              Solutions · For Startups
            </span>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-[62px] font-bold leading-[1.08] tracking-tight text-white mb-6">
            Specialist expertise without permanent headcount.
          </h1>

          {/* Subtitle */}
          <p className="text-gray-300 text-base md:text-[18.5px] leading-relaxed font-normal mb-8 max-w-xl">
            Find credible professional expertise for defined startup needs, then
            keep proposals, scope, contracts, payment workflows and engagement
            records connected in one governed marketplace.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#categories"
              className="inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-[#63D6A6] text-[#0E2430] font-semibold text-sm md:text-base hover:bg-[#52be92] transition-all shadow-lg hover:shadow-[#63D6A6]/25 group"
            >
              <span>Find Professionals</span>
              <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
            </a>

            <a
              href="#define-need"
              className="inline-flex items-center justify-center px-7 py-3.5 rounded-full text-white font-medium text-sm md:text-base border border-white/30 hover:bg-white/10 hover:border-white/50 transition-all group"
            >
              <Plus className="w-4 h-4 mr-2 text-gray-300 group-hover:text-white transition-colors" />
              <span>Post a Requirement</span>
            </a>
          </div>
        </motion.div>

        {/* Right Column: Hero UI Preview */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
          className="lg:col-span-5 flex justify-center"
        >
          <div className="relative w-full max-w-[527px] rounded-[22px] overflow-hidden border border-white/10 bg-[#0B1E28]/60 shadow-2xl backdrop-blur-sm">
            <Image
              src="/images/startups/hero-preview.png"
              alt="ZoikoRum for Startups - Need Composer & Example Results"
              width={527}
              height={545}
              priority
              className="w-full h-auto object-cover"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
