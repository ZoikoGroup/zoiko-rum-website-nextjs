"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

interface ComparisonRow {
  doText: string;
  dontText: string;
}

const COMPARISONS: ComparisonRow[] = [
  {
    doText: "Use tier alongside expertise, verification, evidence, fit and eligibility",
    dontText: "Assume a higher tier guarantees a better outcome",
  },
  {
    doText: "Open the tier definition and the trust facts behind it",
    dontText: "Treat a tier as a license or universal credential",
  },
  {
    doText: "Check jurisdiction and service eligibility where it matters",
    dontText: "Assume a tier makes a regulated service portable",
  },
  {
    doText: "Assess the proposal and scope for your engagement",
    dontText: "Leave final selection to a tier or to AI",
  },
];

export default function ProfessionalTiersBuyers() {
  return (
    <section className="w-full bg-[#0E2430] text-white px-6 sm:px-10 lg:px-20 py-20 md:py-28 overflow-hidden">
      <div className="max-w-[1136px] w-full mx-auto">
        {/* Eyebrow */}
        <div className="flex items-center gap-2.5 mb-3.5">
          <span className="w-5 h-[2px] bg-[#63D6A6]" />
          <span className="text-sm font-semibold tracking-wide text-[#63D6A6]">
            What buyers should understand
          </span>
        </div>

        {/* Heading & Subtitle */}
        <div className="mb-12 max-w-[860px]">
          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-bold leading-[1.09] tracking-tight text-white mb-3.5">
            A tier is one contextual signal, not a guarantee.
          </h2>
          <p className="text-[#C6D2D7] text-base md:text-[18px] leading-[1.5] max-w-[700px]">
            Use tier as one contextual signal, not a guarantee of fit, quality,
            licensing or service eligibility. Verification is separate and
            always shows exactly what was checked.
          </p>
        </div>

        {/* Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Do vs Don't Table */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-7 bg-white text-[#10212B] rounded-[20px] overflow-hidden shadow-xl"
          >
            {/* Table Header */}
            <div className="grid grid-cols-2">
              <div className="bg-[#E3F1EA] px-5 py-4">
                <span className="text-base font-bold text-[#10212B]">Do</span>
              </div>
              <div className="bg-[#FBF1EC] px-5 py-4">
                <span className="text-base font-bold text-[#10212B]">Don’t</span>
              </div>
            </div>

            {/* Comparison Rows */}
            <div className="divide-y divide-[#ECEDE8]">
              {COMPARISONS.map((comp, idx) => (
                <div key={idx} className="grid grid-cols-2">
                  <div className="px-5 py-3.5 border-r border-[#ECEDE8]">
                    <p className="text-[14.5px] text-[#10212B] leading-relaxed">
                      {comp.doText}
                    </p>
                  </div>
                  <div className="px-5 py-3.5">
                    <p className="text-[14.5px] text-[#10212B] leading-relaxed">
                      {comp.dontText}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Profile Preview Card */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="lg:col-span-5 bg-white text-[#10212B] rounded-[20px] p-6 sm:p-7 shadow-xl flex flex-col justify-between"
          >
            <div>
              <span className="block text-[13px] text-[#56636B] mb-4">
                How a tier appears on a profile
              </span>

              {/* User Identity */}
              <div className="flex items-center gap-3.5 mb-5">
                <div className="relative w-[52px] h-[52px] rounded-full overflow-hidden bg-[#DFF2E8] shrink-0 border border-[#D0E5D9]">
                  <Image
                    src="/images/professional-tiers/buyer-profile-avatar.png"
                    alt="Jimmy Jostar profile preview"
                    width={104}
                    height={104}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h4 className="text-[18px] font-bold text-[#10212B] leading-tight">
                    Jimmy Jostar
                  </h4>
                  <span className="text-[13px] text-[#56636B]">
                    Individual professional · Remote
                  </span>
                </div>
              </div>

              {/* Verification Chips */}
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="px-3 py-1 rounded-full bg-[#DFF2E8] text-[#0A5E50] text-[12.5px] font-semibold leading-normal">
                  Identity verified
                </span>
                <span className="px-3 py-1 rounded-full bg-[#DFF2E8] text-[#0A5E50] text-[12.5px] font-semibold leading-normal">
                  Credential verified · CA
                </span>
                <span className="px-3 py-1 rounded-full bg-[#EDEFEA] text-[#3B4850] text-[12.5px] font-semibold leading-normal">
                  Insurance not provided
                </span>
              </div>

              {/* Tier Chip & Meaning Link */}
              <div className="pt-3.5 border-t border-[#ECEDE8] flex flex-wrap items-center gap-3">
                <span className="px-3 py-1 rounded-full bg-[#EDEFEA] text-[#3B4850] text-[12.5px] font-semibold leading-normal">
                  Tier: [Tier label]
                </span>
                <Link
                  href="#tier-framework"
                  className="text-[13px] font-semibold text-[#0B6657] hover:underline"
                >
                  What does this tier mean?
                </Link>
              </div>
            </div>

            {/* Footnote */}
            <p className="text-[13px] text-[#56636B] leading-normal mt-5 pt-3 border-t border-[#ECEDE8]/60">
              The tier sits near the trust summary, never larger than the
              professional’s name, and never replaces verification chips.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
