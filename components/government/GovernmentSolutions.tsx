"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Plus } from "lucide-react";

export default function GovernmentSolutions() {
  return (
    <section className="relative w-full bg-[#0E2430] text-white flex items-center justify-center px-6 md:px-16 lg:px-24 py-16 overflow-hidden">
      <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Left Column: Content */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="lg:col-span-6 flex flex-col items-start justify-center"
        >
          {/* Badge / Tagline */}
          <div className="flex items-center space-x-2 mb-6">
            <span className="w-2 h-2 rounded-full bg-[#63D6A6]" />
            <span className="text-xs md:text-sm font-medium tracking-wide text-gray-300">
              <span className="text-[#8FE3BF] font-semibold">Solutions</span>
              <span className="mx-1.5 text-[#8FE3BF]">·</span>
              <span className="text-[#8FE3BF] font-semibold">For Governments</span>
              <span className="mx-2 text-gray-500">—</span>
              <span className="text-gray-400">Compliance & oversight</span>
            </span>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-[62px] font-bold leading-[1.1] tracking-tight text-white mb-6">
            Engage professional expertise with control, evidence, and
            accountable oversight.
          </h1>

          {/* Paragraph */}
          <p className="text-[#C6D2D7] text-base md:text-lg leading-relaxed font-normal mb-10 max-w-xl">
            ZoikoRum helps government and public-sector teams find vetted
            professional expertise, apply configured review and approval
            requirements, manage structured engagements, and retain a clearer
            record of decisions, changes, delivery and payment state.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#"
              className="inline-flex items-center justify-center px-6 py-3.5 rounded-full bg-[#63D6A6] text-[#0E2430] font-semibold text-sm md:text-base hover:bg-[#52be92] transition-all shadow-lg hover:shadow-[#63D6A6]/20 group"
            >
              <span>Find Professionals</span>
              <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
            </a>

            <a
              href="#"
              className="inline-flex items-center justify-center px-6 py-3.5 rounded-full text-white font-medium text-sm md:text-base border border-[#FFFFFF66] hover:bg-[#1C3647] hover:border-gray-600 transition-all"
            >
              <Plus className="w-4 h-4 mr-2 text-gray-300" />
              <span>Post a Requirement</span>
            </a>
          </div>
        </motion.div>

        {/* Right Column: Illustration */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
          className="lg:col-span-6 flex items-center justify-center"
        >
          <div className="relative w-full max-w-lg lg:max-w-none rounded-3xl overflow-hidden shadow-2xl bg-[#091B24] border border-white/5">
            <img
              src="/images/government/1.png"
              alt="Compliance and oversight platform visualization showing interconnected government workstations and secure shield"
              className="w-full h-auto object-cover transform hover:scale-105 transition-transform duration-700"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
