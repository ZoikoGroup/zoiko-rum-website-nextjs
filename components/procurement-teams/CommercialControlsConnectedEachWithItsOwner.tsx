"use client";

import React from "react";
import Image from "next/image";

export default function CommercialControlsConnectedEachWithItsOwner() {
  const commercialRows = [
    {
      area: "Contract / SOW",
      procurementView:
        "Current version, execution state, material change state, specialist link.",
      boundary: "Contracts owns text, versions and execution.",
    },
    {
      area: "Milestones",
      procurementView: "High-level delivery/acceptance state where relevant.",
      boundary: "Milestones owns acceptance truth.",
    },
    {
      area: "Change",
      procurementView:
        "Change order/amendment status and whether re-evaluation or reapproval is required.",
      boundary: 'No client-side "minor/material" inference.',
    },
    {
      area: "Payment state",
      procurementView:
        "Funding/release/hold/refund/payout status where supported.",
      boundary: "Payments owns money movement.",
    },
    {
      area: "Dispute / cancellation",
      procurementView: "Linked case state where applicable.",
      boundary: "Dispute/Refund domains own outcomes.",
    },
  ];

  return (
    <section className="bg-white text-[#1A1A1A] py-24 px-6 md:px-12 flex flex-col items-center justify-start font-sans antialiased overflow-hidden">
      <div className="max-w-7xl w-full flex flex-col">
        {/* Top Header Section */}
        <div className="mb-16">
          {/* Top Tag */}
          <div className="flex items-center gap-3 mb-6">
            <span className="w-6 h-[1px] bg-[#0A6660]"></span>
            <span className="text-[#0A6660] text-xs font-semibold tracking-[0.2em] uppercase">
              CONTRACTS, CHANGE &amp; PAYMENT STATE
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold text-left tracking-tight max-w-2xl leading-[1.08]">
            Commercial controls, connected —{" "}
            <span className="text-[#0A6660] font-semibold block sm:inline">
              each with its owner.
            </span>
          </h1>
        </div>

        {/* Main Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start w-full">
          {/* Left Column: Image & Dark Boundary Note Box */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="relative rounded-3xl overflow-hidden aspect-[4/3] sm:aspect-[16/11] w-full bg-neutral-200 border border-[#E6E2D8] shadow-sm">
              <Image
                src="/images/pro/10.png"
                alt="Commercial controls and contracts team meeting"
                fill
                className="object-cover"
              />
            </div>

            {/* Dark Boundary Note Card */}
            <div className="bg-[#0B0F17] rounded-3xl p-6 sm:p-8 text-white shadow-md border border-[#1F2937] flex flex-col gap-2">
              <span className="font-mono text-[9px] text-[#36B3A8] tracking-widest uppercase font-semibold">
                BOUNDARY
              </span>
              <p className="text-xs sm:text-sm text-[#9CA3AF] leading-relaxed">
                Payments owns money movement. A release is never the same as a
                completed professional payout.
              </p>
            </div>
          </div>

          {/* Right Column: Structured Commercial Controls Table */}
          <div className="lg:col-span-7 bg-white rounded-3xl border border-[#E6E2D8] shadow-sm overflow-hidden flex flex-col">
            {/* Table Header */}
            <div className="grid grid-cols-12 px-6 py-4 border-b border-[#E6E2D8] text-[10px] font-mono font-semibold text-[#777777] uppercase tracking-wider">
              <div className="col-span-3">Area</div>
              <div className="col-span-5">Procurement view</div>
              <div className="col-span-4">Boundary</div>
            </div>

            {/* Table Rows */}
            <div className="flex flex-col">
              {commercialRows.map((row, index) => (
                <div
                  key={index}
                  className="grid grid-cols-12 px-6 py-5 border-b border-[#F2EFE9] last:border-0 items-center text-xs sm:text-sm hover:bg-[#F9F8F5]/50 transition-colors"
                >
                  <div className="col-span-3 font-semibold text-[#1A1A1A]">
                    {row.area}
                  </div>
                  <div className="col-span-5 text-[#555555] pr-4 leading-relaxed">
                    {row.procurementView}
                  </div>
                  <div className="col-span-4 text-[#777777] leading-relaxed">
                    {row.boundary}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
