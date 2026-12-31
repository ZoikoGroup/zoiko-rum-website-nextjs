"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

export default function ReportingHero() {
  return (
    <section className="w-full bg-[#0F1D26] pt-12 lg:pt-[56px] pb-16 lg:pb-[80px]">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-[80px]">
        <div className="grid grid-cols-1 lg:grid-cols-[500px_1fr] gap-12 lg:gap-[80px] items-center">
          {/* Left Column: Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, delay: 0.08, ease: "easeOut" }}
            className="order-2 lg:order-1 relative w-full max-w-[500px] h-[340px] sm:h-[460px] lg:h-[580px] rounded-[28px] overflow-hidden"
          >
            <Image
              src="/images/enterprise-reporting-and-exports/hero-reporting-team.webp"
              alt="Two people comparing printed reports"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 500px"
              className="object-cover"
            />
          </motion.div>

          {/* Right Column: Copy & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="order-1 lg:order-2 flex flex-col items-start max-w-[700px]"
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
              <Link href="/enterprises" className="hover:underline">
                Enterprise
              </Link>
              <span aria-hidden="true" className="opacity-60">
                /
              </span>
              <span>Reporting &amp; Exports</span>
            </nav>

            {/* Heading 1 */}
            <h1 className="mt-[22px] text-5xl sm:text-6xl lg:text-[78px] font-bold leading-[1.03] lg:leading-[80px] tracking-[-1.8px] lg:tracking-[-2.34px] text-white">
              Reporting &amp; Exports
            </h1>

            {/* Subtitle */}
            <p className="mt-[20px] text-lg sm:text-[22px] font-medium leading-[1.5] lg:leading-[33px] text-white">
              Explore the reporting visibility, controlled data access and
              export requirements that matter to enterprise procurement teams.
            </p>

            {/* Secondary Description */}
            <p className="mt-[14px] text-[17.5px] font-normal leading-[28px] text-[#C6D4D1]">
              Understand common reporting questions, permissions and
              data-handling considerations before evaluating an enterprise
              solution.
            </p>

            {/* Action Buttons */}
            <div className="mt-[30px] flex flex-wrap items-center gap-[12px]">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center min-h-[48px] px-[23px] rounded-[28px] bg-[#5FD6AE] border-[0.8px] border-transparent text-[#06261F] text-[16.3px] font-semibold leading-[22px] transition-colors duration-200 hover:bg-[#4ec59d]"
              >
                Discuss Enterprise Reporting
              </Link>

              <Link
                href="/procurement-teams"
                className="inline-flex items-center justify-center min-h-[48px] px-[23px] rounded-[28px] border-[0.8px] border-white/40 text-white text-[16.3px] font-semibold leading-[22px] transition-colors duration-200 hover:border-white/75"
              >
                Explore Enterprise Procurement
              </Link>
            </div>

            {/* Scope Note */}
            <div className="mt-[26px] pt-[18px] border-t-[0.8px] border-white/[0.28] w-full">
              <p className="text-[16.5px] font-normal leading-[26px] text-[#C6D4D1]">
                Available reporting and export functions depend on approved
                product scope, permissions and contractual terms.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
