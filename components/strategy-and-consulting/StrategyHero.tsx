"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

export default function StrategyHero() {
  return (
    <section className="relative w-full bg-[#0F1D26] text-white overflow-hidden">
      <div className="relative max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-[80px] min-h-[560px] lg:min-h-[602.5px] flex flex-col lg:flex-row lg:items-center py-12 lg:py-[48px]">
        {/* Left Column */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="relative z-10 w-full lg:max-w-[600px] flex flex-col items-start"
        >
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-[8px] text-[15px] font-medium leading-[22.5px] text-[#5FD6AE]"
          >
            <Link href="/" className="hover:underline">
              Home
            </Link>
            <span aria-hidden="true" className="opacity-60">
              /
            </span>
            <Link href="/#solutions" className="hover:underline">
              Solutions
            </Link>
            <span aria-hidden="true" className="opacity-60">
              /
            </span>
            <span>Strategy &amp; Consulting</span>
          </nav>

          {/* Heading 1 */}
          <h1 className="mt-[22px] max-w-[603px] text-5xl sm:text-6xl lg:text-[76px] font-bold leading-[1.04] lg:leading-[78px] tracking-[-1.8px] lg:tracking-[-2.28px] text-white">
            Strategy &amp; Consulting
          </h1>

          {/* Subtitle */}
          <p className="mt-[20px] max-w-[560px] text-lg sm:text-[22px] lg:text-[25px] font-medium leading-[1.4] lg:leading-[35px] tracking-[-0.2px] text-white">
            Explore independent professional expertise for business strategy,
            operations and organizational change.
          </p>

          {/* Infrastructure Note */}
          <p className="mt-[20px] max-w-[540px] text-[16px] font-normal leading-[25px] text-[#C6D4D1]">
            ZoikoRum provides marketplace and professional-engagement
            infrastructure. Independent professionals or firms provide the
            underlying services.
          </p>

          {/* Action Buttons */}
          <div className="mt-[30px] flex flex-wrap items-center gap-[12px]">
            <Link
              href="/marketplace"
              className="inline-flex items-center justify-center min-h-[48px] px-[23px] rounded-[28px] bg-[#5FD6AE] border-[0.8px] border-transparent text-[#06261F] text-[16.3px] font-semibold leading-[22px] transition-colors duration-200 hover:bg-[#4ec89f]"
            >
              Browse Firms
            </Link>

            <Link
              href="/marketplace/post-requirement"
              className="inline-flex items-center justify-center min-h-[48px] px-[23px] rounded-[28px] border-[0.8px] border-white/40 text-white text-[16.3px] font-semibold leading-[22px] transition-colors duration-200 hover:bg-white/10"
            >
              Post a Requirement
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Right Split Image */}
      <div className="relative w-full h-[300px] sm:h-[380px] lg:absolute lg:right-0 lg:top-0 lg:bottom-0 lg:h-full lg:w-[48.4375%]">
        <Image
          src="/images/strategy-and-consulting/hero-strategy-discussion.webp"
          alt="A small group in discussion around a table"
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 48.5vw"
          className="object-cover object-center"
        />
      </div>
    </section>
  );
}
