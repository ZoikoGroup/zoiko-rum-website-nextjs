"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";

const OPERATING_ENTITIES = [
  {
    name: "Zoikorum™",
    role: "The marketplace",
  },
  {
    name: "Zoiko Tech Inc.",
    role: "The company that operates it",
  },
  {
    name: "Zoiko Group",
    role: "The group Zoiko Tech Inc. belongs to",
  },
];

export default function LeadershipHero() {
  return (
    <section className="w-full pt-12 lg:pt-[64px] pb-16 lg:pb-[96px]">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-[80px]">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_440px] gap-12 lg:gap-[88px] items-end">
          {/* Left Column: Copy & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="flex flex-col items-start max-w-[752px]"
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
              <Link href="/about-us" className="text-[#085651] hover:underline">
                Company
              </Link>
              <span aria-hidden="true" className="text-[#4B5763] opacity-60">
                /
              </span>
              <span className="text-[#4B5763]">Leadership</span>
            </nav>

            {/* Heading 1 */}
            <h1 className="mt-[26px] text-6xl sm:text-7xl lg:text-[112px] font-bold leading-[1] tracking-[-2.4px] lg:tracking-[-3.36px] text-[#14202B]">
              Leadership
            </h1>

            {/* Subtitle */}
            <p className="mt-[22px] text-xl sm:text-[26px] font-medium leading-[1.42] lg:leading-[37px] text-[#14202B]">
              Learn about the company behind ZoikoRum’s professional-services
              marketplace.
            </p>

            {/* Body Description */}
            <p className="mt-[14px] text-[18px] font-normal leading-[29px] text-[#4B5763]">
              ZoikoRum is a global marketplace for governed professional
              services, built to connect people and organizations with vetted
              professionals and support clearer, more accountable engagements.
            </p>

            {/* Action Buttons */}
            <div className="mt-[30px] flex flex-wrap items-center gap-[12px]">
              <Link
                href="/enterprises"
                className="inline-flex items-center justify-center min-h-[48px] px-[23px] rounded-[28px] bg-[#0B6E69] border-[0.8px] border-transparent text-white text-[16.3px] font-semibold leading-[22px] transition-colors duration-200 hover:bg-[#095a56]"
              >
                Enterprise Access
              </Link>

              <Link
                href="/about-us"
                className="inline-flex items-center justify-center min-h-[48px] px-[23px] rounded-[28px] border-[0.8px] border-[#C6CCC7] text-[#14202B] text-[16.3px] font-semibold leading-[22px] transition-colors duration-200 hover:border-[#0B6E69] hover:text-[#085651]"
              >
                About ZoikoRum
              </Link>
            </div>
          </motion.div>

          {/* Right Column: Operating Entities Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, delay: 0.08, ease: "easeOut" }}
            className="bg-[#0B6E69] rounded-[28px] px-[38px] pt-[34px] pb-[18px] w-full max-w-[440px]"
          >
            <p className="text-[16.5px] font-semibold leading-[25px] text-[#D5F3E9]">
              Who operates ZoikoRum
            </p>

            <dl className="mt-[14px]">
              {OPERATING_ENTITIES.map((entity) => (
                <div
                  key={entity.name}
                  className="border-t-[0.8px] border-white/35 py-[20px]"
                >
                  <dt className="text-[28px] font-bold leading-[35px] text-white">
                    {entity.name}
                  </dt>
                  <dd className="mt-[2px] text-[17px] font-normal leading-[26px] text-[#E3F6EF]">
                    {entity.role}
                  </dd>
                </div>
              ))}
            </dl>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
