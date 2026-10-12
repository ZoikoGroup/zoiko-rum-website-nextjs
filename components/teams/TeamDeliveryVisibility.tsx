"use client";

import React from "react";
import Image from "next/image";

const MILESTONES = [
  {
    id: "1",
    title: "FP&A baseline & KPI pack",
    meta: "Evidence linked · accepted by Alex",
    status: "Accepted",
    statusStyle: "bg-[#E2F0E8] text-[#0B6657]",
  },
  {
    id: "2",
    title: "Board-ready financial controls",
    meta: "Evidence submitted · acceptance authority: Alex",
    status: "Awaiting acceptance",
    statusStyle: "bg-[#FEF3C7] text-[#92400E]",
  },
  {
    id: "3",
    title: "Investor diligence readiness",
    meta: "Scope changed by CR-1 · engagement now SOW v3",
    status: "Not started",
    statusStyle: "bg-gray-100 text-gray-600",
  },
] as const;

const CHANGE_STATUSES = [
  { label: "Requested", style: "bg-[#E0F2FE] text-[#0369A1]" },
  { label: "Approved", style: "bg-[#E2F0E8] text-[#0B6657]" },
  { label: "Rejected", style: "bg-[#FEE2E2] text-[#991B1B]" },
  { label: "Superseded", style: "bg-gray-100 text-gray-600" },
] as const;

export default function TeamDeliveryVisibility() {
  return (
    <section className="relative w-full bg-white text-[#0E2430] px-6 md:px-12 lg:px-20 py-16 lg:py-24 overflow-hidden">
      <div className="max-w-7xl w-full mx-auto flex flex-col items-start text-left">
        {/* Section Header */}
        <div className="max-w-3xl mb-12 flex flex-col items-start text-left">
          <div className="flex items-center space-x-2 mb-4">
            <span className="w-6 h-[2px] bg-[#0B6657]" />
            <span className="text-xs md:text-sm font-semibold tracking-wide text-[#0B6657] uppercase">
              Delivery, change & payment visibility
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.15] tracking-tight text-[#0E2430] mb-4">
            See what is happening next, and route consequential actions to the
            controls that own them.
          </h2>

          <p className="text-gray-600 text-base md:text-lg leading-relaxed">
            Milestone, change and payment states appear at the level your role
            permits. Payment features vary by market and program.
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch w-full">
          {/* Left Column: UI Cards & Statuses */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
            {/* Milestones Card */}
            <div className="bg-white rounded-2xl border border-gray-200/80 p-6 shadow-sm divide-y divide-gray-100">
              {MILESTONES.map((item, index) => (
                <div
                  key={index}
                  className={`flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                    index !== 0 ? "pt-4" : ""
                  } ${index !== MILESTONES.length - 1 ? "pb-4" : ""}`}
                >
                  <div className="flex flex-col items-start text-left">
                    <h3 className="font-bold text-sm md:text-base text-[#0E2430]">
                      {item.id} · {item.title}
                    </h3>
                    <p className="text-xs text-gray-500 mt-0.5">
                      {item.meta}
                    </p>
                  </div>
                  <span
                    className={`inline-flex items-center justify-center px-3 py-1 rounded-full text-xs font-semibold shrink-0 ${item.statusStyle}`}
                  >
                    {item.status}
                  </span>
                </div>
              ))}
            </div>

            {/* Bottom Row: Change Status & Dispute */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Change status Box */}
              <div className="bg-white rounded-2xl border border-gray-200/80 p-6 shadow-sm flex flex-col items-start text-left">
                <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">
                  Change status
                </h4>
                <div className="flex flex-wrap gap-2">
                  {CHANGE_STATUSES.map((badge, idx) => (
                    <span
                      key={idx}
                      className={`px-2.5 py-1 rounded-md text-xs font-semibold ${badge.style}`}
                    >
                      {badge.label}
                    </span>
                  ))}
                </div>
              </div>

              {/* Dispute & refund Box */}
              <div className="bg-white rounded-2xl border border-gray-200/80 p-6 shadow-sm flex flex-col items-start text-left">
                <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
                  Dispute & refund
                </h4>
                <p className="text-xs text-gray-600 leading-relaxed">
                  An active case shows an indicator and links to its own
                  process. Outcomes are never inferred here.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Image */}
          <div className="lg:col-span-6 flex items-center justify-center w-full">
            <div className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden">
              <Image
                src="/images/teams/6.png"
                alt="Delivery, change and payment visibility dashboard showing interactive workstation controls and milestone statuses"
                fill
                className="object-cover"
                sizes="(max-w-7xl) 100vw, 50vw"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
