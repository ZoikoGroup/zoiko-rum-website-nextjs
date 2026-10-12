"use client";

import React from "react";
import { motion } from "framer-motion";

interface BoundaryItem {
  title: string;
  description: string;
}

const BOUNDARY_ITEMS: BoundaryItem[] = [
  {
    title: "Tier ≠ verification",
    description:
      "Verification names what was checked. Tiers may use those facts but never merge them into a trust score.",
  },
  {
    title: "Firms and individuals are separate",
    description:
      "A firm’s tier doesn’t pass to its professionals, and individual activity doesn’t roll up unless the program defines it.",
  },
  {
    title: "No hidden ranking",
    description:
      "Any effect on search is documented in Search policy. Eligibility and verification constraints always come first.",
  },
  {
    title: "No pay-to-win",
    description:
      "Paid plans are disclosed separately on Pricing and never imply earned standing.",
  },
];

export default function ProfessionalTiersBoundaries() {
  return (
    <section className="w-full bg-[#F3F4F0] text-[#10212B] px-6 sm:px-10 lg:px-20 py-20 md:py-28">
      <div className="max-w-[1136px] w-full mx-auto">
        {/* Eyebrow */}
        <div className="flex items-center gap-2.5 mb-3.5">
          <span className="w-5 h-[2px] bg-[#0B6657]" />
          <span className="text-sm font-semibold tracking-wide text-[#0B6657]">
            Boundaries
          </span>
        </div>

        {/* Heading & Subtitle */}
        <div className="mb-10 max-w-[820px]">
          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-bold leading-[1.09] tracking-tight text-[#10212B] mb-3.5">
            What tiers never do.
          </h2>
          <p className="text-[#56636B] text-base md:text-[18px] leading-[1.5] max-w-[640px]">
            Tiers sit beside verification, ranking and pricing, without replacing
            any of them.
          </p>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {BOUNDARY_ITEMS.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: idx * 0.08 }}
              className="bg-white rounded-[16px] border border-[#E1E3DD] p-[22px] min-h-[186px] flex flex-col justify-start shadow-sm hover:shadow-md transition-shadow duration-200"
            >
              <h3 className="text-[18px] font-bold text-[#10212B] leading-[1.3] mb-2.5">
                {item.title}
              </h3>
              <p className="text-[13px] text-[#56636B] leading-[1.5]">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
