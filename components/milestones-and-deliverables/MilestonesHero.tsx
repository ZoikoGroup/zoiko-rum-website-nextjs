"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";

const WORKFLOW_STEPS = [
  {
    title: "Agreed criteria",
    description: "What the work has to meet",
  },
  {
    title: "Work submitted",
    description: "A specific version, with evidence",
  },
  {
    title: "Review",
    description: "Checked against each criterion",
  },
  {
    title: "Documented decision",
    description: "Who decided, when and why",
  },
];

export default function MilestonesHero() {
  return (
    <section className="w-full bg-[#F5F5F2] pt-[56px] pb-[88px]">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-[80px]">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_480px] gap-12 lg:gap-[72px] items-center">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="flex flex-col items-start"
          >
            {/* Breadcrumb */}
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-[8px] text-[15px] font-medium leading-[22.5px]"
            >
              <Link href="/" className="text-[#085651] hover:underline">
                Home
              </Link>
              <span aria-hidden="true" className="text-[#085651] opacity-60">
                /
              </span>
              <Link
                href="/contracts-and-controls"
                className="text-[#085651] hover:underline"
              >
                Contracts &amp; Controls
              </Link>
              <span aria-hidden="true" className="text-[#4B5763] opacity-60">
                /
              </span>
              <span className="text-[#4B5763]">Milestones &amp; Deliverables</span>
            </nav>

            {/* Heading 1 */}
            <h1 className="mt-[22px] text-5xl sm:text-6xl lg:text-[76px] font-bold leading-[1.03] lg:leading-[78px] tracking-[-1.8px] lg:tracking-[-2.28px] text-[#14202B]">
              Milestones &amp; Deliverables
            </h1>

            {/* Subtitle */}
            <p className="mt-[20px] max-w-[728px] text-lg sm:text-[22px] font-normal leading-[1.5] lg:leading-[33px] text-[#14202B]">
              Define what professional work should produce, how progress is
              reviewed, and when deliverables are ready for acceptance.
            </p>

            {/* Action Buttons */}
            <div className="mt-[30px] flex flex-wrap items-center gap-[12px]">
              <Link
                href="/marketplace"
                className="inline-flex items-center justify-center min-h-[48px] px-[23px] rounded-[28px] bg-[#0B6E69] border-[0.8px] border-transparent text-white text-[16.3px] font-semibold leading-[22px] transition-colors duration-200 hover:bg-[#095a56]"
              >
                Find Professionals
              </Link>

              <Link
                href="#how-milestones-work"
                className="inline-flex items-center justify-center min-h-[48px] px-[23px] rounded-[28px] border-[0.8px] border-[#C6CCC7] text-[#14202B] text-[16.3px] font-semibold leading-[22px] transition-colors duration-200 hover:border-[#0B6E69] hover:text-[#085651]"
              >
                How Milestones Work
              </Link>
            </div>

            {/* Infrastructure Note */}
            <div className="mt-[28px] pt-[20px] border-t-[0.8px] border-[#C6CCC7] max-w-[728px] w-full">
              <p className="text-[16.5px] font-normal leading-[26px] text-[#4B5763]">
                Independent professionals or firms deliver the work. Zoikorum
                provides marketplace and engagement infrastructure; available
                controls depend on agreed terms and supported features.
              </p>
            </div>
          </motion.div>

          {/* Right Column: Illustrative Workflow Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, delay: 0.08, ease: "easeOut" }}
            className="bg-[#0B6E69] rounded-[28px] px-[38px] pt-[36px] pb-[38px] w-full"
          >
            <p className="text-[16px] font-semibold leading-[24px] text-[#D5F3E9]">
              Illustrative workflow
            </p>

            <ol className="mt-[22px] flex flex-col">
              {WORKFLOW_STEPS.map((step, idx) => {
                const isLast = idx === WORKFLOW_STEPS.length - 1;
                return (
                  <li
                    key={step.title}
                    className={`relative pl-[70px] pt-[3px] ${
                      isLast ? "min-h-[52px]" : "min-h-[92px]"
                    }`}
                  >
                    {!isLast && (
                      <span
                        aria-hidden="true"
                        className="absolute left-[23px] top-[48px] bottom-0 w-[2px] bg-white/45"
                      />
                    )}

                    <span
                      aria-hidden="true"
                      className="absolute left-0 top-0 w-[48px] h-[48px] rounded-[24px] bg-white"
                    />

                    <h2 className="text-[21px] font-bold leading-[28px] text-white">
                      {step.title}
                    </h2>
                    <p className="text-[16.5px] font-normal leading-[25px] text-[#E3F6EF]">
                      {step.description}
                    </p>
                  </li>
                );
              })}
            </ol>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
