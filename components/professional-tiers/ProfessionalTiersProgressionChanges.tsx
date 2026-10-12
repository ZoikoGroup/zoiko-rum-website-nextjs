"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

interface PanelState {
  label: string;
  description: string;
}

const PANEL_STATES: PanelState[] = [
  {
    label: "Eligible now",
    description: "“Ready for evaluation.” No promise of assignment.",
  },
  {
    label: "Requirements remaining",
    description: "Unmet or pending criteria, each with a next action.",
  },
  {
    label: "Waiting on review",
    description: "Names the reviewing domain. No invented timing.",
  },
  {
    label: "Evidence stale",
    description: "Links to renew at the source.",
  },
  {
    label: "Not applicable",
    description: "Shows the reason, never a locked or punitive state.",
  },
  {
    label: "Highest tier",
    description: "Focuses on maintaining current standing.",
  },
];

export default function ProfessionalTiersProgressionChanges() {
  return (
    <section className="w-full bg-[#F3F4F0] text-[#10212B] px-6 sm:px-10 lg:px-20 py-20 md:py-28">
      <div className="max-w-[1136px] w-full mx-auto">
        {/* Eyebrow */}
        <div className="flex items-center gap-2.5 mb-3.5">
          <span className="w-5 h-[2px] bg-[#0B6657]" />
          <span className="text-sm font-semibold tracking-wide text-[#0B6657]">
            Progression & changes
          </span>
        </div>

        {/* Heading & Subtitle */}
        <div className="mb-10 max-w-[820px]">
          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-bold leading-[1.09] tracking-tight text-[#10212B] mb-3.5">
            Clear about what changed, and who changed it.
          </h2>
          <p className="text-[#56636B] text-base md:text-[18px] leading-[1.5] max-w-[640px]">
            Your evidence changing and the policy changing are shown as different
            things. Moving down is explained neutrally, with a path forward.
          </p>
        </div>

        {/* Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Panel States Card */}
          <motion.div
            initial={{ opacity: 0, x: -15 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-6 bg-white rounded-[16px] border border-[#E1E3DD] overflow-hidden shadow-sm"
          >
            <div className="px-5 py-4 border-b border-[#E1E3DD]">
              <h3 className="text-base font-bold text-[#10212B]">
                Next-tier panel states
              </h3>
            </div>
            <div className="divide-y divide-[#E7E9E4]">
              {PANEL_STATES.map((state, idx) => (
                <div
                  key={idx}
                  className="px-5 py-3.5 flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-4"
                >
                  <span className="text-[12.5px] font-semibold text-[#56636B] sm:w-[150px] shrink-0">
                    {state.label}
                  </span>
                  <span className="text-[14.5px] text-[#10212B] leading-snug">
                    {state.description}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Visual Preview Card */}
          <motion.div
            initial={{ opacity: 0, x: 15 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="lg:col-span-6 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[607px] rounded-[16px] overflow-hidden border border-[#E1E3DD] shadow-md bg-white">
              <Image
                src="/images/professional-tiers/progression-changes-card.png"
                alt="Progression timeline and evaluation changes log"
                width={1214}
                height={924}
                className="w-full h-auto object-cover rounded-[16px]"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
