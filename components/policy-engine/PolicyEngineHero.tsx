"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Check, AlertCircle } from "lucide-react";

export function PolicyEngineHero() {
  return (
    <section className="relative w-full bg-[#0A1922] text-white pt-10 sm:pt-14 pb-20 overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
        
        {/* Main Hero Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center mb-16">
          
          {/* Left Column: Title, Narrative & Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 flex flex-col items-start"
          >
            {/* Tag */}
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-0.5 bg-emerald-300 rounded-full" />
              <span className="text-emerald-300 text-xs font-semibold font-mono uppercase tracking-widest">
                POLICY ENGINE
              </span>
            </div>

            {/* Heading */}
            <h1 className="text-white text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.08] mb-6">
              Make engagement<br />policy part of the<br />workflow —{" "}
              <span className="font-['Instrument_Serif'] italic font-normal text-emerald-200">
                not another<br />manual checklist.
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-gray-400 text-base sm:text-lg font-normal leading-7 max-w-[580px] mb-8">
              Define the requirements that matter for professional eligibility,
              authority, contracts, payment conditions and exceptions. ZoikoRum
              evaluates those rules at the relevant point in the engagement and
              preserves a clear decision record.
            </p>

            {/* Actions */}
            <div className="flex flex-wrap items-center gap-3.5 mb-6">
              <Link
                href="/request-demo"
                className="px-5 py-3 bg-white hover:bg-stone-100 text-gray-900 text-base font-semibold rounded-[10px] inline-flex items-center gap-2 transition-colors shadow-sm"
              >
                <span>Request Enterprise Demo</span>
                <ArrowRight className="w-4 h-4 text-gray-900" />
              </Link>
              <Link
                href="/contracts-and-controls"
                className="px-5 py-3 rounded-[10px] outline outline-1 outline-offset-[-1px] outline-gray-700 hover:bg-white/5 text-white text-base transition-colors"
              >
                Explore Contracts &amp; Controls
              </Link>
            </div>

            <Link
              href="#explainability"
              className="text-white hover:text-emerald-300 text-sm font-normal inline-flex items-center gap-2 transition-colors"
            >
              <span>How policy decisions are explained</span>
              <ArrowRight className="w-3.5 h-3.5 text-emerald-300" />
            </Link>
          </motion.div>

          {/* Right Column: Hero Visual + Live Example Floating Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.15 }}
            className="lg:col-span-5 relative"
          >
            {/* Background Photograph Container */}
            <div className="relative w-full h-[480px] sm:h-[540px] bg-stone-300 rounded-3xl shadow-[0px_30px_60px_0px_rgba(0,0,0,0.50)] overflow-hidden">
              <Image
                src="/images/policy-engine/Procurement lead.png"
                alt="Procurement lead, institutional corporate office"
                fill
                className="object-cover"
                priority
              />
              <div className="absolute bottom-3 left-3 px-2.5 py-1 bg-white/90 rounded-md backdrop-blur-xs">
                <span className="text-gray-800 text-[11px] font-mono">
                  Photograph · Procurement lead, institutional corporate office
                </span>
              </div>
            </div>

            {/* Floating Live Example Card */}
            <div className="relative sm:absolute sm:-left-12 sm:bottom-8 mt-4 sm:mt-0 w-full sm:w-[410px] p-5 bg-white/95 rounded-2xl outline outline-1 outline-offset-[-1px] outline-gray-900/10 backdrop-blur-[6px] shadow-[0px_30px_60px_-25px_rgba(15,21,27,0.45)] text-gray-900 flex flex-col gap-3">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-gray-900 text-base font-semibold leading-tight">
                    Regulated Advisory
                  </h3>
                  <div className="text-gray-600 text-[11px] font-mono mt-0.5">
                    Illustrative · v4 · Published · Effective 2026
                  </div>
                </div>
                <span className="px-1.5 py-0.5 bg-orange-100 rounded-[5px] outline outline-1 outline-offset-[-1px] outline-orange-200 text-yellow-800 text-[10px] font-mono uppercase">
                  LIVE EXAMPLE
                </span>
              </div>

              {/* Badges Row */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                <span className="h-6 px-2 bg-slate-200 rounded-md outline outline-1 outline-offset-[-1px] outline-teal-800 text-teal-800 text-xs flex items-center">
                  Business Unit
                </span>
                <span className="h-6 px-2 bg-slate-200 rounded-md outline outline-1 outline-offset-[-1px] outline-teal-800 text-teal-800 text-xs flex items-center">
                  Regulated Advisory
                </span>
                <span className="h-6 px-2 bg-slate-200 rounded-md outline outline-1 outline-offset-[-1px] outline-teal-800 text-teal-800 text-xs flex items-center">
                  Cross-Border
                </span>
                <span className="h-6 px-2 bg-stone-100 rounded-md outline outline-1 outline-offset-[-1px] outline-stone-300 text-gray-800 text-xs flex items-center">
                  Tier-1 Threshold
                </span>
              </div>

              {/* Status List */}
              <div className="divide-y divide-stone-200 pt-1 text-sm">
                <div className="py-2 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-teal-800 flex-shrink-0" />
                    <span className="text-gray-900 text-xs sm:text-sm font-normal">
                      Identity verified via authoritative trust domain
                    </span>
                  </div>
                  <span className="px-2 py-0.5 bg-slate-200 rounded-md text-teal-800 text-xs font-mono">
                    Verified
                  </span>
                </div>

                <div className="py-2 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-teal-800 flex-shrink-0" />
                    <span className="text-gray-900 text-xs sm:text-sm font-normal">
                      Credential validated for regulated advisory
                    </span>
                  </div>
                  <span className="px-2 py-0.5 bg-slate-200 rounded-md text-teal-800 text-xs font-mono">
                    Passed
                  </span>
                </div>

                <div className="py-2 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 text-yellow-800 flex-shrink-0" />
                    <span className="text-gray-900 text-xs sm:text-sm font-normal">
                      Professional liability insurance on file
                    </span>
                  </div>
                  <span className="px-2 py-0.5 bg-orange-100 rounded-md text-yellow-800 text-xs font-mono">
                    Required
                  </span>
                </div>
              </div>

              {/* Bottom Result Bar */}
              <div className="px-3.5 py-2.5 bg-gray-900 rounded-xl flex items-center justify-between text-white">
                <div className="flex items-center gap-2">
                  <span className="size-2 rounded-full bg-amber-400" />
                  <span className="text-xs sm:text-sm font-normal">
                    Eligible with approval required
                  </span>
                </div>
                <span className="px-2 py-0.5 bg-slate-200 rounded-md text-teal-800 text-xs font-mono">
                  Auto-routed
                </span>
              </div>
            </div>

          </motion.div>

        </div>

      </div>

      {/* 4 Feature Columns Strip at Bottom */}
      <div className="w-full bg-neutral-900 border-t border-slate-800 py-7">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-800">
            <div className="py-3 px-4 first:pl-0">
              <h4 className="text-white text-base font-semibold leading-6 mb-1">
                Explainable rules
              </h4>
              <p className="text-gray-400 text-sm leading-5">
                See which requirements matched and what happens next.
              </p>
            </div>
            <div className="py-3 px-4">
              <h4 className="text-white text-base font-semibold leading-6 mb-1">
                Versioned policy
              </h4>
              <p className="text-gray-400 text-sm leading-5">
                Published changes create a new controlled immutable version.
              </p>
            </div>
            <div className="py-3 px-4">
              <h4 className="text-white text-base font-semibold leading-6 mb-1">
                Human authority
              </h4>
              <p className="text-gray-400 text-sm leading-5">
                Approvals and exceptions remain assigned to defined roles.
              </p>
            </div>
            <div className="py-3 px-4 last:pr-0">
              <h4 className="text-white text-base font-semibold leading-6 mb-1">
                Evidence by design
              </h4>
              <p className="text-gray-400 text-sm leading-5">
                Key decisions retain the policy version and action record.
              </p>
            </div>
          </div>
        </div>
      </div>

    </section>
  );
}

export default PolicyEngineHero;
