"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function ApprovalWorkflowsCtaBanner() {
  return (
    <section className="w-full bg-[#F4F3EF] py-24">
      <div className="max-w-[1344px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#111822] rounded-[32px] overflow-hidden border border-slate-800 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
            {/* Left Content Column (7 cols) */}
            <div className="lg:col-span-6 p-8 sm:p-12 lg:p-16 flex flex-col justify-center">
              {/* Badge */}
              <div className="flex items-center gap-2.5 mb-6">
                <div className="w-4 h-px bg-emerald-300" />
                <span className="text-emerald-300 text-xs font-normal uppercase tracking-widest">
                  GET STARTED
                </span>
              </div>

              {/* Headline */}
              <h2 className="text-white text-4xl sm:text-5xl lg:text-6xl font-semibold font-['Geist'] leading-[1.08] tracking-tight">
                Every decision, <br />
                <span className="font-['Instrument_Serif'] font-normal italic text-emerald-200">
                  to the right authority.
                </span>
              </h2>

              <p className="text-gray-400 text-base sm:text-lg font-normal font-['Geist'] leading-relaxed mt-6 max-w-xl">
                See how approval plans, decision packets, and durable evidence fit your enterprise procurement workflows.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3.5 mt-8">
                <Link
                  href="/book-demo"
                  className="min-h-12 px-6 py-3 bg-white hover:bg-stone-100 text-gray-900 rounded-[10px] font-semibold font-['Geist'] text-base transition-colors inline-flex items-center gap-2 shadow-sm"
                >
                  <span>Request Enterprise Demo</span>
                  <ArrowRight className="size-4" />
                </Link>

                <Link
                  href="/contracts-and-controls"
                  className="min-h-12 px-6 py-3 bg-transparent hover:bg-slate-800/60 text-white rounded-[10px] outline outline-1 outline-slate-700 font-semibold font-['Geist'] text-base transition-colors inline-flex items-center justify-center"
                >
                  Explore Contracts &amp; Controls
                </Link>
              </div>
            </div>

            {/* Right Photo Column (6 cols) */}
            <div className="lg:col-span-6 relative w-full h-[400px] sm:h-[500px] lg:h-[620px] bg-slate-900 overflow-hidden">
              <Image
                src="/images/approval-workflows/image (23).png"
                alt="ZoikoRum Enterprise Governance Platform"
                fill
                className="object-cover object-center"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute left-6 bottom-6 px-3.5 py-1.5 bg-white/90 backdrop-blur-xs rounded-md shadow-xs border border-stone-200 max-w-[90%]">
                <span className="text-gray-900 text-xs font-normal">
                  ZoikoRum Enterprise Governance Platform
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
