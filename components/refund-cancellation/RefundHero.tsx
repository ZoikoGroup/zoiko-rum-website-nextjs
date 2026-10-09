"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const impactRows = [
  ["Milestones affected", "M3, M4 · not started"],
  ["Accepted work", "M1, M2 · unchanged"],
  ["Refund relevance", "Review required"],
  ["Approval", "Budget owner"],
];

const timeline = [
  { title: "Contract v4 executed", when: "[date]", done: true },
  { title: "M2 accepted", when: "[date]", done: true },
  { title: "Cancellation requested", when: "now", done: false },
];

const tags = ["Policy-linked", "Version-aware", "Buyer + professional visibility", "Recorded outcomes"];

const glass =
  "bg-white/[0.93] backdrop-blur-sm rounded-3xl outline outline-1 outline-offset-[-1px] outline-white/70 shadow-[0px_30px_60px_-30px_rgba(0,0,0,0.40)]";

export function RefundHero() {
  return (
    <section className="relative w-full bg-[#F6F5F2] pt-10 sm:pt-14 pb-16 overflow-hidden">
      <div className="max-w-[1344px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Title, Narrative & Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 xl:col-span-6 flex flex-col items-start"
          >
            <div className="flex items-center gap-2.5 mb-6 text-[#0B6E69]">
              <span className="w-4 h-px bg-[#0B6E69]" />
              <span className="text-xs font-mono uppercase tracking-widest">Payment Protection</span>
            </div>

            <h1 className="text-[#0F151B] text-[40px] sm:text-6xl xl:text-7xl font-semibold tracking-tight leading-[0.98] mb-6">
              Clear cancellation and refund handling{" "}
              <span className="text-[#0B6E69]">when an engagement changes.</span>
            </h1>

            <p className="text-[#5A6169] text-base sm:text-lg leading-7 max-w-[615px] mb-8">
              ZoikoRum connects cancellation and refund handling to the governing contract, delivery
              state, payment state, approvals and dispute status. Applicable outcomes depend on the
              engagement terms, supported market and approved payment configuration.
            </p>

            <div className="flex flex-wrap items-center gap-2.5 mb-4">
              <Link
                href="#how-it-works"
                className="min-h-11 px-5 bg-[#0B6E69] hover:bg-[#095c58] text-white text-base font-medium rounded-[10px] inline-flex items-center gap-2.5 transition-colors"
              >
                <span>Review Refund &amp; Cancellation Process</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="#request"
                className="min-h-11 px-5 bg-white hover:bg-stone-50 text-[#0F151B] text-base font-medium rounded-[10px] outline outline-1 outline-offset-[-1px] outline-[#D9D2C5] inline-flex items-center transition-colors"
              >
                Manage an Existing Engagement
              </Link>
            </div>

            <Link
              href="#enterprise"
              className="min-h-11 inline-flex items-center gap-2 text-[#0F151B] text-base hover:text-[#0B6E69] transition-colors mb-5"
            >
              Explore Enterprise Payment Controls
              <ArrowRight className="w-4 h-4 text-[#0B6E69]" />
            </Link>

            <div className="flex flex-wrap gap-x-4 gap-y-2 mb-6">
              {tags.map((tag) => (
                <span key={tag} className="inline-flex items-center gap-2 text-[#2B333B] text-sm">
                  <span className="size-1.5 rounded-full bg-[#0B6E69]" />
                  {tag}
                </span>
              ))}
            </div>

            <p className="max-w-[500px] pt-4 border-t border-[#E6E1D8] text-[#5A6169] text-xs leading-5">
              Cancellation/refund rights, amounts, timing, provider roles, fees and availability vary
              by engagement, program and jurisdiction.
            </p>
          </motion.div>

          {/* Right Column: Photo + Floating Cards */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.15 }}
            className="lg:col-span-5 xl:col-span-6 relative lg:h-[700px]"
          >
            <div className="relative w-full lg:absolute lg:right-0 lg:top-0 lg:w-[88%] xl:w-[540px] h-[360px] sm:h-[480px] lg:h-full rounded-3xl sm:rounded-[36px] overflow-hidden bg-stone-300">
              <Image
                src="/images/refund-cancellation/buyer-professional-change.webp"
                alt="A professional reviewing an engagement change at a laptop"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 540px"
                priority
              />
              {/* Payment-state pill */}
              <div className={`${glass} absolute top-4 right-4 px-3.5 py-2.5 flex items-center gap-2.5`}>
                <span className="pl-1.5 pr-2.5 py-0.5 bg-[#FBEFDC] rounded-full outline outline-1 outline-offset-[-1px] outline-[#F0D2A6] text-[#7A4A12] text-xs leading-5">
                  Refund review required
                </span>
                <span className="text-[#0F151B] text-xs">Payment state</span>
              </div>
            </div>

            <div className="relative -mt-24 sm:-mt-32 mx-3 sm:mx-auto sm:max-w-[400px] lg:mx-0 lg:mt-0 lg:absolute lg:left-0 lg:top-[260px] lg:w-[380px] flex flex-col gap-4">
              {/* Impact preview card */}
              <div className={`${glass} p-5`}>
                <div className="flex items-center justify-between gap-3 mb-1.5">
                  <span className="text-[#6B7280] text-xs font-mono uppercase tracking-wide">Impact preview · Example</span>
                  <span className="px-1.5 py-0.5 bg-[#FBEFDC] rounded-[5px] outline outline-1 outline-offset-[-1px] outline-[#F0D2A6] text-[#7A4A12] text-[10px] font-mono uppercase tracking-wide">
                    Demo
                  </span>
                </div>
                <div className="text-[#0F151B] text-base font-semibold mb-2">Cancel remaining scope</div>
                <dl className="divide-y divide-dashed divide-[#E6E1D8]">
                  {impactRows.map(([k, v]) => (
                    <div key={k} className="py-2 flex items-center justify-between gap-3 text-xs">
                      <dt className="text-[#5A6169]">{k}</dt>
                      <dd className="text-[#0F151B] font-medium text-right">{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              {/* Timeline card */}
              <div className={`${glass} p-4 lg:ml-10 lg:w-[340px]`}>
                <div className="text-[#6B7280] text-xs font-mono uppercase tracking-wide mb-2">Engagement timeline</div>
                <ol>
                  {timeline.map((t, idx) => (
                    <li key={t.title} className="relative pl-6 pb-2 last:pb-0 flex items-start justify-between gap-3">
                      {idx < timeline.length - 1 && (
                        <span className="absolute left-[5px] top-3.5 bottom-0 w-px bg-[#D9D2C5]" />
                      )}
                      <span
                        className={`absolute left-0 top-1 size-2.5 rounded-full border-2 border-[#0B6E69] ${
                          t.done ? 'bg-[#0B6E69]' : 'bg-white'
                        }`}
                      />
                      <span className="text-[#0F151B] text-xs leading-5">{t.title}</span>
                      <span className="text-[#5A6169] text-[10px] font-mono leading-5">{t.when}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default RefundHero;
