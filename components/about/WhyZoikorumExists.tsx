"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

export default function WhyZoikorumExists() {
  return (
    <section className="relative w-full bg-white py-20 lg:py-28 border-t border-b border-zinc-300 text-gray-900">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-0">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-16">
          
          {/* Left Column: Heading & Paragraphs */}
          <div className="w-full lg:w-[584px] lg:max-w-[584px] flex-shrink-0 flex flex-col items-start">
            <div className="flex items-center gap-2 mb-4">
              <span className="w-5 h-0.5 bg-teal-700 rounded-full" />
              <span className="text-emerald-800 text-base font-semibold tracking-wide">
                Why Zoikorum exists
              </span>
            </div>

            <h2 className="text-gray-900 text-3xl sm:text-4xl lg:text-[48px] font-bold leading-[1.12] lg:leading-[53px] tracking-tight mb-8">
              The journey from need to<br className="hidden sm:inline" /> completed engagement<br className="hidden sm:inline" /> is fragmented.
            </h2>

            <div className="space-y-6 text-gray-700 text-base lg:text-lg font-normal leading-7">
              <p>
                Professional services are essential to how organizations make decisions, solve complex problems and execute change. Yet the journey from identifying a need to completing an engagement is often fragmented across search engines, referrals, directories, email, document tools, e-signature products, payment systems, spreadsheets and disconnected approval processes.
              </p>
              <p>
                Zoikorum exists to reduce that uncertainty. It connects discovery, verification, contracting, governance, payment protection and engagement records so that professional services can be bought and delivered with greater clarity and accountability.
              </p>
            </div>
          </div>

          {/* Right Column: Nine Disconnected Tools Graphic */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="w-full lg:w-[608px] max-w-[608px] h-[480px] sm:h-[557px] relative rounded-3xl overflow-hidden shadow-xl border border-zinc-200/80 bg-stone-50 flex-shrink-0"
          >
            <Image
              src="/images/about-us/Img - Nine disconnected tools scattered apart.png"
              alt="Nine disconnected tools scattered apart: Search engines, Referrals, Directories, Email, Document tools, E-signature, Payment systems, Spreadsheets, Approval processes"
              fill
              className="object-contain p-2"
              sizes="(max-width: 1024px) 100vw, 608px"
            />
          </motion.div>

        </div>
      </div>
    </section>
  );
}
