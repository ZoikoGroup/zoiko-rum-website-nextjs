"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface ComparisonRow {
  dimension: string;
  startups: string;
  teams: string;
  enterprises: string;
}

const COMPARISON_ROWS: ComparisonRow[] = [
  {
    dimension: "Primary need",
    startups: "Defined specialist expertise without permanent headcount.",
    teams: "Repeatable shared access to vetted expertise.",
    enterprises:
      "Govern external professional services across teams and risk profiles.",
  },
  {
    dimension: "Collaboration",
    startups: "Small buying group with simple shared context.",
    teams:
      "Shared shortlists, team roles, engagement visibility, consolidated records.",
    enterprises:
      "Formal role and authority controls across the organization.",
  },
  {
    dimension: "Policy & approval",
    startups: "Only when configured or required.",
    teams: "Lightweight where applicable.",
    enterprises:
      "Policy profiles, approval workflows, exceptions, governance.",
  },
  {
    dimension: "Technology",
    startups: "Core marketplace and engagement workflow.",
    teams: "Team-oriented coordination.",
    enterprises: "SSO, integrations, reporting and exports where supported.",
  },
];

export default function StartupGrowWithoutReplatforming() {
  return (
    <section className="relative w-full bg-white text-[#0A1922] px-6 sm:px-10 lg:px-20 py-28 border-t border-gray-100">
      <div className="max-w-[1136px] w-full mx-auto">
        {/* Eyebrow */}
        <div className="flex items-center gap-2 mb-4">
          <span className="w-5 h-[2px] bg-[#0B6657]" />
          <span className="text-xs md:text-sm font-semibold tracking-wide text-[#0B6657]">
            Grow without replatforming
          </span>
        </div>

        {/* Heading & Lede */}
        <div className="max-w-3xl mb-14">
          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-bold text-[#0A1922] tracking-tight leading-[1.15] mb-5">
            Start small. Add control when you need it.
          </h2>
          <p className="text-gray-600 text-base md:text-lg leading-relaxed font-normal">
            Need shared sourcing across a team? Explore For Teams. Need organization-wide policy, approvals, integrations or portfolio oversight? Explore For Enterprises.
          </p>
        </div>

        {/* Comparison Table */}
        <div className="overflow-x-auto rounded-3xl border border-gray-200/90 shadow-sm bg-white">
          <table className="w-full text-left border-collapse min-w-[760px]">
            <thead>
              <tr className="border-b border-gray-200/80 bg-gray-50/70">
                <th className="py-5 px-6 text-xs font-bold uppercase tracking-wider text-gray-500 w-[22%]">
                  Dimension
                </th>
                {/* Highlighted Startups Column */}
                <th className="py-5 px-6 w-[26%] bg-[#E8F8F2] border-x border-[#10D096]/30">
                  <div className="flex items-center justify-between">
                    <span className="text-base font-bold text-[#0B6657]">
                      For Startups
                    </span>
                    <span className="text-[11px] font-bold uppercase tracking-wider bg-[#0B6657] text-white px-2.5 py-0.5 rounded-full">
                      You’re here
                    </span>
                  </div>
                </th>
                <th className="py-5 px-6 text-base font-bold text-[#0A1922] w-[26%]">
                  <div className="flex items-center justify-between">
                    <span>For Teams</span>
                    <Link
                      href="/teams"
                      className="text-xs text-[#0B6657] hover:underline flex items-center font-semibold"
                    >
                      <span>Explore</span>
                      <ArrowRight className="w-3 h-3 ml-1" />
                    </Link>
                  </div>
                </th>
                <th className="py-5 px-6 text-base font-bold text-[#0A1922] w-[26%]">
                  <div className="flex items-center justify-between">
                    <span>For Enterprises</span>
                    <Link
                      href="/enterprises"
                      className="text-xs text-[#0B6657] hover:underline flex items-center font-semibold"
                    >
                      <span>Explore</span>
                      <ArrowRight className="w-3 h-3 ml-1" />
                    </Link>
                  </div>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200/80">
              {COMPARISON_ROWS.map((row, idx) => (
                <tr key={idx} className="hover:bg-gray-50/50 transition-colors">
                  <td className="py-5 px-6 text-sm font-bold text-[#0A1922]">
                    {row.dimension}
                  </td>
                  <td className="py-5 px-6 text-sm text-gray-800 bg-[#E8F8F2]/40 border-x border-[#10D096]/20 leading-relaxed font-medium">
                    {row.startups}
                  </td>
                  <td className="py-5 px-6 text-sm text-gray-600 leading-relaxed">
                    {row.teams}
                  </td>
                  <td className="py-5 px-6 text-sm text-gray-600 leading-relaxed">
                    {row.enterprises}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
