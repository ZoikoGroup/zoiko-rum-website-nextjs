"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

export default function FindProfessionalsHero() {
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
                Professionals · Find Professionals
              </span>
              <span className="mx-2 text-gray-500">—</span>
              <span className="text-gray-400">Verified experts</span>
            </span>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-bold leading-[1.1] tracking-tight text-white mb-6">
            Find the right professional. Understand why they fit.
          </h1>

          {/* Body Paragraph */}
          <p className="text-gray-300 text-base md:text-lg leading-relaxed font-normal max-w-xl">
            Search and compare professional expertise across supported services,
            locations and engagement contexts. See explicit trust facts,
            availability and commercial information before you decide.
          </p>
        </motion.div>

        {/* Right Column: Hero Image with Framer Motion Animation */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15, ease: "easeOut" }}
          className="lg:col-span-6 flex items-center justify-center w-full"
        >
          <div className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden">
            <Image
              src="/images/find/1.png"
              alt="Find the right professional illustration showing verified profile network and fit analysis"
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
