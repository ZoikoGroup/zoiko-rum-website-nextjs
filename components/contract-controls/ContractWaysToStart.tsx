"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

const ways = [
  {
    path: "PATH 01",
    tag: "Proposal Flow",
    image: "/images/contract-controls/image (4).png",
    alt: "Accepted proposal converted to governed contract",
    title: "Accepted Proposal",
    description:
      "Carry the agreed scope, approach, and commercial context seamlessly forward into a governed draft.",
    linkText: "See proposal-to-contract flow →",
    href: "#proposal-flow",
  },
  {
    path: "PATH 02",
    tag: "Standard Agreement",
    image: "/images/contract-controls/image (6).png",
    alt: "Pre-approved master terms agreement",
    title: "Standard Agreement",
    description:
      "Start from pre-approved master terms and complete engagement-specific milestone and scope details.",
    linkText: "Explore standard templates →",
    href: "#templates",
  },
  {
    path: "PATH 03",
    tag: "Custom SOW",
    image: "/images/contract-controls/image (5).png",
    alt: "Tailored statement of work builder",
    title: "Tailored Custom SOW",
    description:
      "Define complex deliverables, deliverables matrices, and conditional milestones within enterprise boundaries.",
    linkText: "View SOW builder →",
    href: "#sow-builder",
  },
];

export default function ContractWaysToStart() {
  return (
    <section id="workflows" className="w-full bg-[#F5F5F4] py-20 lg:py-24 text-gray-900">
      <div className="max-w-[1320px] mx-auto px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-14">
          <div className="max-w-[700px]">
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-0.5 bg-teal-800 rounded-full" />
              <span className="text-teal-800 text-xs font-semibold font-mono uppercase tracking-wider">
                CHOOSE HOW YOU CONTRACT
              </span>
            </div>
            <h2 className="text-gray-900 text-4xl sm:text-5xl font-bold tracking-tight leading-[1.1]">
              Three ways to start —{" "}
              <span className="text-teal-800 font-serif font-normal italic">
                one governed record.
              </span>
            </h2>
          </div>

          <p className="text-gray-600 text-base font-normal leading-7 max-w-[500px]">
            Begin from the work you&apos;ve already agreed, an approved structure, or
            a tailored scope of work configured for your governance.
          </p>
        </div>

        {/* 3 Path Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {ways.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="bg-white rounded-2xl outline outline-1 outline-offset-[-1px] outline-stone-300 shadow-sm flex flex-col justify-between overflow-hidden group hover:shadow-md transition-shadow"
            >
              <div>
                {/* Top Image Banner with Tag Badge */}
                <div className="relative w-full h-48 bg-stone-200 overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3.5 left-3.5 px-2.5 py-1 bg-gray-900/80 rounded-md backdrop-blur-[3px]">
                    <span className="text-white text-xs font-normal font-mono">
                      {item.tag}
                    </span>
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-6">
                  <div className="text-slate-500 text-xs font-normal font-mono mb-2">
                    {item.path}
                  </div>
                  <h3 className="text-gray-900 text-xl font-bold leading-8 mb-3">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 text-sm font-normal leading-6 mb-6">
                    {item.description}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-0">
                <Link
                  href={item.href}
                  className="text-teal-800 text-sm font-semibold hover:underline inline-flex items-center gap-1"
                >
                  {item.linkText}
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
