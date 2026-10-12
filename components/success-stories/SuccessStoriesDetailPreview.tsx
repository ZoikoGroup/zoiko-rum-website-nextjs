"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";

interface StoryStep {
  number: string;
  title: string;
  description: string;
}

const STORY_STEPS: StoryStep[] = [
  {
    number: "01",
    title: "At a glance",
    description: "challenge, model, professional, evidence status",
  },
  {
    number: "02",
    title: "The challenge",
    description: "need and constraints, confidential details removed",
  },
  {
    number: "03",
    title: "The engagement",
    description: "why the expertise fit, scope, milestones",
  },
  {
    number: "04",
    title: "What was delivered",
    description: "deliverables and accepted milestones",
  },
  {
    number: "05",
    title: "Outcome",
    description: "results with source, period and limitations",
  },
  {
    number: "06",
    title: "Evidence & attribution",
    description: "claim-by-claim provenance",
  },
  {
    number: "07",
    title: "Participant perspective",
    description: "optional approved quote",
  },
  {
    number: "08",
    title: "Find similar expertise",
    description: "related services and professionals",
  },
  {
    number: "09",
    title: "Corrections & rights",
    description: "request a correction or raise a concern",
  },
];

export default function SuccessStoriesDetailPreview() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section className="w-full bg-[#F3F4F0] px-6 sm:px-10 lg:px-20 py-20 md:py-28">
      <div className="max-w-[1136px] w-full mx-auto flex flex-col items-start">
        {/* Eyebrow */}
        <div className="inline-flex items-center gap-2 mb-4">
          <span className="w-5 h-[2px] bg-[#0B6657] rounded-full" />
          <span className="text-sm font-semibold tracking-wide text-[#0B6657]">
            Inside a story
          </span>
        </div>

        {/* Headline */}
        <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-bold leading-[1.15] tracking-tight text-[#10212B] mb-5">
          Challenge, engagement, delivery, outcome, and the evidence behind it.
        </h2>

        {/* Lede */}
        <p className="text-[#56636B] text-base md:text-[18px] leading-relaxed font-normal mb-12">
          Every story follows the same structure, so you can compare them fairly.
        </p>

        {/* Split Grid (div.split) */}
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Column: 9-Step Structure Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 bg-white border border-[#E1E3DD] rounded-2xl shadow-sm overflow-hidden"
          >
            <div className="divide-y divide-[#DADDD6]">
              {STORY_STEPS.map((step, idx) => {
                const isHovered = hoveredIndex === idx;
                return (
                  <div
                    key={step.number}
                    onMouseEnter={() => setHoveredIndex(idx)}
                    onMouseLeave={() => setHoveredIndex(null)}
                    className={`flex items-start gap-3.5 px-5 py-3 transition-colors cursor-default ${
                      isHovered ? "bg-[#F7F8F5]" : "bg-transparent"
                    }`}
                  >
                    <span className="text-xs sm:text-[13px] font-mono text-[#56636B] pt-0.5 select-none font-medium">
                      {step.number}
                    </span>
                    <div className="flex-1 min-w-0">
                      <span className="text-xs sm:text-[14px] font-bold text-[#10212B] mr-1.5">
                        {step.title}
                      </span>
                      <span className="text-xs sm:text-[13px] text-[#56636B] leading-relaxed">
                        · {step.description}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Right Column: Visual Preview Card */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-7 flex justify-center"
          >
            <div className="relative w-full rounded-[20px] overflow-hidden border border-[#E1E3DD] shadow-sm bg-white hover:shadow-md transition-shadow">
              <Image
                src="/images/success-stories/story-detail-preview.png"
                alt="Story detail structure and evidence verification interface"
                width={1334}
                height={1158}
                className="w-full h-auto object-cover"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
