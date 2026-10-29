"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function PricingHero() {
  return (
    <section className="relative w-full bg-[#0E2430] text-white px-6 sm:px-10 lg:px-16 xl:px-20 py-16 lg:py-20 xl:py-24 overflow-hidden">
      <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 xl:gap-16 items-center">
        {/* Left Column: Content */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="lg:col-span-6 flex flex-col items-start justify-center"
        >
          {/* Badge / Pill */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#132E3D] border border-[#1E4154] text-[#63D6A6] text-xs sm:text-[13px] font-medium tracking-wide mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-[#63D6A6]" />
            <span>Pricing for governed professional services</span>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-[54px] xl:text-[58px] font-bold leading-[1.08] tracking-tight text-white mb-6">
            Professional<br />
            engagements.<br />
            Transparent pricing.<br />
            Built-in governance.
          </h1>

          {/* Body Paragraph */}
          <p className="text-[#9DB0BD] text-base lg:text-[16px] leading-relaxed font-normal mb-8 lg:mb-10 max-w-xl">
            Find the right professional, agree the terms before work begins, and
            manage funded milestones with clear fees and a defensible engagement
            record. Start free, then pay when you engage.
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
              href="/request-demo"
              className="inline-flex items-center justify-center px-6 py-3.5 rounded-full text-white font-medium text-sm md:text-base border border-white/20 hover:bg-white/10 hover:border-white/30 transition-all"
            >
              <span>Talk to Enterprise Sales</span>
            </Link>
          </div>
        </motion.div>

        {/* Right Column: Hero Image */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.15, ease: "easeOut" }}
          className="lg:col-span-6 flex items-center justify-center w-full"
        >
          <Image
            src="/images/pricing-plans/pp1.png"
            alt="Professional engagements and governance meeting"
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
