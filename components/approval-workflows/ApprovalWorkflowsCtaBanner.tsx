"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";

export default function ApprovalWorkflowsCtaBanner() {
  return (
    <section className="w-full bg-[#F4F3EF] py-20">
      <div className="max-w-[1216px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-neutral-900 rounded-3xl overflow-hidden shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
            {/* Left Content Column (6 cols) */}
            <div className="lg:col-span-6 p-8 sm:p-12 lg:p-14 flex flex-col justify-center gap-6">
              {/* Badge */}
              <div className="flex items-center gap-2.5">
                <div className="w-4 h-px bg-emerald-300" />
                <span className="text-emerald-300 text-xs font-normal font-['Geist_Mono'] uppercase leading-5 tracking-widest">
                  GET STARTED
                </span>
              </div>

              {/* Headline */}
              <div className="flex flex-col gap-[0.55px]">
                <div className="text-white text-4xl sm:text-5xl font-semibold font-['Geist'] leading-[51.56px]">
                  Every decision,
                </div>
                <div className="text-white text-4xl sm:text-5xl font-normal font-['Instrument_Serif'] leading-[51.56px]">
                  to the right authority.
                </div>
              </div>

              <p className="text-gray-400 text-lg font-normal font-['Geist'] leading-7">
                See how approval plans, decision packets, and durable evidence fit your
                enterprise procurement workflows.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  href="/request-demo"
                  className="min-h-11 px-5 bg-white hover:bg-stone-100 text-gray-900 rounded-[10px] font-semibold font-['Geist'] text-base leading-6 transition-colors inline-flex items-center justify-center shadow-xs"
                >
                  Request Enterprise Demo
                </Link>

                <Link
                  href="/contracts-and-controls"
                  className="min-h-11 px-5 rounded-[10px] outline outline-1 outline-offset-[-1px] outline-gray-700 hover:outline-gray-500 text-white font-semibold font-['Geist'] text-base leading-6 transition-colors inline-flex items-center justify-center"
                >
                  Explore Contracts
                </Link>
              </div>
            </div>

            {/* Right Photo Column (6 cols) */}
            <div className="lg:col-span-6 relative w-full h-[480px] sm:h-[580px] lg:h-[700px] bg-stone-300 overflow-hidden">
              <Image
                src="/images/approval-workflows/image (23).png"
                alt="ZoikoRum Enterprise Governance Platform"
                fill
                className="object-cover object-center"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute left-3 bottom-3 px-2 pt-1 pb-[5px] bg-white/90 rounded-md shadow-[0px_4px_12px_0px_rgba(0,0,0,0.08)] backdrop-blur-xs flex items-center">
                <span className="text-gray-900 text-xs font-normal font-['Geist_Mono'] leading-4">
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

