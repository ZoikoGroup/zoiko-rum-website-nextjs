"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

const STEPS = [
  {
    title: "Define the decision",
    description: "Name the decision you face and who will make it.",
  },
  {
    title: "Explore expertise",
    description:
      "Use the questions above to find the closest topic, then look at firms.",
  },
  {
    title: "Assess the evidence",
    description:
      "Compare experience, method and what any verification check covers.",
  },
  {
    title: "Choose your next step",
    description:
      "Post a requirement, keep looking, or stop. Nothing commits you.",
  },
];

const NEXT_STEP_ACTIONS = [
  {
    prompt: "I want to explore expertise",
    cta: "Browse Firms",
    href: "/marketplace",
  },
  {
    prompt: "I want to describe a requirement",
    cta: "Post a Requirement",
    href: "/marketplace/post-requirement",
  },
  {
    prompt: "I want to return to a search",
    cta: "Saved Searches",
    href: "/signin",
  },
  {
    prompt: "I’m still unsure",
    cta: "Read the topic questions",
    href: "#topic-questions",
  },
];

export default function StrategyDecisionSteps() {
  return (
    <section className="w-full bg-white py-16 lg:py-[96px]">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-[80px]">
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="text-3xl sm:text-[44px] font-bold leading-[1.12] lg:leading-[49px] tracking-[-0.968px] text-[#14202B]"
        >
          From a decision to a next step
        </motion.h2>

        {/* 4 Steps Row */}
        <ol className="mt-[44px] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[32px]">
          {STEPS.map((step, idx) => (
            <motion.li
              key={step.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.05, ease: "easeOut" }}
              className="border-t-[1.6px] border-[#0B6E69] pt-[20px]"
            >
              <h3 className="pt-[5px] text-[21px] font-bold leading-[28px] tracking-[-0.21px] text-[#14202B]">
                {step.title}
              </h3>
              <p className="mt-[6px] text-[16.5px] font-normal leading-[26px] text-[#4B5763]">
                {step.description}
              </p>
            </motion.li>
          ))}
        </ol>

        {/* Action Strip */}
        <div className="mt-[56px] bg-[#DCEBE8] rounded-[20px] overflow-hidden grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {NEXT_STEP_ACTIONS.map((action, idx) => (
            <Link
              key={action.cta}
              href={action.href}
              className={`group flex flex-col justify-between min-h-[111.5px] p-[24px] transition-colors duration-200 hover:bg-[#D2E5E1] ${
                idx > 0
                  ? "border-t-[0.8px] lg:border-t-0 lg:border-l-[0.8px] border-[#C2D8D3]"
                  : ""
              } ${idx === 1 ? "sm:border-t-0 sm:border-l-[0.8px]" : ""} ${
                idx === 3 ? "sm:border-l-[0.8px]" : ""
              }`}
            >
              <span className="text-[16px] font-normal leading-[24px] text-[#14202B]">
                {action.prompt}
              </span>

              <span className="mt-3 inline-flex items-center gap-[9px] text-[17px] font-semibold leading-[25.5px] text-[#085651]">
                <span>{action.cta}</span>
                <Image
                  src="/images/strategy-and-consulting/arrow-right-teal.svg"
                  alt=""
                  width={14}
                  height={14}
                  className="w-[14px] h-[14px] shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
