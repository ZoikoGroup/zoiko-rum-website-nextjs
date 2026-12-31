"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";

const HERO_WORKFLOW = [
  {
    title: "Request",
    description: "Someone asks for a decision on a specific version.",
  },
  {
    title: "Authority check",
    description: "Is this person allowed to decide it?",
  },
  {
    title: "Review",
    description: "The evidence is checked against the agreed terms.",
  },
  {
    title: "Recorded decision",
    description: "The outcome and the reason are written down.",
  },
];

export default function ApprovalsHero() {
  return (
    <section className="w-full bg-[#0F1D26] text-white pt-[44px] pb-[64px]">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-[80px]">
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
          <Link href="/contracts-and-controls" className="hover:underline">
            Contracts &amp; Controls
          </Link>
          <span aria-hidden="true" className="opacity-60">
            /
          </span>
          <span>Approvals &amp; Authority</span>
        </nav>

        {/* Split Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="mt-[30px] grid grid-cols-1 lg:grid-cols-[1fr_620px] gap-8 lg:gap-[60px] items-start"
        >
          <h1 className="text-5xl sm:text-6xl lg:text-[84px] font-bold leading-[1.02] lg:leading-[84px] tracking-[-2px] lg:tracking-[-2.52px] text-white">
            Approvals &amp; Authority
          </h1>

          <div className="flex flex-col items-start">
            <p className="text-[20px] sm:text-[23px] font-medium leading-[1.45] lg:leading-[34px] text-white">
              Understand who may authorize engagement decisions, what they are
              approving, and how those decisions should be recorded.
            </p>

            <p className="mt-[14px] text-[17.5px] font-normal leading-[28px] text-[#C6D4D1]">
              Clear responsibilities help buyers and independent professionals
              review contracts, scope, deliverables and changes against agreed
              terms.
            </p>

            <div className="mt-[24px] flex flex-wrap items-center gap-[12px]">
              <Link
                href="/marketplace"
                className="inline-flex items-center justify-center min-h-[48px] px-[23px] rounded-[28px] bg-[#5FD6AE] border-[0.8px] border-transparent text-[#06261F] text-[16.3px] font-semibold leading-[22px] transition-colors duration-200 hover:bg-[#4ec89f]"
              >
                Find Professionals
              </Link>

              <Link
                href="#how-approvals-work"
                className="inline-flex items-center justify-center min-h-[48px] px-[23px] rounded-[28px] border-[0.8px] border-white/40 text-white text-[16.3px] font-semibold leading-[22px] transition-colors duration-200 hover:bg-white/10"
              >
                How Approvals Work
              </Link>
            </div>
          </div>
        </motion.div>

        {/* Bottom 4-step Workflow Bar */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.08, ease: "easeOut" }}
          className="mt-[52px] bg-[#1B2D37] border-[0.8px] border-white/[0.12] rounded-[26px] px-7 sm:px-[34px] pt-[50px] pb-[34px]"
        >
          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0">
            {HERO_WORKFLOW.map((step, idx) => {
              const isLast = idx === HERO_WORKFLOW.length - 1;
              return (
                <li
                  key={step.title}
                  className="relative pt-[62px] lg:pr-[28px]"
                >
                  <span
                    aria-hidden="true"
                    className="absolute left-0 top-0 w-[44px] h-[44px] rounded-[22px] bg-[#5FD6AE]"
                  />
                  {!isLast && (
                    <span
                      aria-hidden="true"
                      className="hidden lg:block absolute left-[44px] right-0 top-[21px] h-[2px] bg-[#5FD6AE]/45"
                    />
                  )}

                  <h2 className="text-[21px] font-bold leading-[28px] text-white">
                    {step.title}
                  </h2>
                  <p className="mt-[4px] text-[16.5px] font-normal leading-[25px] text-[#C6D4D1]">
                    {step.description}
                  </p>
                </li>
              );
            })}
          </ol>
        </motion.div>
      </div>
    </section>
  );
}
