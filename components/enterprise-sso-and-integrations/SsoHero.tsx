"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

export default function SsoHero() {
  return (
    <section className="w-full bg-[#DCEBE8] pt-[48px] pb-[72px]">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-[80px]">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_460px] gap-12 lg:gap-[80px] items-center">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="flex flex-col items-start max-w-[740px]"
          >
            {/* Breadcrumb */}
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-[8px] text-[15px] font-medium leading-[22.5px]"
            >
              <Link href="/" className="text-[#085651] hover:underline">
                Home
              </Link>
              <span aria-hidden="true" className="text-[#5FD6AE] opacity-60">
                /
              </span>
              <Link href="/enterprises" className="text-[#085651] hover:underline">
                Enterprise
              </Link>
              <span aria-hidden="true" className="text-[#3B4953] opacity-60">
                /
              </span>
              <span className="text-[#3B4953]">SSO &amp; Integrations</span>
            </nav>

            {/* Heading 1 */}
            <h1 className="mt-[22px] text-5xl sm:text-6xl lg:text-[78px] font-bold leading-[1.03] lg:leading-[80px] tracking-[-1.8px] lg:tracking-[-2.34px] text-[#14202B]">
              SSO &amp; Integrations
            </h1>

            {/* Subtitle */}
            <p className="mt-[20px] text-lg sm:text-[22px] font-normal leading-[1.5] lg:leading-[33px] text-[#14202B]">
              Explore how enterprise sign-in and system connections can fit your
              organization’s identity, security and procurement workflows.
            </p>

            {/* Left-bordered Callout */}
            <div className="mt-[20px] border-l-[2.4px] border-[#0B6E69] pl-[20px] w-full">
              <p className="text-[18px] leading-[28px] text-[#14202B]">
                <strong className="font-bold">SSO means single sign-on.</strong>{" "}
                People use the company sign-in they already have, where it’s
                supported and set up.
              </p>
            </div>

            {/* Action Buttons */}
            <div className="mt-[30px] flex flex-wrap items-center gap-[12px]">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center min-h-[48px] px-[23px] rounded-[28px] bg-[#0B6E69] border-[0.8px] border-transparent text-white text-[16.3px] font-semibold leading-[22px] transition-colors duration-200 hover:bg-[#095a56]"
              >
                Discuss Integration Requirements
              </Link>

              <Link
                href="/procurement-teams"
                className="inline-flex items-center justify-center min-h-[48px] px-[23px] rounded-[28px] border-[0.8px] border-[#6F8A85] text-[#14202B] text-[16.3px] font-semibold leading-[22px] transition-colors duration-200 hover:border-[#0B6E69] hover:text-[#085651]"
              >
                Explore Enterprise Procurement
              </Link>
            </div>

            {/* Note */}
            <p className="mt-[26px] text-[16.5px] font-normal leading-[26px] text-[#3B4953]">
              Supported protocols, providers and connectors must be confirmed
              for the applicable product and agreement.
            </p>
          </motion.div>

          {/* Right Column: Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, delay: 0.08, ease: "easeOut" }}
            className="relative w-full max-w-[460px] h-[340px] sm:h-[440px] lg:h-[560px] rounded-[28px] overflow-hidden"
          >
            <Image
              src="/images/enterprise-sso-and-integrations/hero-sso-tablet.webp"
              alt="A man using a tablet beside a row of screens"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 460px"
              className="object-cover"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
