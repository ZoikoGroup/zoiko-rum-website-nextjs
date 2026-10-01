"use client";

import React from "react";
import { motion } from "framer-motion";
import { FileCode, CheckCircle, FileCheck, Award } from "lucide-react";

export default function HandoffsSection() {
  return (
    <section className="relative w-full bg-[#F5F5F4] py-20 lg:py-24 text-gray-900">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Heading & Narrative */}
          <div className="lg:col-span-5 flex flex-col items-start">
            <div className="flex items-center gap-2 mb-4">
              <span className="w-5 h-0.5 bg-teal-700 rounded-full" />
              <span className="text-emerald-800 text-sm font-semibold tracking-wide uppercase">
                Contracts, payment protection and disputes
              </span>
            </div>

            <h2 className="text-gray-900 text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.15] tracking-tight mb-6">
              Contracts, controls and engagement records.
            </h2>

            <p className="text-gray-700 text-base sm:text-lg leading-relaxed">
              Professional services often fail at the handoffs: a proposal changes, an approval is unclear, a milestone is interpreted differently, or a key decision is buried in email. Zoikorum is designed to make those handoffs explicit. Scope, version history, approvals, signatures, milestones, acceptance and relevant payment events can form a coherent engagement record.
            </p>
          </div>

          {/* Right Column: Live Engagement Record Card */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 bg-white rounded-3xl p-7 sm:p-9 border border-zinc-200 shadow-xl"
          >
            <div className="flex items-center justify-between pb-6 mb-6 border-b border-zinc-100">
              <h3 className="text-gray-900 text-xl font-bold">
                Engagement record
              </h3>
              <span className="px-3 py-1 rounded-full border border-zinc-200 text-gray-600 text-xs font-semibold">
                Example
              </span>
            </div>

            <div className="space-y-3.5">
              
              {/* Item 1 */}
              <div className="p-4 sm:p-5 rounded-2xl bg-stone-50 border border-zinc-200 flex items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-white border border-zinc-200 flex items-center justify-center text-teal-800 flex-shrink-0 shadow-xs">
                    <FileCode className="w-5 h-5 stroke-[1.8]" />
                  </div>
                  <div>
                    <h4 className="text-gray-900 font-bold text-base leading-snug">Scope version 3</h4>
                    <p className="text-gray-500 text-xs sm:text-sm">Replaces v2 · changes tracked</p>
                  </div>
                </div>
                <span className="px-3 py-1 rounded-full bg-zinc-200 text-gray-800 text-xs font-bold">
                  Current
                </span>
              </div>

              {/* Item 2 */}
              <div className="p-4 sm:p-5 rounded-2xl bg-stone-50 border border-zinc-200 flex items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-white border border-zinc-200 flex items-center justify-center text-teal-800 flex-shrink-0 shadow-xs">
                    <CheckCircle className="w-5 h-5 stroke-[1.8]" />
                  </div>
                  <div>
                    <h4 className="text-gray-900 font-bold text-base leading-snug">Approval</h4>
                    <p className="text-gray-500 text-xs sm:text-sm">VP and Legal · recorded with authority</p>
                  </div>
                </div>
                <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">
                  Approved
                </span>
              </div>

              {/* Item 3 */}
              <div className="p-4 sm:p-5 rounded-2xl bg-stone-50 border border-zinc-200 flex items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-white border border-zinc-200 flex items-center justify-center text-teal-800 flex-shrink-0 shadow-xs">
                    <FileCheck className="w-5 h-5 stroke-[1.8]" />
                  </div>
                  <div>
                    <h4 className="text-gray-900 font-bold text-base leading-snug">Agreement</h4>
                    <p className="text-gray-500 text-xs sm:text-sm">Signed by both parties</p>
                  </div>
                </div>
                <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">
                  Executed
                </span>
              </div>

              {/* Item 4 */}
              <div className="p-4 sm:p-5 rounded-2xl bg-stone-50 border border-zinc-200 flex items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-white border border-zinc-200 flex items-center justify-center text-teal-800 flex-shrink-0 shadow-xs">
                    <Award className="w-5 h-5 stroke-[1.8]" />
                  </div>
                  <div>
                    <h4 className="text-gray-900 font-bold text-base leading-snug">Milestone 1</h4>
                    <p className="text-gray-500 text-xs sm:text-sm">Accepted by buyer</p>
                  </div>
                </div>
                <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">
                  Accepted
                </span>
              </div>

            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
