"use client";

import React from "react";
import { motion } from "framer-motion";

interface CriterionGroup {
  title: string;
  primary: string;
  footnote: string;
}

const CRITERION_GROUPS: CriterionGroup[] = [
  {
    title: "Verification",
    primary: "Identity, credential, eligibility and standing checks.",
    footnote: "Read from Trust & Verification, which stays authoritative.",
  },
  {
    title: "Professional record",
    primary: "Permitted completed-engagement and delivery- history evidence.",
    footnote: "Real, contextual and privacy-safe. No invented success score.",
  },
  {
    title: "Marketplace readiness",
    primary: "Approved profile and service readiness requirements.",
    footnote: "Operational readiness isn’t a measure of quality.",
  },
  {
    title: "Program standards",
    primary: "Approved marketplace or tier-program requirements.",
    footnote: "Policy version and owner always shown.",
  },
  {
    title: "Context and eligibility",
    primary: "Category or market-specific applicability.",
    footnote: "A tier never overrides service or jurisdiction eligibility.",
  },
  {
    title: "Commercial or plan",
    primary: "Only if the program intentionally includes it.",
    footnote: "Labeled as commercial. Payment never buys trust standing.",
  },
];

export default function ProfessionalTiersWhatContributes() {
  return (
    <section className="w-full bg-white border-y border-[#E1E3DD] text-[#10212B] px-6 sm:px-10 lg:px-20 py-20 md:py-28">
      <div className="max-w-[1136px] w-full mx-auto">
        {/* Eyebrow */}
        <div className="flex items-center gap-2.5 mb-3.5">
          <span className="w-5 h-[2px] bg-[#0B6657]" />
          <span className="text-sm font-semibold tracking-wide text-[#0B6657]">
            What contributes to tier status
          </span>
        </div>

        {/* Heading & Subtitle */}
        <div className="mb-10 max-w-[820px]">
          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-bold leading-[1.09] tracking-tight text-[#10212B] mb-3.5">
            Criterion groups, never a single mystery score.
          </h2>
          <p className="text-[#56636B] text-base md:text-[18px] leading-[1.5] max-w-[640px]">
            Only the groups configured for the active program appear. Each one
            names its source and its limits.
          </p>
        </div>

        {/* 6 Cards 3-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {CRITERION_GROUPS.map((group, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: idx * 0.06 }}
              className="flex flex-col justify-between bg-white rounded-[16px] border border-[#E1E3DD] p-[22px] min-h-[178px] shadow-sm hover:shadow-md transition-shadow duration-200"
            >
              <div>
                <h3 className="text-[18px] font-bold text-[#10212B] leading-[1.3] mb-2">
                  {group.title}
                </h3>
                <p className="text-[13px] text-[#10212B] leading-[1.5] mb-4">
                  {group.primary}
                </p>
              </div>

              <div className="pt-3 border-t border-[#ECEDE8]">
                <p className="text-[13px] text-[#56636B] leading-[1.5]">
                  {group.footnote}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
