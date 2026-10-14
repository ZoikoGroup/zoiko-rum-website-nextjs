"use client";

import React from "react";

type BadgeType =
  | "core"
  | "core-star"
  | "enhanced"
  | "conditional"
  | "conditional-custom"
  | "text";

interface TableCell {
  type: BadgeType;
  text?: string;
}

interface ComparisonRow {
  fn: string;
  essentials: TableCell;
  business: TableCell;
  enterprise: TableCell;
}

const COMPARISON_DATA: ComparisonRow[] = [
  {
    fn: "Search, shortlist and request proposals",
    essentials: { type: "core" },
    business: { type: "core" },
    enterprise: { type: "core" },
  },
  {
    fn: "Identity and eligibility workflow",
    essentials: { type: "core" },
    business: { type: "core" },
    enterprise: { type: "core" },
  },
  {
    fn: "Contract-first engagement activation",
    essentials: { type: "core" },
    business: { type: "core" },
    enterprise: { type: "core" },
  },
  {
    fn: "Funding and milestone release*",
    essentials: { type: "core-star" },
    business: { type: "core-star" },
    enterprise: { type: "core-star" },
  },
  {
    fn: "Structured issue and dispute intake",
    essentials: { type: "core" },
    business: { type: "core" },
    enterprise: { type: "core" },
  },
  {
    fn: "Engagement record and receipts",
    essentials: { type: "core" },
    business: { type: "core" },
    enterprise: { type: "core" },
  },
  {
    fn: "Workspaces and team invitations",
    essentials: { type: "text", text: "Single buyer" },
    business: { type: "enhanced" },
    enterprise: { type: "text", text: "Custom roles" },
  },
  {
    fn: "Multi-step approval chains",
    essentials: { type: "text", text: "—" },
    business: { type: "enhanced" },
    enterprise: { type: "conditional-custom" },
  },
  {
    fn: "Budgets, cost centers and reports",
    essentials: { type: "text", text: "Basic view" },
    business: { type: "enhanced" },
    enterprise: { type: "conditional-custom" },
  },
  {
    fn: "Consolidated subscription invoices",
    essentials: { type: "text", text: "—" },
    business: { type: "enhanced" },
    enterprise: { type: "conditional-custom" },
  },
  {
    fn: "Custom template and policy controls",
    essentials: { type: "text", text: "—" },
    business: { type: "text", text: "Template set" },
    enterprise: { type: "conditional-custom" },
  },
  {
    fn: "SSO / SCIM / user provisioning",
    essentials: { type: "text", text: "—" },
    business: { type: "text", text: "—" },
    enterprise: { type: "conditional" },
  },
  {
    fn: "Legal and compliance due-diligence pack",
    essentials: { type: "text", text: "Public trust info" },
    business: { type: "text", text: "Public trust info" },
    enterprise: { type: "text", text: "On request / agreement" },
  },
  {
    fn: "API, export and procurement integration",
    essentials: { type: "text", text: "—" },
    business: { type: "text", text: "Standard export" },
    enterprise: { type: "conditional" },
  },
  {
    fn: "Support",
    essentials: { type: "text", text: "Self-service" },
    business: { type: "text", text: "Standard support" },
    enterprise: { type: "text", text: "Contracted response / SLA" },
  },
];

function RenderCell({ cell }: { cell: TableCell }) {
  if (cell.type === "core") {
    return (
      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#D8EFE5] text-[#0B6657]">
        Core
      </span>
    );
  }
  if (cell.type === "core-star") {
    return (
      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#D8EFE5] text-[#0B6657]">
        Core*
      </span>
    );
  }
  if (cell.type === "enhanced") {
    return (
      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#E1ECF7] text-[#1D4ED8]">
        Enhanced
      </span>
    );
  }
  if (cell.type === "conditional") {
    return (
      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#FBEED6] text-[#B45309]">
        Conditional
      </span>
    );
  }
  if (cell.type === "conditional-custom") {
    return (
      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#FBEED6] text-[#B45309]">
        Conditional / custom
      </span>
    );
  }
  return (
    <span
      className={
        cell.text === "—"
          ? "text-gray-400 font-medium"
          : "text-[#4B5E6D] text-xs sm:text-[13px]"
      }
    >
      {cell.text}
    </span>
  );
}

export default function PricingPlanComparison() {
  return (
    <section className="relative w-full bg-[#F3F4F0] text-[#0D1C27] px-6 sm:px-10 lg:px-16 xl:px-20 py-16 lg:py-24 overflow-hidden">
      <div className="max-w-7xl w-full mx-auto">
        {/* Tag line */}
        <div className="flex items-center gap-2 mb-3">
          <span className="w-4 h-[2px] bg-[#0B6657]" />
          <span className="text-xs sm:text-[13px] font-bold text-[#0B6657] tracking-wide">
            Compare plans
          </span>
        </div>

        {/* Heading */}
        <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#0D1C27] tracking-tight mb-4">
          Core safety in every plan. Control that scales.
        </h2>

        {/* Legend Bar */}
        <div className="flex items-center gap-4 sm:gap-6 flex-wrap mb-8 text-xs sm:text-[13px]">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#D8EFE5] text-[#0B6657]">
              Core
            </span>
            <span className="text-[#5A6A78]">
              Baseline wherever the market is active
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#E1ECF7] text-[#1D4ED8]">
              Enhanced
            </span>
            <span className="text-[#5A6A78]">
              Commercial differentiation
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#FBEED6] text-[#B45309]">
              Conditional
            </span>
            <span className="text-[#5A6A78]">
              Only once integration and readiness are confirmed
            </span>
          </div>
        </div>

        {/* Table Container Card */}
        <div className="bg-white rounded-[24px] border border-gray-200/90 shadow-[0_4px_24px_rgba(0,0,0,0.03)] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-[13px]">
              <thead>
                <tr className="border-b border-gray-100 bg-[#FCFCFB]">
                  <th className="py-4 px-6 font-bold text-[#0D1C27] w-[37%]">
                    Function
                  </th>
                  <th className="py-4 px-6 font-bold text-[#0D1C27] w-[21%]">
                    Essentials
                  </th>
                  <th className="py-4 px-6 font-bold text-[#0D1C27] w-[21%]">
                    Business
                  </th>
                  <th className="py-4 px-6 font-bold text-[#0D1C27] w-[21%]">
                    Enterprise
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-[#3B4D5B]">
                {COMPARISON_DATA.map((row) => (
                  <tr
                    key={row.fn}
                    className="hover:bg-gray-50/50 transition-colors"
                  >
                    <td className="py-3.5 px-6 font-medium text-[#0D1C27]">
                      {row.fn}
                    </td>
                    <td className="py-3.5 px-6">
                      <RenderCell cell={row.essentials} />
                    </td>
                    <td className="py-3.5 px-6">
                      <RenderCell cell={row.business} />
                    </td>
                    <td className="py-3.5 px-6">
                      <RenderCell cell={row.enterprise} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
