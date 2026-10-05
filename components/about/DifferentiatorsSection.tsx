"use client";

import React from "react";
import { motion } from "framer-motion";

interface Differentiator {
  title: React.ReactNode;
  description: string;
  icon: React.ReactNode;
}

const differentiators: Differentiator[] = [
  {
    title: (
      <>
        Governance is part<br />of the marketplace
      </>
    ),
    description:
      "The engagement does not leave the platform’s trust model once a buyer finds a professional. Discovery, contracting, controls and records are designed as one lifecycle.",
    icon: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 20 20"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="2.5" y="3.5" width="15" height="13" rx="2" />
        <line x1="2.5" y1="8" x2="17.5" y2="8" />
        <line x1="8" y1="8" x2="8" y2="16.5" />
      </svg>
    ),
  },
  {
    title: (
      <>
        Verification before<br />assumption
      </>
    ),
    description:
      "Zoikorum distinguishes between what a professional says and what has been independently or procedurally verified. Status is explicit, current and understandable.",
    icon: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 20 20"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M10 2.5l6.5 2.5v5c0 4.5-3 7.5-6.5 8.5-3.5-1-6.5-4-6.5-8.5v-5L10 2.5z" />
        <path d="M7.5 10l2 2 3.5-3.5" />
      </svg>
    ),
  },
  {
    title: (
      <>
        Contracts are<br />operational, not archival
      </>
    ),
    description:
      "The agreement, scope, milestones, approvals and changes form part of the active engagement record rather than a PDF everyone forgets.",
    icon: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 20 20"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M4.5 3.5a1 1 0 011-1h6.5l4.5 4.5v9.5a1 1 0 01-1 1h-10a1 1 0 01-1-1v-13z" />
        <path d="M12 2.5v4.5h4.5" />
      </svg>
    ),
  },
  {
    title: (
      <>
        Payment protection is<br />linked to delivery state
      </>
    ),
    description:
      "Where supported, funding and release are connected to milestones, acceptance, holds and dispute state rather than treated as an unrelated checkout event.",
    icon: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 20 20"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="4.5" y="8.5" width="11" height="8" rx="1.5" />
        <path d="M7 8.5V6a3 3 0 016 0v2.5" />
      </svg>
    ),
  },
  {
    title: (
      <>
        Enterprise controls<br />without losing speed
      </>
    ),
    description:
      "Organizations can apply approval and governance requirements while still accessing a broad marketplace of expertise.",
    icon: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 20 20"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M3.5 7h13M3.5 7l3-3M3.5 7l3 3" />
        <path d="M16.5 13H3.5M16.5 13l-3-3M16.5 13l-3 3" />
      </svg>
    ),
  },
  {
    title: <>Evidence by design</>,
    description:
      "Important actions create durable records: who acted, what changed, when it happened and under which authority or policy.",
    icon: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 20 20"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="3.5" y="4" width="13" height="12" rx="1.5" />
        <rect x="5.5" y="6" width="3" height="3" rx="0.5" />
        <line x1="10.5" y1="6.5" x2="14.5" y2="6.5" />
        <line x1="5.5" y1="11" x2="14.5" y2="11" />
        <line x1="5.5" y1="13.5" x2="11.5" y2="13.5" />
      </svg>
    ),
  },
  {
    title: <>Trust can evolve</>,
    description:
      "Verification, delivery history and other permitted signals can update a professional’s trust state over time rather than relying on a static badge.",
    icon: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 20 20"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polyline points="4 14 8.5 9.5 12 13 16.5 7" />
        <polyline points="13 7 16.5 7 16.5 10.5" />
      </svg>
    ),
  },
  {
    title: (
      <>
        AI assists; accountable<br />actors decide
      </>
    ),
    description:
      "AI can improve discovery, summarization and workflow assistance, but consequential commercial, financial and governance decisions remain with defined human or policy authority.",
    icon: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 20 20"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      >
        <line x1="10" y1="2.5" x2="10" y2="5" />
        <line x1="10" y1="15" x2="10" y2="17.5" />
        <line x1="2.5" y1="10" x2="5" y2="10" />
        <line x1="15" y1="10" x2="17.5" y2="10" />
        <line x1="4.7" y1="4.7" x2="6.5" y2="6.5" />
        <line x1="13.5" y1="13.5" x2="15.3" y2="15.3" />
        <line x1="4.7" y1="15.3" x2="6.5" y2="13.5" />
        <line x1="13.5" y1="6.5" x2="15.3" y2="4.7" />
      </svg>
    ),
  },
];

export default function DifferentiatorsSection() {
  return (
    <section className="relative w-full bg-[#F5F5F4] py-20 lg:py-24 text-gray-900">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-0">
        
        {/* Section Header */}
        <div className="mb-12 sm:mb-14">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-5 h-0.5 bg-teal-700 rounded-xs" />
            <span className="text-emerald-800 text-base font-semibold font-['Schibsted_Grotesk'] leading-6">
              What makes Zoikorum different
            </span>
          </div>
          <h2 className="text-gray-900 text-3xl sm:text-4xl lg:text-5xl font-bold font-['Schibsted_Grotesk'] leading-[1.1] sm:leading-[53px] tracking-tight max-w-[572px]">
            Not another<br />directory. A governed<br />engagement, end to end.
          </h2>
        </div>

        {/* 8 Cards Grid: 4 columns across 1280px */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {differentiators.map((item, index) => {
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: index * 0.04 }}
                className="bg-white rounded-3xl p-[27px] outline outline-1 outline-offset-[-1px] outline-zinc-300 shadow-sm flex flex-col justify-start min-h-[320px]"
              >
                <div className="size-11 rounded-xl bg-gray-200 flex items-center justify-center text-emerald-800 mb-6 flex-shrink-0">
                  {item.icon}
                </div>
                <h3 className="text-gray-900 text-lg font-bold font-['Schibsted_Grotesk'] leading-6 mb-3">
                  {item.title}
                </h3>
                <p className="text-gray-600 text-base font-normal font-['Schibsted_Grotesk'] leading-6">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
