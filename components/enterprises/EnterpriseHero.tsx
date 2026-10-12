"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function EnterpriseHero() {
  return (
    <section className="relative w-full bg-[#0E2430] text-white px-6 md:px-12 lg:px-20 py-12 overflow-hidden">
      <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Left Column: Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="lg:col-span-6 flex flex-col items-start justify-center"
        >
          {/* Tagline / Badge */}
          <div className="flex items-center space-x-2 mb-6">
            <span className="w-2 h-2 rounded-full bg-[#63D6A6]" />
            <span className="text-xs md:text-sm font-medium tracking-wide text-gray-300">
              <span className="text-[#8FE3BF] font-semibold">Solutions</span>
              <span className="mx-1.5 text-[#8FE3BF]">·</span>
              <span className="text-[#8FE3BF] font-semibold">For Enterprises</span>
              <span className="mx-2 text-gray-500">—</span>
              <span className="text-gray-400">Procurement & risk control</span>
            </span>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-bold leading-[1.1] tracking-tight text-white mb-6">
            Access professional expertise with enterprise control.
          </h1>

          {/* Body Paragraph */}
          <p className="text-gray-300 text-base md:text-lg leading-relaxed font-normal mb-10 max-w-xl">
            Source and engage professional expertise through one marketplace,
            while applying the policy, approval, authority, contract,
            payment-state and evidence controls your organization requires.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#"
              className="inline-flex items-center justify-center px-6 py-3.5 rounded-full bg-[#63D6A6] text-[#0E2430] font-semibold text-sm md:text-base hover:bg-[#52be92] transition-all shadow-lg hover:shadow-[#63D6A6]/20 group"
            >
              <span>Request Enterprise Demo</span>
              <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
            </a>

            <a
              href="#"
              className="inline-flex items-center justify-center px-6 py-3.5 rounded-full text-white font-medium text-sm md:text-base border border-[#FFFFFF66] hover:bg-[#1C3647] hover:border-gray-600 transition-all"
            >
              <span>Request Procurement Pack</span>
            </a>
          </div>
        </motion.div>

        {/* Right Column: Hero Image */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.15, ease: "easeOut" }}
          className="lg:col-span-6 flex items-center justify-center w-full"
        >
          <div className="relative w-full rounded-3xl overflow-hidden">
            <Image
              src="/images/enterprises/1.png"
              alt="Access professional expertise with enterprise control illustration showing interconnected governance workstations and secure central shield"
              width={1000}
              height={1000}
              className="w-full h-auto object-cover"
              priority
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
