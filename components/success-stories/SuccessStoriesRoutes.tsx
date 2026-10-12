"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";

interface RouteCard {
  tag: string;
  title: string;
  description: string;
  href: string;
}

const ROUTE_CARDS: RouteCard[] = [
  {
    tag: "Individuals & startups",
    title: "Search vetted expertise",
    description:
      "Browse by service and see what was checked for each professional.",
    href: "/marketplace/find-professionals",
  },
  {
    tag: "Defined need",
    title: "Describe the outcome",
    description:
      "Share a structured requirement and invite relevant professionals.",
    href: "/startups",
  },
  {
    tag: "Teams",
    title: "Source together",
    description: "Shared shortlists, clear roles and consolidated records.",
    href: "/teams",
  },
  {
    tag: "Enterprise & public sector",
    title: "Govern at scale",
    description: "Policy, approvals, payment-state controls and evidence.",
    href: "/enterprises",
  },
];

export default function SuccessStoriesRoutes() {
  return (
    <section className="w-full bg-[#F3F4F0] px-6 sm:px-10 lg:px-20 py-20 md:py-24">
      <div className="max-w-[1136px] w-full mx-auto flex flex-col items-start">
        {/* Eyebrow */}
        <div className="flex items-center gap-2.5 mb-3">
          <span className="w-5 h-[2px] bg-[#0B6657] rounded-full" />
          <span className="text-sm font-semibold tracking-wide text-[#0B6657]">
            Your next step
          </span>
        </div>

        {/* Headline */}
        <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-bold leading-[1.08] tracking-tight text-[#10212B] mb-4">
          Find similar expertise without assuming identical
          <br className="hidden sm:inline" /> outcomes.
        </h2>

        {/* Lede */}
        <p className="text-[#56636B] text-base md:text-[18px] leading-[1.5] font-normal mb-10 max-w-2xl">
          Evaluate each professional’s current profile, trust status, service fit
          and terms.
        </p>

        {/* 4 Cards Grid (div.grid4: gap 20px in Figma) */}
        <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {ROUTE_CARDS.map((card, idx) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: idx * 0.06 }}
            >
              <Link
                href={card.href}
                className="group flex flex-col justify-between h-full min-h-[173px] p-6 rounded-2xl bg-white border border-[#E1E3DD] shadow-sm hover:border-[#0B6657]/40 hover:shadow-md transition-all duration-200"
              >
                <div>
                  <span className="block text-[13px] font-normal text-[#56636B] mb-2.5">
                    {card.tag}
                  </span>
                  <h3 className="text-[19px] font-bold text-[#10212B] group-hover:text-[#0B6657] transition-colors mb-2 leading-snug">
                    {card.title}
                  </h3>
                  <p className="text-[13px] text-[#56636B] leading-relaxed">
                    {card.description}
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
