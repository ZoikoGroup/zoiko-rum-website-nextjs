"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const chips = [
  { label: "Trust", pos: "left-[4%] top-[8%]" },
  { label: "Authority", pos: "right-0 top-[16%]" },
  { label: "Change control", pos: "left-0 top-[58%]" },
  { label: "Evidence", pos: "right-[2%] top-[66%]" },
];

export function LegalHero() {
  return (
    <section className="relative w-full bg-[#F6F5F2] pt-10 sm:pt-14 pb-16 overflow-hidden">
      <div className="max-w-[1344px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Left Column: Title, Narrative & Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-start"
          >
            <div className="flex items-center gap-2.5 mb-6 text-[#0B6E69]">
              <span className="w-4 h-px bg-[#0B6E69]" />
              <span className="text-xs font-mono uppercase tracking-widest">Enterprise · Legal &amp; Compliance Teams</span>
            </div>

            <h1 className="text-[#0F151B] text-[40px] sm:text-6xl font-semibold tracking-tight leading-[1.06] mb-6">
              Engage external expertise with clearer{" "}
              <span className="text-[#0B6E69]">authority, evidence and control.</span>
            </h1>

            <p className="text-[#5A6169] text-base sm:text-lg leading-7 max-w-[565px] mb-8">
              Source legal, compliance, privacy and regulatory expertise through ZoikoRum, then connect the
              engagement to approved requirements, verification, authority, contracts, change control and
              source-linked records.
            </p>

            <div className="flex flex-wrap items-center gap-2.5">
              <Link
                href="/request-demo"
                className="min-h-11 px-5 bg-[#0F151B] hover:bg-[#1E2730] text-white text-base font-medium rounded-[10px] inline-flex items-center gap-2.5 transition-colors"
              >
                Request a Demo
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/find-professionals"
                className="min-h-11 px-5 bg-white hover:bg-stone-50 text-[#0F151B] text-base font-medium rounded-[10px] outline outline-1 outline-offset-[-1px] outline-[#D9D2C5] inline-flex items-center transition-colors"
              >
                Find Professionals
              </Link>
            </div>
          </motion.div>

          {/* Right Column: Portrait inside concentric rings with floating chips */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.15 }}
            className="relative mx-auto w-full max-w-[620px] aspect-square"
          >
            <span className="absolute inset-0 rounded-full border border-[#0B6E69]/[0.12]" />
            <span className="absolute inset-[5%] rounded-full border border-dashed border-[#D9D2C5]" />
            <div className="absolute left-1/2 top-[5%] -translate-x-1/2 w-[62%] h-[84%] rounded-[28px] overflow-hidden bg-stone-300 shadow-[0px_50px_90px_-50px_rgba(15,21,27,0.50)]">
              <Image
                src="/images/legal-compliance/hero-legal-professional.webp"
                alt="A legal professional reviewing an engagement"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 62vw, 385px"
                priority
              />
            </div>
            {chips.map((c) => (
              <span
                key={c.label}
                className={`absolute ${c.pos} h-9 sm:h-10 px-3.5 bg-white rounded-full outline outline-1 outline-offset-[-1px] outline-[#0F151B]/[0.08] shadow-[0px_14px_30px_-18px_rgba(15,21,27,0.35)] inline-flex items-center gap-2 text-[#0F151B] text-xs sm:text-sm`}
              >
                <span className="size-2 rounded-full bg-[#0B6E69]" />
                {c.label}
              </span>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default LegalHero;
