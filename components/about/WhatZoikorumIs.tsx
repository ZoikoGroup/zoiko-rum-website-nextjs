"use client";

import React from "react";
import { motion } from "framer-motion";
import { Search, Briefcase, ShieldCheck } from "lucide-react";

export default function WhatZoikorumIs() {
  return (
    <section className="relative w-full bg-[#F5F5F4] py-20 lg:py-28 text-gray-900">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-0">
        
        {/* Top Block: Left Heading (550px) + Right Dual Cards (320px each) */}
        <div className="flex flex-col lg:flex-row items-start justify-between gap-10 lg:gap-12 mb-10 lg:mb-12">
          
          {/* Left Column: Tag and Large Heading */}
          <div className="w-full lg:w-[550px] lg:max-w-[550px] flex-shrink-0 pt-0 lg:pt-8">
            <div className="flex items-center gap-2 mb-4">
              <span className="w-5 h-0.5 bg-teal-700 rounded-full" />
              <span className="text-emerald-800 text-base font-semibold tracking-wide">
                What Zoikorum is
              </span>
            </div>
            
            <h2 className="text-gray-900 text-3xl sm:text-4xl lg:text-[48px] font-bold leading-[1.18] lg:leading-[58px] tracking-tight">
              Professional discovery and professional engagement, in one governed environment.
            </h2>
          </div>

          {/* Right Column: Two Cards Side-by-Side */}
          <div className="w-full lg:w-auto flex flex-col sm:flex-row items-stretch gap-6 lg:gap-9">
            
            {/* Card 1: For Buyers */}
            <motion.div 
              whileHover={{ y: -4 }}
              transition={{ duration: 0.2 }}
              className="w-full sm:w-[320px] bg-white rounded-3xl p-7 lg:p-8 border border-zinc-300 shadow-sm flex flex-col justify-start"
            >
              <div className="w-11 h-11 rounded-xl bg-gray-200/80 flex items-center justify-center text-emerald-800 mb-6">
                <Search className="w-5 h-5 stroke-[2]" />
              </div>
              <h3 className="text-gray-900 text-xl font-bold leading-8 mb-3">
                For buyers
              </h3>
              <p className="text-gray-600 text-base font-normal leading-6">
                Search for relevant expertise, evaluate professional trust signals, establish scope and commercial terms, contract through structured workflows, manage milestones and approvals, use supported payment-protection mechanisms, and retain engagement records.
              </p>
            </motion.div>

            {/* Card 2: For Professionals and Firms */}
            <motion.div 
              whileHover={{ y: -4 }}
              transition={{ duration: 0.2 }}
              className="w-full sm:w-[320px] bg-white rounded-3xl p-7 lg:p-8 border border-zinc-300 shadow-sm flex flex-col justify-start"
            >
              <div className="w-11 h-11 rounded-xl bg-gray-200/80 flex items-center justify-center text-emerald-800 mb-6">
                <Briefcase className="w-5 h-5 stroke-[2]" />
              </div>
              <h3 className="text-gray-900 text-xl font-bold leading-8 mb-3">
                For professionals and firms
              </h3>
              <p className="text-gray-600 text-base font-normal leading-6">
                A credible way to present verified capabilities, win suitable work, define scope clearly, operate under structured agreements and build a portable record of successful professional delivery.
              </p>
            </motion.div>

          </div>

        </div>

        {/* Bottom Card: The Distinction (1280px) */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="w-full bg-gray-900 rounded-3xl p-8 sm:p-10 lg:px-12 lg:py-10 flex flex-col sm:flex-row items-start sm:items-center gap-6 lg:gap-8 shadow-xl border border-white/5"
        >
          <div className="w-14 h-14 rounded-2xl bg-emerald-300/10 border border-emerald-300/20 flex-shrink-0 flex items-center justify-center text-emerald-300">
            <ShieldCheck className="w-7 h-7" />
          </div>
          <div className="flex-1">
            <div className="text-emerald-300 text-sm font-bold leading-5 mb-1.5">
              The distinction
            </div>
            <div className="text-white text-xl sm:text-2xl lg:text-[24px] font-semibold leading-relaxed lg:leading-9">
              Zoikorum is not designed as a gig board with governance added later. It is professional engagement infrastructure expressed as a marketplace.
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
