"use client";

import React from "react";
import { motion } from "framer-motion";

export default function ProfessionalTiersFramework() {
  const standardCards = [
    {
      position: "Position 1",
      label: "[Tier label]",
      meaning: "[Approved one-line meaning]",
      appliesTo: "Applies to: Individual or firm",
      criterionGroups: "Criterion groups: [Configured groups]",
      benefits: "Benefits: [Approved, with qualifiers]",
    },
    {
      position: "Position 2",
      label: "[Tier label]",
      meaning: "[Approved one-line meaning]",
      appliesTo: "Applies to: Individual or firm",
      criterionGroups: "Criterion groups: [Configured groups]",
      benefits: "Benefits: [Approved, with qualifiers]",
    },
    {
      position: "Position 3",
      label: "[Tier label]",
      meaning: "[Approved one-line meaning]",
      appliesTo: "Applies to: Individual or firm",
      criterionGroups: "Criterion groups: [Configured groups]",
      benefits: "Benefits: [Approved, with qualifiers]",
    },
  ];

  return (
    <section
      id="tier-framework"
      className="scroll-mt-24 w-full bg-[#F3F4F0] text-[#10212B] px-6 sm:px-10 lg:px-20 py-20 md:py-24"
    >
      <div className="max-w-[1136px] w-full mx-auto">
        {/* Eyebrow */}
        <div className="flex items-center gap-2.5 mb-3.5">
          <span className="w-5 h-[2px] bg-[#0B6657]" />
          <span className="text-sm font-semibold tracking-wide text-[#0B6657]">
            Tier framework
          </span>
        </div>

        {/* Heading & Subtitle */}
        <div className="mb-9 max-w-[1136px]">
          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-bold leading-[1.09] tracking-tight text-[#10212B] mb-3.5 max-w-[959px]">
            Each tier says what it means, and what it doesn’t.
          </h2>
          <p className="text-[#56636B] text-base md:text-[18px] leading-[1.5] max-w-[580px]">
            Every tier card carries its approved meaning, the entity it applies
            to, the criterion groups behind it, and its benefits and
            limitations.
          </p>
        </div>

        {/* 4 Cards: First 3 are white solid cards (280px), 4th is dashed transparent card (236px) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[280px_280px_280px_236px] gap-5 items-start justify-between">
          {standardCards.map((card, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: idx * 0.06 }}
              className="w-full bg-white rounded-[16px] border border-[#E1E3DD] p-[22px] shadow-sm hover:shadow-md transition-shadow duration-200"
            >
              <span className="block text-[13px] text-[#56636B] leading-none mb-2">
                {card.position}
              </span>
              <h3 className="text-[20px] font-bold text-[#10212B] leading-[1.3] mb-2">
                {card.label}
              </h3>
              <p className="text-[13px] text-[#10212B] leading-[1.4] mb-3.5">
                {card.meaning}
              </p>

              <div className="pt-3.5 border-t border-[#ECEDE8] flex flex-col gap-1 text-[13px] text-[#56636B]">
                <span>{card.appliesTo}</span>
                <span className="leading-snug">{card.criterionGroups}</span>
                <span>{card.benefits}</span>
              </div>
            </motion.div>
          ))}

          {/* 4th Card: Position …N (Dashed border, transparent background, narrower) */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35, delay: 0.2 }}
            className="w-full bg-transparent rounded-[16px] border border-dashed border-[#CDD3CC] p-[22px] flex flex-col justify-start"
          >
            <span className="block text-[13px] text-[#56636B] leading-none mb-2">
              Position …N
            </span>
            <h3 className="text-[20px] font-bold text-[#10212B] leading-[1.3] mb-3 max-w-[190px]">
              [As many tiers as the program defines]
            </h3>
            <p className="text-[13px] text-[#56636B] leading-[1.5]">
              The rail and cards render only the tiers in the Tier Registry.
              Highest-tier wording focuses on maintaining standing.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
