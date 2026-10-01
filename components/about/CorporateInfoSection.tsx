"use client";

import React from "react";
import { motion } from "framer-motion";
import { Building2, MapPin } from "lucide-react";

export default function CorporateInfoSection() {
  return (
    <section className="relative w-full bg-white py-20 lg:py-24 border-y border-zinc-200 text-gray-900">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mb-14">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-5 h-0.5 bg-teal-700 rounded-full" />
            <span className="text-emerald-800 text-sm font-semibold tracking-wide uppercase">
              Corporate information
            </span>
          </div>
          <h2 className="text-gray-900 text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.15] tracking-tight">
            Who operates Zoikorum.
          </h2>
        </div>

        {/* 2 Columns: Operator Details vs Headquarters Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Operator Boundaries Card */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 bg-white rounded-3xl border border-zinc-200 overflow-hidden shadow-sm divide-y divide-zinc-200"
          >
            {/* Operator */}
            <div className="p-7 sm:p-8 flex flex-col sm:flex-row sm:items-start gap-4 sm:gap-8">
              <span className="text-gray-500 font-bold text-sm uppercase tracking-wider min-w-[160px]">
                Operator
              </span>
              <p className="text-gray-900 text-base leading-relaxed">
                Zoikorum™ is operated by Zoiko Tech Inc., a Zoiko Group company.
              </p>
            </div>

            {/* Corporate role */}
            <div className="p-7 sm:p-8 flex flex-col sm:flex-row sm:items-start gap-4 sm:gap-8">
              <span className="text-gray-500 font-bold text-sm uppercase tracking-wider min-w-[160px]">
                Corporate role
              </span>
              <p className="text-gray-900 text-base leading-relaxed">
                Zoiko Tech Inc. provides the technology platform and associated marketplace infrastructure.
              </p>
            </div>

            {/* Professional-services boundary */}
            <div className="p-7 sm:p-8 flex flex-col sm:flex-row sm:items-start gap-4 sm:gap-8">
              <span className="text-gray-500 font-bold text-sm uppercase tracking-wider min-w-[160px]">
                Professional-services boundary
              </span>
              <p className="text-gray-900 text-base leading-relaxed">
                Professional services offered through the marketplace are delivered by independent professionals or professional-services organizations, subject to the applicable engagement terms.
              </p>
            </div>
          </motion.div>

          {/* Right Column: Headquarters Cards */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            
            {/* US Headquarters */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-[#0E1726] text-white rounded-3xl p-8 border border-white/10 shadow-lg"
            >
              <div className="w-10 h-10 rounded-xl bg-emerald-400/10 border border-emerald-400/20 flex items-center justify-center text-emerald-400 mb-5">
                <MapPin className="w-5 h-5" />
              </div>
              <div className="text-emerald-400 text-xs font-bold uppercase tracking-wider mb-2">
                US Headquarters
              </div>
              <p className="text-zinc-200 text-base leading-relaxed">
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
              className="bg-[#0E1726] text-white rounded-3xl p-8 border border-white/10 shadow-lg"
            >
              <div className="w-10 h-10 rounded-xl bg-emerald-400/10 border border-emerald-400/20 flex items-center justify-center text-emerald-400 mb-5">
                <Building2 className="w-5 h-5" />
              </div>
              <div className="text-emerald-400 text-xs font-bold uppercase tracking-wider mb-2">
                European Headquarters
              </div>
              <p className="text-zinc-200 text-base leading-relaxed">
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
