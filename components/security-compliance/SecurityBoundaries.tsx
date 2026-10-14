"use client";

import React from "react";
import { Check, X } from "lucide-react";

const PRINCIPLES = [
  {
    title: "Secure identity",
    description:
      "Sensitive workflows tied to authenticated actors and defined identity states.",
  },
  {
    title: "Role-based access",
    description:
      "Approval authority and executive functions depend on defined roles, scoped in reasons.",
  },
  {
    title: "Data minimization",
    description:
      "Collect and display only what the marketplace or engagement purpose needs.",
  },
  {
    title: "Separation of contexts",
    description:
      "Public marketplace information and operational records stay separate.",
  },
  {
    title: "Traceable administration",
    description:
      "Material administration actions are attributable and reviewable where supported.",
  },
  {
    title: "Evidence before claim",
    description:
      "Every published assurance claim references a source, an evidence trail and a review process.",
  },
];

export default function SecurityBoundaries() {
  return (
    <section className="relative w-full bg-[#F3F4F0] text-[#0D1C27] px-6 sm:px-10 lg:px-16 xl:px-20 py-16 lg:py-24 overflow-hidden border-b border-gray-200/70">
      <div className="max-w-7xl w-full mx-auto">
        {/* Tag line */}
        <div className="flex items-center gap-2 mb-3">
          <span className="w-4 h-[2px] bg-[#0B6657]" />
          <span className="text-xs sm:text-[13px] font-bold text-[#0B6657] tracking-wide">
            Security & privacy foundation
          </span>
        </div>

        {/* Heading */}
        <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#0D1C27] tracking-tight mb-3">
          Security and privacy start with clear boundaries.
        </h2>

        {/* Subtitle */}
        <p className="text-[#5A6A78] text-sm sm:text-base leading-relaxed mb-10">
          Six principles, described at a high level. Implementation detail belongs on the specialist pages.
        </p>

        {/* Top 2 Showcase Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Card 1: Identity -> Role -> Action Flow */}
          <div className="bg-white rounded-2xl p-6 sm:p-7 border border-gray-200/90 shadow-[0_2px_12px_rgba(0,0,0,0.03)] flex flex-col justify-between">
            <div>
              <span className="text-xs font-bold text-[#5A6A78] uppercase tracking-wider block mb-4">
                Secure identity &rarr; role &rarr; action
              </span>

              {/* Flow Steps Pills */}
              <div className="flex items-center gap-2 sm:gap-3 flex-wrap mb-6 text-xs sm:text-[13px] font-semibold text-[#0D1C27]">
                <span className="px-3 py-1.5 rounded-full bg-[#F1F3F0] border border-gray-200">
                  Authenticated actor
                </span>
                <span className="text-gray-400">&rarr;</span>
                <span className="px-3 py-1.5 rounded-full bg-[#F1F3F0] border border-gray-200">
                  Staffed role
                </span>
                <span className="text-gray-400">&rarr;</span>
                <span className="px-3 py-1.5 rounded-full bg-[#E3F1EA] text-[#0B6657] border border-[#CCE5D9]">
                  Permitted action
                </span>
              </div>
            </div>

            {/* Two Column Check / Cross Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-gray-100 text-xs sm:text-[13px]">
              <div className="space-y-2.5">
                <div className="flex items-center gap-2 text-[#2C3E4D]">
                  <Check className="w-4 h-4 text-[#10D096] shrink-0 stroke-[2.5]" />
                  <span>Approver can approve their scope</span>
                </div>
                <div className="flex items-center gap-2 text-[#2C3E4D]">
                  <Check className="w-4 h-4 text-[#10D096] shrink-0 stroke-[2.5]" />
                  <span>Viewer reads permitted data</span>
                </div>
              </div>

              <div className="space-y-2.5">
                <div className="flex items-center gap-2 text-[#64748B]">
                  <X className="w-4 h-4 text-gray-400 shrink-0 stroke-[2.5]" />
                  <span>Collaborator can't approve</span>
                </div>
                <div className="flex items-center gap-2 text-[#64748B]">
                  <X className="w-4 h-4 text-gray-400 shrink-0 stroke-[2.5]" />
                  <span>Viewer can't see masked fields</span>
                </div>
              </div>
            </div>
          </div>

          {/* Card 2: Separation of Contexts */}
          <div className="bg-white rounded-2xl p-6 sm:p-7 border border-gray-200/90 shadow-[0_2px_12px_rgba(0,0,0,0.03)] flex flex-col justify-between">
            <div>
              <span className="text-xs font-bold text-[#5A6A78] uppercase tracking-wider block mb-4">
                Separation of contexts
              </span>

              {/* Side-by-Side Surface Blocks */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Block A: Public Marketplace */}
                <div className="bg-[#E3F1EA] rounded-xl p-4 border border-[#CCE5D9]">
                  <h4 className="text-xs sm:text-sm font-bold text-[#0D1C27] mb-1.5">
                    Public marketplace
                  </h4>
                  <p className="text-xs text-[#2C3E4D] leading-relaxed">
                    Profiles, services, verified status, public marketplace safety.
                  </p>
                </div>

                {/* Block B: Operational Records */}
                <div className="bg-[#EAECEB] rounded-xl p-4 border border-gray-200">
                  <h4 className="text-xs sm:text-sm font-bold text-[#0D1C27] mb-1.5">
                    Operational records
                  </h4>
                  <p className="text-xs text-[#2C3E4D] leading-relaxed">
                    Contracts, payments, evidence, approvals, identity documents.
                  </p>
                </div>
              </div>
            </div>

            <p className="text-xs text-[#718796] mt-4 pt-4 border-t border-gray-100">
              Two different data surfaces, never treated as one.
            </p>
          </div>
        </div>

        {/* Bottom 6 Principles (3x2 Grid) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {PRINCIPLES.map((p) => (
            <div
              key={p.title}
              className="bg-white rounded-2xl p-5 sm:p-6 border border-gray-200/90 shadow-[0_2px_12px_rgba(0,0,0,0.02)] flex flex-col justify-start"
            >
              <h3 className="text-sm sm:text-[15px] font-bold text-[#0D1C27] mb-1.5">
                {p.title}
              </h3>
              <p className="text-xs sm:text-[13px] text-[#5A6A78] leading-relaxed">
                {p.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
