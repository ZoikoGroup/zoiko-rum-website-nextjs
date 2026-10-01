"use client";

import React from "react";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

const trustPrinciples = [
  "Verification status should identify what was checked, not imply more than the evidence supports.",
  "Time-sensitive credentials should carry currency or renewal logic where appropriate.",
  "Professional eligibility can be affected by jurisdiction, service type, buyer policy and engagement context.",
  "Reviews and delivery history complement verification; they do not replace it.",
  "Material trust-state changes should be recorded and reflected in marketplace eligibility where applicable.",
];

export default function TrustVettingSection() {
  return (
    <section className="relative w-full bg-[#0E1726] py-20 lg:py-28 text-white overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Heading & 5 Points */}
          <div className="lg:col-span-6 flex flex-col items-start">
            <div className="flex items-center gap-2 mb-4">
              <span className="w-5 h-0.5 bg-emerald-400 rounded-full" />
              <span className="text-emerald-300 text-sm font-semibold tracking-wide uppercase">
                Trust, verification and professional quality
              </span>
            </div>

            <h2 className="text-white text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.15] tracking-tight mb-6">
              Vetting is not a single badge.
            </h2>

            <p className="text-zinc-300 text-base sm:text-lg leading-relaxed mb-8">
              Different professional services require different evidence. Zoikorum’s trust model is designed to distinguish identity, credentials, eligibility, relevant professional standing and platform performance rather than collapsing them into one unexplained score.
            </p>

            <div className="space-y-4">
              {trustPrinciples.map((text, idx) => (
                <div key={idx} className="flex items-start gap-3.5">
                  <div className="w-5 h-5 rounded-full bg-emerald-400/20 text-emerald-400 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <p className="text-zinc-200 text-sm sm:text-base leading-relaxed">
                    {text}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Sarah Johnson, CPA Trust Record Card */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 bg-white text-gray-900 rounded-3xl shadow-2xl overflow-hidden border border-zinc-200"
          >
            {/* Card Header */}
            <div className="p-6 sm:p-7 border-b border-zinc-200 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-zinc-100 flex items-center justify-center text-gray-900 font-bold text-base border border-zinc-200">
                  SJ
                </div>
                <div>
                  <h3 className="text-gray-900 text-lg font-bold">
                    Sarah Johnson, CPA
                  </h3>
                  <p className="text-gray-500 text-sm">
                    Trust record, by dimension
                  </p>
                </div>
              </div>
              <span className="px-3 py-1 rounded-full border border-zinc-300 text-gray-600 text-xs font-semibold">
                Example
              </span>
            </div>

            {/* Dimension Rows */}
            <div className="divide-y divide-zinc-100">
              
              {/* Row 1: Identity */}
              <div className="p-5 sm:px-7 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-stone-50/50 transition-colors">
                <div>
                  <h4 className="text-gray-900 text-base font-bold mb-0.5">Identity</h4>
                  <p className="text-gray-500 text-sm">Checked through verification provider · [Date]</p>
                </div>
                <span className="self-start sm:self-center px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-bold border border-emerald-200">
                  Verified
                </span>
              </div>

              {/* Row 2: Credentials */}
              <div className="p-5 sm:px-7 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-stone-50/50 transition-colors">
                <div>
                  <h4 className="text-gray-900 text-base font-bold mb-0.5">Credentials</h4>
                  <p className="text-gray-500 text-sm">CPA license · renewal due [Date]</p>
                </div>
                <span className="self-start sm:self-center px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-bold border border-emerald-200">
                  Validated · current
                </span>
              </div>

              {/* Row 3: Eligibility */}
              <div className="p-5 sm:px-7 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-stone-50/50 transition-colors">
                <div>
                  <h4 className="text-gray-900 text-base font-bold mb-0.5">Eligibility</h4>
                  <p className="text-gray-500 text-sm">Depends on jurisdiction, service type and buyer policy</p>
                </div>
                <span className="self-start sm:self-center px-3 py-1 rounded-full bg-zinc-100 text-gray-700 text-xs font-semibold border border-zinc-200">
                  United States
                </span>
              </div>

              {/* Row 4: Professional Standing */}
              <div className="p-5 sm:px-7 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-stone-50/50 transition-colors">
                <div>
                  <h4 className="text-gray-900 text-base font-bold mb-0.5">Professional standing</h4>
                  <p className="text-gray-500 text-sm">Provided by the professional, not yet checked</p>
                </div>
                <span className="self-start sm:self-center px-3 py-1 rounded-full bg-amber-50 text-amber-900 text-xs font-bold border border-amber-200">
                  Self-declared
                </span>
              </div>

              {/* Row 5: Platform Performance */}
              <div className="p-5 sm:px-7 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-stone-50/50 transition-colors">
                <div>
                  <h4 className="text-gray-900 text-base font-bold mb-0.5">Platform performance</h4>
                  <p className="text-gray-500 text-sm">Delivery history on Zoikorum</p>
                </div>
                <span className="self-start sm:self-center px-3 py-1 rounded-full bg-zinc-100 text-gray-700 text-xs font-semibold border border-zinc-200">
                  Shown on profile
                </span>
              </div>

            </div>

            {/* Bottom Note */}
            <div className="p-4 sm:px-7 bg-stone-100 border-t border-zinc-200">
              <p className="text-gray-600 text-xs sm:text-sm">
                Each dimension states what was checked. There is no composite score.
              </p>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
