"use client";

import React from "react";
import { motion } from "framer-motion";

interface Principle {
  title: string;
  description: string;
}

const principles: Principle[] = [
  {
    title: "Trust must be explainable",
    description: "A badge, score or decision should have a defined basis.",
  },
  {
    title: "Governance should reduce friction, not create theater",
    description: "Controls should exist because they manage a real risk or obligation.",
  },
  {
    title: "Evidence beats assertion",
    description: "Important claims and actions should be supported by records.",
  },
  {
    title: "Professionals deserve dignity",
    description: "Expert services should not be reduced to commodity labor.",
  },
  {
    title: "Buyers deserve clarity",
    description: "Scope, authority, price, milestones and payment state should be understandable.",
  },
  {
    title: "Technology should assist accountable decisions",
    description: "Automation should improve execution without obscuring responsibility.",
  },
  {
    title: "Global does not mean legally identical",
    description: "Jurisdictional differences must be respected and surfaced.",
  },
  {
    title: "Claims must be earned",
    description: "Marketing must not outrun implemented capability.",
  },
];

export default function PrinciplesSection() {
  return (
    <section className="relative w-full bg-[#F5F5F4] py-20 lg:py-28 text-gray-900">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-0">
        
        {/* Section Header */}
        <div className="mb-14">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-5 h-0.5 bg-teal-700 rounded-full" />
            <span className="text-emerald-800 text-base font-semibold tracking-wide">
              Our principles
            </span>
          </div>
          <h2 className="text-gray-900 text-3xl sm:text-4xl lg:text-[48px] font-bold leading-[1.15] lg:leading-[53px] tracking-tight">
            How we decide what to build.
          </h2>
        </div>

        {/* 8 Principles Grid: 4 columns across 1280px */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {principles.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: idx * 0.04 }}
              className="bg-white rounded-3xl p-7 border border-zinc-300 outline outline-1 outline-offset-[-1px] outline-zinc-300 shadow-sm flex flex-col justify-start min-h-[190px]"
            >
              <h3 className="text-gray-900 text-lg font-bold leading-6 mb-3">
                {item.title}
              </h3>
              <p className="text-gray-600 text-base font-normal leading-6">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
