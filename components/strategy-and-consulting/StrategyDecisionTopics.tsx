"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

interface DecisionTopic {
  category: string;
  question: string;
  summary: string;
  examples: string[];
  receives: string;
  note: string;
}

const DECISION_TOPICS: DecisionTopic[] = [
  {
    category: "Business strategy",
    question: "Where should we focus?",
    summary: "Define direction, priorities or business model options.",
    examples: [
      "Strategic planning",
      "Business-model assessment",
      "Portfolio prioritization",
    ],
    receives:
      "Decision criteria, an options analysis or a strategic roadmap.",
    note: "It doesn’t replace board approval or investment advice.",
  },
  {
    category: "Market and growth strategy",
    question: "Which market or customer comes next?",
    summary: "Understand markets, customer segments or growth choices.",
    examples: [
      "Market assessment",
      "Segmentation",
      "Positioning review",
      "Expansion options",
    ],
    receives:
      "A research brief, market hypotheses, a prioritization matrix or a test plan.",
    note: "Running campaigns belongs in Marketing & Creative.",
  },
  {
    category: "Operations and performance",
    question: "Why does this take so long?",
    summary:
      "Understand process constraints and options for better operations.",
    examples: [
      "Process mapping",
      "Operating-model review",
      "Performance measurement",
      "Resource planning",
    ],
    receives:
      "A current-state map, improvement options, a measurement baseline or an implementation plan.",
    note: "Agree the baseline first. Savings are never guaranteed.",
  },
  {
    category: "Business transformation",
    question: "How do we get from here to there?",
    summary: "Plan a coordinated business change or transition.",
    examples: [
      "Transformation roadmap",
      "Readiness assessment",
      "Governance",
      "Dependencies",
    ],
    receives:
      "A change roadmap, a dependency map, a risk register or decision checkpoints.",
    note: "Technical rollout belongs in Technology & AI.",
  },
  {
    category: "Organization and change",
    question: "Will our people adopt this?",
    summary: "Understand structures, roles and adoption needs.",
    examples: [
      "Organization design",
      "Change communications",
      "Stakeholder alignment",
      "Adoption planning",
    ],
    receives:
      "A role model, a stakeholder map, an adoption approach or change measures.",
    note: "Keep employee files out of your brief.",
  },
  {
    category: "Program and advisory",
    question: "Who keeps this on track?",
    summary:
      "Get independent support for complex initiatives or decision governance.",
    examples: [
      "Program planning",
      "Governance cadence",
      "Strategic options",
      "Delivery oversight",
    ],
    receives:
      "A decision log, a milestone plan, a reporting approach or review checkpoints.",
    note: "It doesn’t include legal, investment, audit or fiduciary services.",
  },
];

export default function StrategyDecisionTopics() {
  return (
    <section
      id="topic-questions"
      className="w-full bg-[#F5F5F2] py-16 lg:py-[96px] scroll-mt-24"
    >
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-[80px]">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
        >
          <h2 className="text-3xl sm:text-[44px] font-bold leading-[1.12] lg:leading-[49px] tracking-[-0.968px] text-[#14202B]">
            What are you trying to decide?
          </h2>
          <p className="mt-[14px] max-w-[680px] text-lg sm:text-[21px] font-normal leading-[1.52] lg:leading-[32px] text-[#4B5763]">
            Find the question closest to yours. The examples show typical work,
            and the exact scope is agreed with your provider.
          </p>
        </motion.div>

        <div className="mt-[44px] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[20px]">
          {DECISION_TOPICS.map((topic, idx) => (
            <motion.article
              key={topic.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.05, ease: "easeOut" }}
              className="flex flex-col items-start bg-white border-[0.8px] border-[#D9DDD8] rounded-[22px] p-[28px]"
            >
              <p className="text-[15.5px] font-semibold leading-[24.5px] text-[#085651]">
                {topic.category}
              </p>

              <h3 className="mt-[7px] text-[24px] sm:text-[26px] font-bold leading-[1.27] lg:leading-[33px] tracking-[-0.39px] text-[#14202B]">
                {topic.question}
              </h3>

              <p className="mt-[6px] text-[17px] font-normal leading-[26px] text-[#14202B]">
                {topic.summary}
              </p>

              <h4 className="mt-[20px] text-[15px] font-semibold leading-[22px] text-[#085651]">
                Examples
              </h4>

              <ul className="mt-[8px] flex flex-wrap gap-[6px]">
                {topic.examples.map((chip) => (
                  <li
                    key={chip}
                    className="bg-[#F5F5F2] border-[0.8px] border-[#D9DDD8] rounded-[8px] px-[10px] py-[4px] text-[14.5px] font-normal leading-[21px] text-[#14202B]"
                  >
                    {chip}
                  </li>
                ))}
              </ul>

              <h4 className="mt-[20px] text-[15px] font-semibold leading-[22px] text-[#085651]">
                What you might receive
              </h4>

              <p className="mt-[4px] text-[16px] font-normal leading-[24.5px] text-[#4B5763]">
                {topic.receives}
              </p>

              <div className="mt-[20px] pt-[16px] pb-[22px] border-t-[0.8px] border-[#D9DDD8] w-full">
                <p className="text-[15.5px] font-normal leading-[24px] text-[#4B5763]">
                  {topic.note}
                </p>
              </div>

              <div className="mt-auto pt-1">
                <Link
                  href="/marketplace"
                  aria-label={`Browse Firms for ${topic.category}`}
                  className="group inline-flex items-center gap-[9px] min-h-[32px] text-[16px] font-semibold leading-[24px] text-[#085651]"
                >
                  <span>Browse Firms</span>
                  <Image
                    src="/images/strategy-and-consulting/arrow-right-teal.svg"
                    alt=""
                    width={14}
                    height={14}
                    className="w-[14px] h-[14px] shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                  />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
