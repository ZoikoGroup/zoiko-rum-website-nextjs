"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Check, Info } from "lucide-react";

const statusRows = [
  { label: "Acceptance status", value: "Awaiting buyer review" },
  { label: "Approval requirement", value: "Finance approval complete" },
  { label: "Payment hold", value: "None" },
];

export function EscrowHero() {
  return (
    <section id="overview" className="relative w-full bg-[#F6F5F2] pt-12 sm:pt-16 pb-16 overflow-hidden">
      <div className="max-w-[1344px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Title, Narrative & Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6 flex flex-col items-start"
          >
            <div className="flex items-center gap-2.5 mb-6 text-[#0B6E69]">
              <span className="w-4 h-px bg-[#0B6E69]" />
              <span className="text-xs font-mono uppercase tracking-widest">Payment Protection</span>
            </div>

            <h1 className="text-[#0F151B] text-[40px] sm:text-6xl xl:text-7xl font-semibold tracking-tight leading-[0.96] mb-6">
              Fund milestones
              <br />
              with <span className="text-[#0B6E69]">clearer</span>
              <br />
              <span className="text-[#0B6E69]">release conditions.</span>
            </h1>

            <p className="text-[#5A6169] text-base sm:text-lg leading-7 max-w-[560px] mb-8">
              Where supported, ZoikoRum connects funding and release workflows to agreed
              milestones, acceptance, approvals, holds and dispute state — so buyers and
              professionals can see what must happen before funds move.
            </p>

            <div className="flex flex-wrap items-center gap-3 mb-8">
              <Link
                href="#how-it-works"
                className="min-h-11 px-5 bg-[#0B6E69] hover:bg-[#095c58] text-white text-base font-medium rounded-[10px] inline-flex items-center gap-2.5 transition-colors"
              >
                <span>See How Protection Works</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/find-professionals"
                className="min-h-11 px-5 bg-white hover:bg-stone-50 text-[#0F151B] text-base font-medium rounded-[10px] outline outline-1 outline-offset-[-1px] outline-[#D9D2C5] inline-flex items-center transition-colors"
              >
                Find Professionals
              </Link>
            </div>

            <div className="max-w-[465px] p-4 bg-white/60 rounded-2xl outline outline-1 outline-offset-[-1px] outline-[#E6E1D8] flex items-start gap-3">
              <Info className="w-4 h-4 text-[#0B6E69] shrink-0 mt-0.5" />
              <p className="text-[#5A6169] text-sm leading-5">
                Payment-protection mechanisms, provider roles, fees and availability vary by
                market and engagement. Applicable terms are shown before use.
              </p>
            </div>
          </motion.div>

          {/* Right Column: Photo Composition + Example Engagement Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.15 }}
            className="lg:col-span-6 relative lg:h-[680px]"
          >
            {/* Large background photograph */}
            <div className="relative w-full lg:absolute lg:right-0 lg:top-0 lg:w-[85%] xl:w-[490px] h-[320px] sm:h-[440px] lg:h-[600px] rounded-[32px] overflow-hidden bg-stone-300">
              <Image
                src="/images/escrow-protection/professional-bright-office.webp"
                alt="A professional working at a desk in a bright office"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 490px"
                priority
              />
            </div>

            {/* Small overlapping photograph */}
            <div className="hidden lg:block absolute left-0 top-10 w-48 h-56 rounded-3xl overflow-hidden border-[6px] border-[#F6F5F2] bg-stone-300">
              <Image
                src="/images/escrow-protection/colleagues-discussing-milestone.webp"
                alt="Two colleagues discussing a milestone at their laptops"
                fill
                className="object-cover"
                sizes="192px"
              />
            </div>

            {/* Floating example engagement card */}
            <div className="relative -mt-16 sm:-mt-24 mx-3 sm:mx-auto sm:max-w-[440px] lg:mx-0 lg:mt-0 lg:absolute lg:left-6 lg:top-[220px] lg:w-[440px] p-4 sm:p-5 bg-white/[0.98] rounded-2xl outline outline-1 outline-offset-[-1px] outline-[#0F151B]/[0.08] shadow-[0px_30px_60px_-30px_rgba(15,21,27,0.40)] flex flex-col gap-3">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="text-[#6B7280] text-xs font-mono uppercase tracking-wide">Engagement</div>
                  <div className="text-[#0F151B] text-base font-semibold leading-7">Finance Transformation</div>
                  <div className="text-[#5A6169] text-xs leading-5">Contract / SOW v4 · Milestone 2 of 4</div>
                </div>
                <span className="px-1.5 py-0.5 bg-[#FBEFDC] rounded-[5px] outline outline-1 outline-offset-[-1px] outline-[#F0D2A6] text-[#7A4A12] text-[10px] font-mono uppercase tracking-wide">
                  Example
                </span>
              </div>

              <div className="divide-y divide-dashed divide-[#E6E1D8] text-sm">
                <div className="py-2 flex items-center justify-between gap-3">
                  <span className="text-[#5A6169]">Funding status</span>
                  <span className="pl-1.5 pr-2.5 py-0.5 bg-[#E2EFEC] rounded-full outline outline-1 outline-offset-[-1px] outline-[#A8D5CC] text-[#0B6E69] text-xs inline-flex items-center gap-1.5">
                    <Check className="w-3.5 h-3.5" />
                    Funded / Protected *
                  </span>
                </div>
                {statusRows.map((row) => (
                  <div key={row.label} className="py-2 flex items-center justify-between gap-3">
                    <span className="text-[#5A6169]">{row.label}</span>
                    <span className="text-[#0F151B] font-medium text-right">{row.value}</span>
                  </div>
                ))}
              </div>

              <div className="px-3 py-2.5 bg-[#F6F5F2] rounded-xl outline outline-1 outline-offset-[-1px] outline-[#E6E1D8]">
                <div className="text-[#6B7280] text-[10px] font-mono uppercase tracking-wide">Release condition</div>
                <div className="text-[#0F151B] text-xs leading-5">
                  Accepted milestone + no active hold · Next eligible action:
                </div>
                <div className="text-[#6B7280] text-[10px] font-mono uppercase tracking-wide">Review milestone</div>
              </div>

              <div className="flex flex-wrap gap-1.5">
                <Link
                  href="#workspace"
                  className="min-h-9 px-3 bg-white rounded-lg outline outline-1 outline-offset-[-1px] outline-[#D9D2C5] text-[#0F151B] text-xs inline-flex items-center hover:bg-stone-50 transition-colors"
                >
                  View protection details
                </Link>
                <Link
                  href="#release-conditions"
                  className="min-h-9 px-3 bg-[#0F151B] rounded-lg text-white text-xs inline-flex items-center hover:bg-[#1E2730] transition-colors"
                >
                  Why can&rsquo;t this release?
                </Link>
              </div>

              <p className="text-[#5A6169] text-xs leading-4">
                * Exact legal/payment mechanism is shown from market-specific provider configuration.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default EscrowHero;
