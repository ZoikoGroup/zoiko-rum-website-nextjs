"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Plus, User, Check } from "lucide-react";

export default function KeyFeaturesHero() {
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
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-xs text-[#7A92A2] mb-6">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span>·</span>
            <Link href="/platform" className="hover:text-white transition-colors">
              Platform
            </Link>
            <span>·</span>
            <span className="text-white font-medium">Key Features</span>
          </div>

          {/* Badge / Pill */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#132E3D] border border-[#1E4154] text-[#63D6A6] text-xs sm:text-[13px] font-medium tracking-wide mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-[#63D6A6]" />
            <span>Platform · Key Features — Governance, security, trust</span>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-[54px] xl:text-[58px] font-bold leading-[1.08] tracking-tight text-white mb-6">
            Everything<br />
            important after the<br />
            match stays<br />
            connected.
          </h1>

          {/* Body Paragraph */}
          <p className="text-[#9DB0BD] text-sm sm:text-base leading-relaxed font-normal mb-8 lg:mb-10 max-w-xl">
            Find and evaluate professional expertise, define the engagement,
            contract with clear authority, manage delivery and supported payment
            workflows, and retain the record, inside one governed marketplace.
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
              href="/marketplace/post-requirement"
              className="inline-flex items-center justify-center px-6 py-3.5 rounded-full text-white font-medium text-sm md:text-base border border-white/20 hover:bg-white/10 hover:border-white/30 transition-all gap-2"
            >
              <Plus className="w-4 h-4 text-[#63D6A6]" />
              <span>Post a Requirement</span>
            </Link>
          </div>
        </motion.div>

        {/* Right Column: Interactive Lifecycle Connected Stack (6 cols) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.15, ease: "easeOut" }}
          className="lg:col-span-6 flex flex-col items-center justify-center w-full"
        >
          <div className="w-full max-w-md relative space-y-4">
            {/* Step 1: Jimmy Jostar Verified Profile Card */}
            <div className="bg-white rounded-2xl p-5 sm:p-6 text-[#0D1C27] shadow-2xl relative z-20">
              <div className="flex items-center gap-3.5 mb-4">
                <div className="w-10 h-10 rounded-full bg-[#E3F1EA] text-[#0B6657] flex items-center justify-center shrink-0">
                  <User className="w-5 h-5 stroke-[2]" />
                </div>
                <div>
                  <h3 className="text-sm sm:text-base font-bold text-[#0D1C27]">
                    Jimmy Jostar
                  </h3>
                  <p className="text-xs text-[#5A6A78]">
                    [Service headline] · [Location]
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 flex-wrap">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#E3F1EA] text-[#0B6657]">
                  <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                  <span>Identity verified</span>
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#E3F1EA] text-[#0B6657]">
                  <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                  <span>Credential · [Jurisdiction]</span>
                </span>
              </div>
            </div>

            {/* Connecting Vertical Line 1 */}
            <div className="ml-8 w-[2px] h-6 bg-[#0E7464]" />

            {/* Step 2: SOW v2 Executed Card */}
            <div className="bg-[#132A38]/95 rounded-2xl p-5 border border-[#234658] text-white shadow-xl relative z-10">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-medium text-[#9DB0BD]">
                  Engagement stage
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#16384C] text-[#8FE3BF]">
                  Delivery
                </span>
              </div>

              <h4 className="text-sm sm:text-[15px] font-bold text-white mb-1">
                SOW v2 · executed
              </h4>
              <p className="text-xs text-[#9DB0BD] leading-relaxed">
                Milestone 2 of 3: evidence submitted, awaiting acceptance
              </p>
            </div>

            {/* Connecting Vertical Line 2 */}
            <div className="ml-14 w-[2px] h-6 bg-[#0E7464]" />

            {/* Step 3: Payment & Record Card */}
            <div className="bg-[#132A38]/95 rounded-2xl p-5 border border-[#234658] text-white shadow-xl ml-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-medium text-[#9DB0BD]">
                  Payment & record
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#243A44] text-[#E5BA73]">
                  Release pending
                </span>
              </div>

              <p className="text-xs text-[#9DB0BD] leading-relaxed">
                Release follows acceptance, where supported; record current.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
