"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function ProfessionalHero() {
  return (
    <section className="relative w-full bg-[#0E2430] text-white px-6 md:px-12 lg:px-20 py-16 lg:py-24 overflow-hidden">
      <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Left Column: Content with Framer Motion Down-to-Up Animation */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="lg:col-span-6 flex flex-col items-start justify-center text-left"
        >
          {/* Tagline / Badge */}
          <div className="flex items-center space-x-2 mb-6">
            <span className="w-2 h-2 rounded-full bg-[#63D6A6]" />
            <span className="text-xs md:text-sm font-medium tracking-wide text-[#8FE3BF]">
              <span className="text-[#8FE3BF] font-semibold">
                For professionals & firms
              </span>
              <span className="mx-2 text-gray-500">—</span>
              <span className="text-gray-400">Join the platform</span>
            </span>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-bold leading-[1.1] tracking-tight text-white mb-6">
            Build a professional presence buyers can trust.
          </h1>

          {/* Body Paragraph */}
          <p className="text-gray-300 text-base md:text-lg leading-relaxed font-normal mb-10 max-w-xl">
            Apply to offer professional services on ZoikoRum. Present your
            capabilities, complete relevant verification, define where and how
            you work, and prepare for structured proposals, contracts,
            milestones and supported payment workflows.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#"
              className="inline-flex items-center justify-center px-6 py-3.5 rounded-full bg-[#63D6A6] text-[#0E2430] font-semibold text-sm md:text-base hover:bg-[#52be92] transition-all shadow-lg hover:shadow-[#63D6A6]/20 group"
            >
              <span>Start application</span>
              <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
            </a>

            <a
              href="/verification"
              className="inline-flex items-center justify-center px-6 py-3.5 rounded-full text-white font-medium text-sm md:text-base border border-[#FFFFFF66] hover:bg-[#1C3647] hover:border-gray-600 transition-all"
            >
              <span>See verification process</span>
            </a>
          </div>
        </motion.div>

        {/* Right Column: Hero Image with Framer Motion Animation */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15, ease: "easeOut" }}
          className="lg:col-span-6 flex items-center justify-center w-full"
        >
          <div className="relative w-full aspect-[3/3] overflow-hidden">
            <Image
              src="/images/become/1.png"
              alt="Build a professional presence buyers can trust illustration showing verified professional profile and trust indicators"
              fill
              className="object-cover"
              sizes="(max-w-7xl) 100vw, 50vw"
              priority
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
