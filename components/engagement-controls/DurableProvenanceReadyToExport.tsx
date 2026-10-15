"use client";

import React from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

export default function DurableProvenanceReadyToExport() {
  const auditEvents = [
    {
      id: "[11]",
      title: "Control evaluated",
      status: "Ready",
      statusStyle: "bg-[#EAF2F0] text-[#0A6660] border-[#C5DFDC]",
      meta: "Professional eligibility · source: Trust & Verification · actor: system",
    },
    {
      id: "[12]",
      title: "Approval requested",
      status: "Pending",
      statusStyle: "bg-[#FEF3C7] text-[#92400E] border-[#FDE68A]",
      meta: "Budget approval · source: Approval Workflows · owner: Budget owner",
    },
    {
      id: "[13]",
      title: "Material change detected",
      status: "Stale",
      statusStyle: "bg-[#FEF3C7] text-[#92400E] border-[#FDE68A]",
      meta: "SOW v4 → v5 · prior scope review superseded · source: Contracts",
    },
    {
      id: "[14]",
      title: "Exception requested",
      status: "Scoped",
      statusStyle: "bg-[#F3F4F6] text-[#4B5563] border-[#E5E7EB]",
      meta: "Contract scope review · this engagement only · reason recorded",
    },
    {
      id: "[15]",
      title: "Export handoff",
      status: "",
      statusStyle: "",
      meta: "Evidence package via Records & Exports — no separate ledger on this page.",
    },
  ];

  return (
    <section className="bg-white text-[#1A1A1A] py-24 px-6 md:px-12 flex flex-col items-center justify-start font-sans antialiased overflow-hidden">
      <div className="max-w-7xl w-full flex flex-col">
        {/* Top Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            {/* Top Tag */}
            <div className="flex items-center gap-3 mb-6">
              <span className="w-6 h-[1px] bg-[#0A6660]"></span>
              <span className="text-[#0A6660] text-xs font-semibold tracking-[0.2em] uppercase">
                EVIDENCE &amp; AUDITABILITY
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold text-left tracking-tight max-w-2xl leading-[1.08]">
              Durable provenance,{" "}
              <span className="text-[#0A6660] font-semibold block sm:inline">
                ready to export.
              </span>
            </h1>
          </div>

          {/* Right Action Link */}
          <a
            href="#"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#1A1A1A] hover:text-[#0A6660] transition-colors self-start md:self-auto mb-2"
          >
            Records &amp; Exports
            <ArrowRight className="w-4 h-4 text-[#0A6660]" />
          </a>
        </div>

        {/* Main Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center w-full">
          {/* Left Column: Hero Image */}
          <div className="lg:col-span-5 relative rounded-3xl overflow-hidden aspect-[4/3] sm:aspect-[16/11] lg:aspect-square w-full bg-neutral-200 border border-[#E6E2D8] shadow-sm">
            <Image
              src="/images/eng/14.png"
              alt="Durable provenance evidence audit log"
              fill
              className="object-cover"
            />
          </div>

          {/* Right Column: Timeline Audit Trail */}
          <div className="lg:col-span-7 flex flex-col pl-0 lg:pl-6">
            <div className="relative flex flex-col">
              {/* Vertical Timeline Connecting Line */}
              <div className="absolute top-3 bottom-8 left-[65px] sm:left-[65px] w-[1px] bg-[#E6E2D8] z-0" />

              {auditEvents.map((event, index) => (
                <div
                  key={index}
                  className="relative z-10 flex items-start gap-4 sm:gap-6 mb-8 last:mb-0 group"
                >
                  {/* Event Index Code */}
                  <span className="font-mono text-xs font-semibold text-[#9CA3AF] w-8 pt-0.5 text-right flex-shrink-0">
                    {event.id}
                  </span>

                  {/* Timeline Node Icon Circle */}
                  <div className="w-5 h-5 rounded-full border-2 border-[#0A6660] bg-white flex items-center justify-center flex-shrink-0 mt-0.5 group-hover:scale-110 transition-transform">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#0A6660]" />
                  </div>

                  {/* Event Details Content */}
                  <div className="flex flex-col gap-1 pt-0.5">
                    <div className="flex items-center gap-3 flex-wrap">
                      <h3 className="text-xs sm:text-sm font-semibold text-[#1A1A1A]">
                        {event.title}
                      </h3>
                      {event.status && (
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono font-medium border ${event.statusStyle}`}
                        >
                          {event.status}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-[#666666] leading-relaxed">
                      {event.meta}
                    </p>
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
