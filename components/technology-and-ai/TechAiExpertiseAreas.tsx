"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

interface ExpertiseArea {
  id: string;
  title: string;
  summary: string;
  icon: string;
  examples: string[];
  receives: string;
  note: string;
}

const EXPERTISE_AREAS: ExpertiseArea[] = [
  {
    id: "area-software",
    title: "Software and integration",
    summary: "Build, improve or connect software systems.",
    icon: "/images/technology-and-ai/icon-software-integration.svg",
    examples: [
      "Application architecture",
      "Engineering review",
      "API integration",
      "Migration planning",
    ],
    receives:
      "Technical requirements, an architecture assessment, an implementation scope or a test plan.",
    note: "Ask providers directly which platforms and languages they work with.",
  },
  {
    id: "area-cloud",
    title: "Cloud and infrastructure",
    summary: "Check readiness, plan a migration or rethink how systems run.",
    icon: "/images/technology-and-ai/icon-cloud-infrastructure.svg",
    examples: [
      "Cloud architecture",
      "Reliability planning",
      "Migration assessment",
      "Cost analysis",
    ],
    receives:
      "A readiness assessment, a dependency map, a migration plan or operational requirements.",
    note: "Never share production credentials or network maps while browsing.",
  },
  {
    id: "area-data",
    title: "Data and analytics",
    summary: "Improve data quality, reporting or analysis.",
    icon: "/images/technology-and-ai/icon-data-analytics.svg",
    examples: [
      "Data architecture",
      "Pipeline planning",
      "Analytics strategy",
      "Data governance",
    ],
    receives:
      "A data quality review, analytics requirements, a governance roadmap or a validation plan.",
    note: "Keep customer records and confidential datasets out of your brief.",
  },
  {
    id: "area-ai",
    title: "AI and automation",
    summary: "Explore a use case, automate a workflow or evaluate a model.",
    icon: "/images/technology-and-ai/icon-ai-automation.svg",
    examples: [
      "Feasibility",
      "Data readiness",
      "Evaluation planning",
      "Human oversight",
    ],
    receives:
      "A use-case assessment, evaluation criteria, a risk review or a controlled pilot scope.",
    note: "No provider can promise perfect accuracy. Agree how results will be measured.",
  },
  {
    id: "area-cybersecurity",
    title: "Cybersecurity",
    summary: "Review your security posture or design controls.",
    icon: "/images/technology-and-ai/icon-cybersecurity.svg",
    examples: [
      "Security architecture",
      "Authorized assessment planning",
      "Risk review",
      "Remediation planning",
    ],
    receives:
      "An assessment plan with an approved scope, a control review or remediation priorities.",
    note: "All testing needs explicit authorization and a defined set of systems.",
  },
  {
    id: "area-advisory",
    title: "Technology advisory",
    summary: "Make a technology choice or plan a technical roadmap.",
    icon: "/images/technology-and-ai/icon-technology-advisory.svg",
    examples: [
      "Technical due diligence",
      "Architecture options",
      "Vendor evaluation criteria",
      "Capability roadmap",
    ],
    receives: "A decision matrix, an assessment or a roadmap.",
    note: "For wider business change, see Strategy & Consulting.",
  },
];

export default function TechAiExpertiseAreas() {
  return (
    <section id="six-areas" className="w-full bg-white py-16 lg:py-[96px]">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-[80px]">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
        >
          <h2 className="text-3xl sm:text-[44px] font-bold leading-[1.12] lg:leading-[49px] tracking-[-0.968px] text-[#14202B]">
            Six areas of technology expertise
          </h2>
          <p className="mt-[14px] max-w-[680px] text-lg sm:text-[21px] font-normal leading-[1.52] lg:leading-[32px] text-[#4B5763]">
            The examples show typical work. They are not offers, and the exact
            scope is agreed with your provider.
          </p>
        </motion.div>

        <div className="mt-[44px] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[20px]">
          {EXPERTISE_AREAS.map((area, idx) => (
            <motion.article
              key={area.id}
              id={area.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.05, ease: "easeOut" }}
              className="flex flex-col items-start border-[0.8px] border-[#D9DDD8] rounded-[22px] p-[28px] bg-white scroll-mt-28"
            >
              <Image
                src={area.icon}
                alt=""
                width={32}
                height={32}
                className="w-[32px] h-[32px] shrink-0"
              />

              <h3 className="mt-[18px] text-[24px] font-bold leading-[31px] tracking-[-0.24px] text-[#14202B]">
                {area.title}
              </h3>

              <p className="mt-[6px] text-[17px] font-normal leading-[26px] text-[#14202B]">
                {area.summary}
              </p>

              <h4 className="mt-[20px] text-[15px] font-semibold leading-[22px] text-[#085651]">
                Examples
              </h4>

              <ul className="mt-[8px] flex flex-wrap gap-[6px]">
                {area.examples.map((chip) => (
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
                {area.receives}
              </p>

              <div className="mt-[20px] pt-[16px] pb-[22px] border-t-[0.8px] border-[#D9DDD8] w-full">
                <p className="text-[15.5px] font-normal leading-[24px] text-[#4B5763]">
                  {area.note}
                </p>
              </div>

              <div className="mt-auto pt-1">
                <Link
                  href="/marketplace"
                  aria-label={`Browse Firms for ${area.title}`}
                  className="group inline-flex items-center gap-[9px] min-h-[32px] text-[16px] font-semibold leading-[24px] text-[#085651]"
                >
                  <span>Browse Firms</span>
                  <Image
                    src="/images/technology-and-ai/arrow-right-teal.svg"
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
