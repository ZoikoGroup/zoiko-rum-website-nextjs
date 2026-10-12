"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

interface CorrectionStep {
  step: number;
  title: string;
  description: string;
}

const CORRECTION_STEPS: CorrectionStep[] = [
  {
    step: 1,
    title: "Report the issue",
    description: "The affected tier, criterion and source are preselected.",
  },
  {
    step: 2,
    title: "Choose the type",
    description:
      "Incorrect data, evaluation looks wrong, or context changed.",
  },
  {
    step: 3,
    title: "Explain",
    description: "Short context, handled privately.",
  },
  {
    step: 4,
    title: "Acknowledged",
    description:
      "You get a case reference and status, with no invented timeline.",
  },
  {
    step: 5,
    title: "Resolved",
    description: "The outcome and reason are recorded permanently.",
  },
  {
    step: 6,
    title: "Re-evaluated",
    description: "Your tier refreshes only if authoritative data changed.",
  },
];

export default function ProfessionalTiersFairnessAI() {
  return (
    <section className="w-full bg-white border-y border-[#E1E3DD] text-[#10212B] px-6 sm:px-10 lg:px-20 py-20 md:py-28">
      <div className="max-w-[1136px] w-full mx-auto">
        {/* Eyebrow */}
        <div className="flex items-center gap-2.5 mb-3.5">
          <span className="w-5 h-[2px] bg-[#0B6657]" />
          <span className="text-sm font-semibold tracking-wide text-[#0B6657]">
            Fairness, corrections & responsible AI
          </span>
        </div>

        {/* Heading & Subtitle */}
        <div className="mb-10 max-w-[820px]">
          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-bold leading-[1.09] tracking-tight text-[#10212B] mb-3.5">
            If something looks wrong, there’s a clear way to fix it.
          </h2>
          <p className="text-[#56636B] text-base md:text-[18px] leading-[1.5] max-w-[640px]">
            Corrections go to the system that owns the data. Your tier changes
            only when that data or decision changes.
          </p>
        </div>

        {/* 6 Step Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-8">
          {CORRECTION_STEPS.map((step, idx) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              className="bg-white rounded-[16px] border border-[#E1E3DD] p-5 flex flex-col justify-start min-h-[162px] shadow-sm hover:shadow-md transition-shadow duration-200"
            >
              <div className="w-8 h-8 rounded-full border border-[#CDD3CC] bg-white flex items-center justify-center font-semibold text-[13px] text-[#10212B] mb-2.5">
                {step.step}
              </div>
              <h3 className="text-base font-bold text-[#10212B] leading-snug mb-1.5">
                {step.title}
              </h3>
              <p className="text-[13px] text-[#56636B] leading-[1.5]">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Responsible AI Guidelines (2 Cards) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Card 1: AI May */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35, delay: 0.1 }}
            className="bg-white rounded-[16px] border border-[#E1E3DD] p-6 shadow-sm hover:shadow-md transition-shadow duration-200"
          >
            <div className="flex items-center gap-2.5 mb-3">
              <div className="w-[18px] h-[18px] flex items-center justify-center">
                <Image
                  src="/images/professional-tiers/check-icon.svg"
                  alt="AI may check icon"
                  width={14}
                  height={11}
                  className="w-[14px] h-[11px]"
                />
              </div>
              <span className="text-base font-bold text-[#10212B]">AI may</span>
            </div>
            <p className="text-[14.5px] text-[#10212B] leading-[1.55]">
              Explain your tier in plain language, summarize criteria and changes,
              and help draft a support message. AI explanations are labeled and
              link to the underlying criteria.
            </p>
          </motion.div>

          {/* Card 2: AI Never */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35, delay: 0.15 }}
            className="bg-[#FBF7F1] rounded-[16px] border border-[#EEDFC9] p-6 shadow-sm hover:shadow-md transition-shadow duration-200"
          >
            <div className="flex items-center gap-2.5 mb-3">
              <div className="w-[18px] h-[18px] flex items-center justify-center">
                <Image
                  src="/images/professional-tiers/x-icon.svg"
                  alt="AI never cross icon"
                  width={12}
                  height={12}
                  className="w-[12px] h-[12px]"
                />
              </div>
              <span className="text-base font-bold text-[#10212B]">AI never</span>
            </div>
            <p className="text-[14.5px] text-[#10212B] leading-[1.55]">
              Assigns or downgrades a tier, sets criteria, verifies credentials,
              decides eligibility, infers quality or decides a review.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
