"use client";

import React from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";

const trustPrinciples = [
  "Verification status should identify what was checked, not imply more than the evidence supports.",
  "Time-sensitive credentials should carry currency or renewal logic where appropriate.",
  "Professional eligibility can be affected by jurisdiction, service type, buyer policy and engagement context.",
  "Reviews and delivery history complement verification; they do not replace it.",
  "Material trust-state changes should be recorded and reflected in marketplace eligibility where applicable.",
];

export default function TrustVettingSection() {
  return (
    <section className="relative w-full bg-gray-900 py-20 lg:py-28 text-white overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-0">
        
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-16">
          
          {/* Left Column: Heading & 5 Points (w-[608px]) */}
          <div className="w-full lg:w-[608px] lg:max-w-[608px] flex-shrink-0 flex flex-col items-start">
            <div className="flex items-center gap-2 mb-4">
              <span className="w-5 h-0.5 bg-emerald-300 rounded-full" />
              <span className="text-emerald-300 text-base font-semibold tracking-wide">
                Trust, verification and professional quality
              </span>
            </div>

            <h2 className="text-white text-3xl sm:text-4xl lg:text-[48px] font-bold leading-[1.15] lg:leading-[53px] tracking-tight mb-6">
              Vetting is not a<br />single badge.
            </h2>

            <p className="text-neutral-300 text-base sm:text-lg font-normal leading-7 mb-9">
              Different professional services require different evidence. Zoikorum’s trust model is designed to distinguish identity, credentials, eligibility, relevant professional standing and platform performance rather than collapsing them into one unexplained score.
            </p>

            <div className="space-y-4 w-full">
              {trustPrinciples.map((text, idx) => (
                <div key={idx} className="flex items-start gap-3.5">
                  <div className="size-5 flex items-center justify-center flex-shrink-0 mt-0.5 text-emerald-300">
                    <Check className="w-4 h-4 stroke-[2.5]" />
                  </div>
                  <p className="text-zinc-200 text-base font-normal leading-6">
                    {text}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Sarah Johnson, CPA Trust Record Card (w-[608px]) */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="w-full lg:w-[608px] lg:max-w-[608px] flex-shrink-0 bg-white text-gray-900 rounded-3xl shadow-[0px_40px_80px_-40px_rgba(0,0,0,0.60)] overflow-hidden border border-zinc-200"
          >
            {/* Card Header */}
            <div className="p-6 sm:px-8 border-b border-zinc-300 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="size-12 rounded-3xl bg-gray-200 flex items-center justify-center text-gray-900 font-bold text-base leading-6">
                  SJ
                </div>
                <div>
                  <h3 className="text-gray-900 text-base font-bold leading-5">
                    Sarah Johnson, CPA
                  </h3>
                  <p className="text-gray-600 text-sm font-normal leading-6">
                    Trust record, by dimension
                  </p>
                </div>
              </div>
              <span className="px-3.5 py-1 rounded-[999px] outline outline-1 outline-offset-[-1px] outline-stone-300 text-gray-600 text-xs font-medium leading-4">
                Example
              </span>
            </div>

            {/* Dimension Rows */}
            <div className="divide-y divide-zinc-300">
              
              {/* Row 1: Identity */}
              <div className="px-6 sm:px-8 py-4 sm:py-5 flex items-center justify-between gap-4">
                <div>
                  <h4 className="text-gray-900 text-base font-bold leading-6">Identity</h4>
                  <p className="text-gray-600 text-sm font-normal leading-5">Checked through verification provider · [Date]</p>
                </div>
                <span className="px-3 py-1 rounded-[999px] bg-gray-200 text-emerald-800 text-xs font-semibold leading-4">
                  Verified
                </span>
              </div>

              {/* Row 2: Credentials */}
              <div className="px-6 sm:px-8 py-4 sm:py-5 flex items-center justify-between gap-4">
                <div>
                  <h4 className="text-gray-900 text-base font-bold leading-6">Credentials</h4>
                  <p className="text-gray-600 text-sm font-normal leading-5">CPA license · renewal due [Date]</p>
                </div>
                <span className="px-3.5 py-1 rounded-[999px] bg-gray-200 text-emerald-800 text-xs font-semibold leading-4">
                  Validated · current
                </span>
              </div>

              {/* Row 3: Eligibility */}
              <div className="px-6 sm:px-8 py-4 sm:py-5 flex items-center justify-between gap-4">
                <div>
                  <h4 className="text-gray-900 text-base font-bold leading-6">Eligibility</h4>
                  <p className="text-gray-600 text-sm font-normal leading-5">Depends on jurisdiction, service type and buyer policy</p>
                </div>
                <span className="px-3.5 py-1 rounded-[999px] bg-gray-200 text-gray-700 text-xs font-semibold leading-4">
                  United States
                </span>
              </div>

              {/* Row 4: Professional Standing */}
              <div className="px-6 sm:px-8 py-4 sm:py-5 flex items-center justify-between gap-4">
                <div>
                  <h4 className="text-gray-900 text-base font-bold leading-6">Professional standing</h4>
                  <p className="text-gray-600 text-sm font-normal leading-5">Provided by the professional, not yet checked</p>
                </div>
                <span className="px-3.5 py-1 rounded-[999px] bg-stone-200 text-yellow-900 text-xs font-semibold leading-4">
                  Self-declared
                </span>
              </div>

              {/* Row 5: Platform Performance */}
              <div className="px-6 sm:px-8 py-4 sm:py-5 flex items-center justify-between gap-4">
                <div>
                  <h4 className="text-gray-900 text-base font-bold leading-6">Platform performance</h4>
                  <p className="text-gray-600 text-sm font-normal leading-5">Delivery history on Zoikorum</p>
                </div>
                <span className="px-3.5 py-1 rounded-[999px] bg-gray-200 text-gray-700 text-xs font-semibold leading-4">
                  Shown on profile
                </span>
              </div>

            </div>

            {/* Bottom Disclaimer */}
            <div className="px-6 sm:px-8 py-4 bg-stone-100 border-t border-zinc-200">
              <p className="text-gray-600 text-sm font-normal leading-5">
                Each dimension states what was checked. There is no composite score.
              </p>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
