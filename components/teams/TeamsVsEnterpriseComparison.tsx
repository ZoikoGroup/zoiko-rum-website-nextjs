"use client";

import React from "react";

const COMPARISON_ROWS = [
  {
    need: "Find professional expertise",
    forTeams: "Primary",
    forTeamsHighlight: true,
    forEnterprises: "Primary",
    forEnterprisesHighlight: true,
  },
  {
    need: "Shared requirement and shortlist",
    forTeams: "Primary",
    forTeamsHighlight: true,
    forEnterprises: "Supported in program context",
    forEnterprisesHighlight: false,
  },
  {
    need: "Small-group collaboration",
    forTeams: "Primary",
    forTeamsHighlight: true,
    forEnterprises: "Supported",
    forEnterprisesHighlight: false,
  },
  {
    need: "Engagement visibility",
    forTeams: "Primary",
    forTeamsHighlight: true,
    forEnterprises: "Portfolio and engagement visibility",
    forEnterprisesHighlight: false,
  },
  {
    need: "Formal approval state",
    forTeams: "Read and route where configured",
    forTeamsHighlight: false,
    forEnterprises: "Organization-wide governance and routing",
    forEnterprisesHighlight: false,
  },
  {
    need: "Policy profiles",
    forTeams: "Not authored here",
    forTeamsHighlight: false,
    forEnterprises: "Primary",
    forEnterprisesHighlight: true,
  },
  {
    need: "SSO and identity integrations",
    forTeams: "Not included",
    forTeamsHighlight: false,
    forEnterprises: "Enterprise path",
    forEnterprisesHighlight: true,
  },
  {
    need: "Cross-team portfolio",
    forTeams: "Light team history only",
    forTeamsHighlight: false,
    forEnterprises: "Primary",
    forEnterprisesHighlight: true,
  },
  {
    need: "Procurement pack and security review",
    forTeams: "Link to Enterprise",
    forTeamsHighlight: false,
    forEnterprises: "Primary",
    forEnterprisesHighlight: true,
  },
  {
    need: "Complex exception governance",
    forTeams: "Link to Enterprise",
    forTeamsHighlight: false,
    forEnterprises: "Primary",
    forEnterprisesHighlight: true,
  },
] as const;

export default function TeamsVsEnterpriseComparison() {
  return (
    <section className="relative w-full bg-[#FFFFFF] text-[#0E2430] px-6 md:px-12 lg:px-20 py-16 lg:py-24 overflow-hidden">
      <div className="max-w-7xl w-full mx-auto flex flex-col items-start text-left">
        {/* Section Header */}
        <div className="max-w-3xl mb-12 flex flex-col items-start text-left">
          <div className="flex items-center space-x-2 mb-4">
            <span className="w-6 h-[2px] bg-[#0B6657]" />
            <span className="text-xs md:text-sm font-semibold tracking-wide text-[#0B6657] uppercase">
              Teams vs Enterprise
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.15] tracking-tight text-[#0E2430] mb-4">
            Start with the team. Add organization-wide governance when you need
            it.
          </h2>

          <p className="text-gray-600 text-base md:text-lg leading-relaxed">
            For Teams covers shared sourcing and engagement coordination. For
            Enterprises adds organization-wide policy, identity, authority and
            portfolio controls.
          </p>
        </div>

        {/* Comparison Table */}
        <div className="w-full bg-white rounded-3xl border border-gray-200/80 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[640px]">
              {/* Table Header */}
              <thead>
                <tr className="border-b border-gray-200 text-sm">
                  <th className="py-5 px-6 font-bold text-[#0E2430] w-1/3">
                    Need
                  </th>
                  <th className="py-5 px-6 font-bold text-[#0E2430] w-1/3 bg-[#EEF7F2] border-x border-gray-200/60">
                    <div className="flex items-center space-x-2">
                      <span>For Teams</span>
                      <span className="px-2 py-0.5 text-[11px] font-medium rounded-full bg-[#C7E3D5] text-[#0B6657]">
                        You're here
                      </span>
                    </div>
                  </th>
                  <th className="py-5 px-6 font-bold text-[#0E2430] w-1/3">
                    For Enterprises
                  </th>
                </tr>
              </thead>

              {/* Table Body */}
              <tbody className="divide-y divide-gray-100 text-xs sm:text-sm">
                {COMPARISON_ROWS.map((row, index) => (
                  <tr
                    key={index}
                    className="hover:bg-gray-50/50 transition-colors"
                  >
                    {/* Need Column */}
                    <td className="py-4 px-6 font-semibold text-[#0E2430]">
                      {row.need}
                    </td>

                    {/* For Teams Column (Highlighted Background) */}
                    <td className="py-4 px-6 bg-[#EEF7F2] border-x border-gray-200/60">
                      <span
                        className={
                          row.forTeamsHighlight
                            ? "font-bold text-[#0B6657]"
                            : "text-gray-600"
                        }
                      >
                        {row.forTeams}
                      </span>
                    </td>

                    {/* For Enterprises Column */}
                    <td className="py-4 px-6 text-gray-600">
                      <span
                        className={
                          row.forEnterprisesHighlight
                            ? "font-bold text-[#0B6657]"
                            : "text-gray-600"
                        }
                      >
                        {row.forEnterprises}
                      </span>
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
