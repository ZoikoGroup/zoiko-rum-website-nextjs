"use client";

import React from "react";

type EvidenceState =
  | "public"
  | "available"
  | "restricted"
  | "under-review"
  | "not-claimed";

interface ChecklistRow {
  material: string;
  state: EvidenceState;
  stateLabel: string;
  owner: string;
  version: string;
  access: string;
}

const CHECKLIST_DATA: ChecklistRow[] = [
  {
    material: "Security Overview",
    state: "public",
    stateLabel: "● Public",
    owner: "Security",
    version: "[Version / date]",
    access: "Anyone",
  },
  {
    material: "Data Protection",
    state: "public",
    stateLabel: "● Public",
    owner: "Privacy",
    version: "[Version / date]",
    access: "Anyone",
  },
  {
    material: "Privacy Center",
    state: "public",
    stateLabel: "● Public",
    owner: "Privacy & Legal",
    version: "[Version / date]",
    access: "Anyone",
  },
  {
    material: "Governance & auditability detail",
    state: "available",
    stateLabel: "Available on request",
    owner: "Product",
    version: "[Version / date]",
    access: "Enterprise review",
  },
  {
    material: "Security assessment material",
    state: "restricted",
    stateLabel: "Restricted",
    owner: "Security",
    version: "[Version / date]",
    access: "Authorized reviewers",
  },
  {
    material: "Responsible AI documentation",
    state: "under-review",
    stateLabel: "Under review",
    owner: "AI governance",
    version: "—",
    access: "Not yet published",
  },
  {
    material: "Certifications",
    state: "not-claimed",
    stateLabel: "Not claimed",
    owner: "—",
    version: "—",
    access: "—",
  },
];

function RenderStateBadge({ row }: { row: ChecklistRow }) {
  if (row.state === "public") {
    return (
      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#D8EFE5] text-[#0B6657]">
        {row.stateLabel}
      </span>
    );
  }
  if (row.state === "available") {
    return (
      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#E1ECF7] text-[#1D4ED8]">
        {row.stateLabel}
      </span>
    );
  }
  if (row.state === "restricted") {
    return (
      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#EAECEB] text-[#3B4D5B]">
        {row.stateLabel}
      </span>
    );
  }
  if (row.state === "under-review") {
    return (
      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#FBEED6] text-[#B45309]">
        {row.stateLabel}
      </span>
    );
  }
  return (
    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border border-gray-300 text-gray-500 bg-white">
      {row.stateLabel}
    </span>
  );
}

export default function SecurityReviewChecklist() {
  return (
    <section className="relative w-full bg-[#F3F4F0] text-[#0D1C27] px-6 sm:px-10 lg:px-16 xl:px-20 py-16 lg:py-24 overflow-hidden">
      <div className="max-w-7xl w-full mx-auto">
        {/* Tag line */}
        <div className="flex items-center gap-2 mb-3">
          <span className="w-4 h-[2px] bg-[#0B6657]" />
          <span className="text-xs sm:text-[13px] font-bold text-[#0B6657] tracking-wide">
            Enterprise security review
          </span>
        </div>

        {/* Heading */}
        <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#0D1C27] tracking-tight mb-3">
          Need deeper assurance for procurement or security review?
        </h2>

        {/* Subtitle */}
        <p className="text-[#5A6A78] text-sm sm:text-base leading-relaxed mb-10 max-w-2xl">
          Use the approved enterprise diligence route to request current, authorized material.
        </p>

        {/* Table Container Card */}
        <div className="bg-white rounded-[24px] border border-gray-200/90 shadow-[0_4px_24px_rgba(0,0,0,0.03)] overflow-hidden">
          <div className="p-6 pb-4 border-b border-gray-100">
            <h3 className="text-base font-bold text-[#0D1C27]">
              Security review checklist
            </h3>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-[13px]">
              <thead>
                <tr className="border-b border-gray-100 bg-[#FCFCFB]">
                  <th className="py-4 px-6 font-bold text-[#0D1C27] w-[24%]">
                    Material
                  </th>
                  <th className="py-4 px-6 font-bold text-[#0D1C27] w-[22%]">
                    Evidence state
                  </th>
                  <th className="py-4 px-6 font-bold text-[#0D1C27] w-[18%]">
                    Owner
                  </th>
                  <th className="py-4 px-6 font-bold text-[#0D1C27] w-[18%]">
                    Version / reviewed
                  </th>
                  <th className="py-4 px-6 font-bold text-[#0D1C27] w-[18%]">
                    Access
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-[#3B4D5B]">
                {CHECKLIST_DATA.map((row) => (
                  <tr
                    key={row.material}
                    className="hover:bg-gray-50/50 transition-colors"
                  >
                    <td className="py-4 px-6 font-bold text-[#0D1C27]">
                      {row.material}
                    </td>
                    <td className="py-4 px-6">
                      <RenderStateBadge row={row} />
                    </td>
                    <td className="py-4 px-6 text-[#455A64]">
                      {row.owner}
                    </td>
                    <td className="py-4 px-6 text-[#5A6A78]">
                      {row.version}
                    </td>
                    <td className="py-4 px-6 text-[#5A6A78]">
                      {row.access}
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
