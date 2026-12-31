"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";

const UPDATE_PILLARS = [
  {
    title: "Change",
    description: "What is different?",
  },
  {
    title: "Impact",
    description: "Does it affect your integration?",
  },
  {
    title: "Action",
    description: "Do you need to do anything?",
  },
  {
    title: "Reference",
    description: "Where can you check the details?",
  },
];

export default function ChangelogHero() {
  return (
    <section className="w-full bg-[#0F1D26] pt-11 lg:pt-[44px] pb-16 lg:pb-[68px]">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-[80px]">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_420px] gap-12 lg:gap-[88px] items-center">
          {/* Left Column: Copy & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="flex flex-col items-start max-w-[772px]"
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
              <Link href="/developers" className="hover:underline">
                Developers
              </Link>
              <span aria-hidden="true" className="opacity-60">
                /
              </span>
              <span>Changelog</span>
            </nav>

            {/* Heading 1 */}
            <h1 className="mt-[20px] text-5xl sm:text-6xl lg:text-[84px] font-bold leading-[1.05] lg:leading-[88px] tracking-[-2px] lg:tracking-[-2.52px] text-white">
              Changelog
            </h1>

            {/* Subtitle */}
            <p className="mt-[16px] text-lg sm:text-[22px] font-medium leading-[1.5] lg:leading-[33px] text-white">
              Review published ZoikoRum developer updates, including what
              changed, which integration surfaces may be affected, and whether
              action is required.
            </p>

            {/* Secondary Description */}
            <p className="mt-[12px] text-[17.5px] font-normal leading-[28px] text-[#C6D4D1]">
              Find relevant release notes and follow linked documentation or
              migration guidance to keep your integration current.
            </p>

            {/* Action Buttons */}
            <div className="mt-[30px] flex flex-wrap items-center gap-[12px]">
              <Link
                href="/api-documentation"
                className="inline-flex items-center justify-center min-h-[48px] px-[23px] rounded-[28px] bg-[#5FD6AE] border-[0.8px] border-transparent text-[#06261F] text-[16.3px] font-semibold leading-[22px] transition-colors duration-200 hover:bg-[#4ec59d]"
              >
                View API Documentation
              </Link>

              <a
                href="#developer-updates"
                className="inline-flex items-center justify-center min-h-[48px] px-[23px] rounded-[28px] border-[0.8px] border-white/40 text-white text-[16.3px] font-semibold leading-[22px] transition-colors duration-200 hover:border-white/75"
              >
                Browse Updates
              </a>
            </div>
          </motion.div>

          {/* Right Column: What each update tells you timeline */}
          <motion.ol
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08, ease: "easeOut" }}
            aria-label="What each update tells you"
            className="border-l-[1.6px] border-[#5FD6AE]/50 flex flex-col"
          >
            {UPDATE_PILLARS.map((item) => (
              <li key={item.title} className="relative pl-[34px] py-[14px]">
                <span
                  aria-hidden="true"
                  className="absolute left-[-9px] top-[23px] size-[16px] rounded-[8px] bg-[#5FD6AE]"
                />
                <p className="text-[26px] font-bold leading-[33px] text-white">
                  {item.title}
                </p>
                <p className="text-[17px] font-normal leading-[26px] text-[#C6D4D1]">
                  {item.description}
                </p>
              </li>
            ))}
          </motion.ol>
        </div>
      </div>
    </section>
  );
}
