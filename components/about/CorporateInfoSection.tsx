"use client";

import React from "react";
import { motion } from "framer-motion";
import { MapPin } from "lucide-react";

export default function CorporateInfoSection() {
  return (
    <section className="relative w-full bg-white py-20 lg:py-28 border-t border-b border-zinc-300 text-gray-900">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-0">
        
        {/* Section Header */}
        <div className="mb-14">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-5 h-0.5 bg-teal-700 rounded-full" />
            <span className="text-emerald-800 text-base font-semibold tracking-wide">
              Corporate information
            </span>
          </div>
          <h2 className="text-gray-900 text-3xl sm:text-4xl lg:text-[48px] font-bold leading-[1.15] lg:leading-[53px] tracking-tight">
            Who operates Zoikorum.
          </h2>
        </div>

        {/* 2 Columns: Left 736px, Right 526px */}
        <div className="flex flex-col lg:flex-row items-stretch justify-between gap-6 lg:gap-4.5">
          
          {/* Left Column: Operator Boundaries Card (w-[736px]) */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="w-full lg:w-[736px] lg:max-w-[736px] bg-white rounded-3xl border border-zinc-300 outline outline-1 outline-offset-[-1px] outline-zinc-300 overflow-hidden shadow-sm divide-y divide-zinc-300 flex flex-col justify-between flex-shrink-0"
          >
            {/* Operator */}
            <div className="p-7 sm:p-8 flex flex-col sm:flex-row sm:items-start gap-4 sm:gap-12">
              <span className="text-gray-600 font-bold text-base leading-6 min-w-[180px]">
                Operator
              </span>
              <p className="text-gray-900 text-base font-normal leading-6">
                Zoikorum™ is operated by Zoiko Tech Inc., a Zoiko Group company.
              </p>
            </div>

            {/* Corporate role */}
            <div className="p-7 sm:p-8 flex flex-col sm:flex-row sm:items-start gap-4 sm:gap-12">
              <span className="text-gray-600 font-bold text-base leading-6 min-w-[180px]">
                Corporate role
              </span>
              <p className="text-gray-900 text-base font-normal leading-6">
                Zoiko Tech Inc. provides the technology platform and associated marketplace infrastructure.
              </p>
            </div>

            {/* Professional-services boundary */}
            <div className="p-7 sm:p-8 flex flex-col sm:flex-row sm:items-start gap-4 sm:gap-12 flex-1">
              <span className="text-gray-600 font-bold text-base leading-6 min-w-[180px]">
                Professional-services<br />boundary
              </span>
              <p className="text-gray-900 text-base font-normal leading-6">
                Professional services offered through the marketplace are delivered by independent professionals or professional-services organizations, subject to the applicable engagement terms.
              </p>
            </div>
          </motion.div>

          {/* Right Column: Headquarters Cards (w-[526px]) */}
          <div className="w-full lg:w-[526px] lg:max-w-[526px] flex flex-col justify-between gap-6 flex-shrink-0">
            
            {/* US Headquarters */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-gray-900 text-white rounded-3xl p-8 border border-white/10 shadow-lg flex-1 flex flex-col justify-center"
            >
              <div className="size-10 rounded-xl bg-emerald-300/10 flex items-center justify-center text-emerald-300 mb-5">
                <MapPin className="w-5 h-5 stroke-[2]" />
              </div>
              <div className="text-emerald-300 text-sm font-bold leading-5 mb-2">
                US Headquarters
              </div>
              <p className="text-white text-base font-normal leading-7">
                1401 21st Street, Suite R<br />
                Sacramento, CA 95811<br />
                USA
              </p>
            </motion.div>

            {/* European Headquarters */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="bg-gray-900 text-white rounded-3xl p-8 border border-white/10 shadow-lg flex-1 flex flex-col justify-center"
            >
              <div className="size-10 rounded-xl bg-emerald-300/10 flex items-center justify-center text-emerald-300 mb-5">
                <MapPin className="w-5 h-5 stroke-[2]" />
              </div>
              <div className="text-emerald-300 text-sm font-bold leading-5 mb-2">
                European Headquarters
              </div>
              <p className="text-white text-base font-normal leading-7">
                167–169 Great Portland Street, 5th Floor<br />
                London W1W 5PF<br />
                United Kingdom
              </p>
            </motion.div>

          </div>

        </div>

      </div>
    </section>
  );
}
