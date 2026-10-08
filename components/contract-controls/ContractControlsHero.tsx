"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";

export default function ContractControlsHero() {
  return (
    <section className="relative w-full bg-[#F5F5F4] pt-8 sm:pt-12 pb-16 lg:pb-20 text-gray-900 overflow-hidden">
      <div className="max-w-[1320px] mx-auto px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Heading, Narrative, Actions, Bullets */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 flex flex-col items-start"
          >
            {/* Tag / Pre-title */}
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-0.5 bg-teal-800 rounded-full" />
              <span className="text-teal-800 text-xs font-semibold font-mono uppercase tracking-wider">
                CONTRACTS &amp; CONTROLS
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="text-gray-900 text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.08] mb-5">
              Turn agreed work into a<br />contract that stays{" "}
              <span className="text-teal-800 font-serif font-normal italic">
                connected to delivery.
              </span>
            </h1>

            {/* Description */}
            <p className="text-gray-600 text-base sm:text-lg font-normal leading-7 max-w-[580px] mb-8">
              ZoikoRum brings scope, commercial terms, approvals, signatures,
              milestones, and version history into one governed engagement
              record — so both sides always know what was agreed and what
              changed.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 mb-10">
              <Link
                href="#workflows"
                className="px-5 py-3 bg-teal-800 hover:bg-teal-900 text-white text-sm font-semibold rounded-[10px] inline-flex items-center gap-2 transition-colors shadow-sm"
              >
                <span>Explore Contract Workflow</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="#enterprise"
                className="px-5 py-3 bg-white hover:bg-stone-50 text-gray-900 text-sm font-semibold rounded-[10px] outline outline-1 outline-offset-[-1px] outline-stone-300 transition-colors shadow-xs"
              >
                Enterprise Governance
              </Link>
            </div>

            {/* Feature Points Row */}
            <div className="w-full pt-6 border-t border-stone-300 grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-teal-800 flex-shrink-0" />
                <span className="text-gray-800 text-xs font-medium">Structured scope</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-teal-800 flex-shrink-0" />
                <span className="text-gray-800 text-xs font-medium">Explicit authority</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-teal-800 flex-shrink-0" />
                <span className="text-gray-800 text-xs font-medium">Version history</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-teal-800 flex-shrink-0" />
                <span className="text-gray-800 text-xs font-medium">Connected record</span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Hero Image with Overlay Badges & Workspace Card */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.15 }}
            className="lg:col-span-5 relative"
          >
            {/* Main Image Card */}
            <div className="relative bg-stone-200 rounded-3xl shadow-[0px_30px_60px_-20px_rgba(15,21,27,0.18)] outline outline-1 outline-offset-[-1px] outline-gray-900/10 overflow-hidden">
              <div className="relative w-full h-[360px] sm:h-[400px]">
                <Image
                  src="/images/contract-controls/image (3).png"
                  alt="Reviewing SOW & Contract Terms on tablet"
                  fill
                  className="object-cover"
                  priority
                />
              </div>

              {/* Bottom Pill Overlay inside image */}
              <div className="absolute bottom-4 left-4 right-4 px-4 py-2.5 bg-gray-900/90 rounded-[10px] backdrop-blur-sm flex items-center justify-between">
                <span className="text-white text-xs font-normal">
                  Reviewing SOW &amp; Contract Terms
                </span>
                <span className="px-2 py-0.5 bg-teal-800 rounded-md text-white text-xs font-normal font-mono">
                  Active Agreement
                </span>
              </div>
            </div>

            {/* Floating Workspace Card */}
            <div className="relative sm:absolute sm:-left-8 sm:-bottom-8 mt-4 sm:mt-0 w-full sm:w-[280px] bg-white/95 rounded-2xl outline outline-1 outline-offset-[-1px] outline-stone-300 backdrop-blur-[6px] shadow-[0px_30px_60px_-20px_rgba(15,21,27,0.22)] p-4 sm:p-5 flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <span className="text-gray-900 text-sm font-bold leading-tight">
                  Agreement<br />Workspace
                </span>
                <span className="px-2 py-1 bg-orange-100 rounded-md outline outline-1 outline-offset-[-1px] outline-orange-200 text-yellow-800 text-[11px] font-semibold font-mono leading-tight text-right">
                  Review<br />Required
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2.5 pt-2 border-t border-stone-100">
                <div>
                  <div className="text-slate-500 text-[10px] font-mono uppercase tracking-wider">VERSION</div>
                  <div className="text-gray-900 text-xs font-semibold">v4 (Current)</div>
                </div>
                <div>
                  <div className="text-slate-500 text-[10px] font-mono uppercase tracking-wider">SIGNATURES</div>
                  <div className="text-gray-900 text-xs font-semibold">1 of 2 Complete</div>
                </div>
                <div>
                  <div className="text-slate-500 text-[10px] font-mono uppercase tracking-wider">MILESTONES</div>
                  <div className="text-gray-900 text-xs font-semibold">4 Defined</div>
                </div>
                <div>
                  <div className="text-slate-500 text-[10px] font-mono uppercase tracking-wider">SCOPE STATUS</div>
                  <div className="text-gray-900 text-xs font-semibold">Updated</div>
                </div>
              </div>
            </div>

          </motion.div>

        </div>

      </div>
    </section>
  );
}
