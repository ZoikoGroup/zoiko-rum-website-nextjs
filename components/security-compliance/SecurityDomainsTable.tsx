"use client";

import React from "react";

interface DomainRow {
  domain: string;
  describes: string;
  doesntClaim: string;
}

const DOMAIN_DATA: DomainRow[] = [
  {
    domain: "Security",
    describes:
      "Secure identity, role-based access and traceable administrative actions are part of the design. Deeper proof lives in Security Overview and Security Routine.",
    doesntClaim:
      "Encryption, certifications, penetration test, threat detection, zero-trust or SLA claims.",
  },
  {
    domain: "Privacy",
    describes:
      "Data minimization and separation of public marketplace information from operational records. Details live in the Privacy Center.",
    doesntClaim:
      "Blanket residency, consent, deletion or regional-law claims.",
  },
  {
    domain: "Governance",
    describes:
      "Policy controls, approval authority, exceptions and versioned decisions support governed engagements.",
    doesntClaim:
      "That governance removes all risk or replaces your legal or procurement judgement.",
  },
  {
    domain: "Compliance & evidence",
    describes:
      "Engagement records, audit exports and legal routes can support review and record-keeping.",
    doesntClaim:
      "Universal legal compliance, certification or regulatory approval.",
  },
  {
    domain: "Responsible AI",
    describes:
      "AI may assist discovery, summaries, drafting and risk signals, with appropriate oversight.",
    doesntClaim:
      "Autonomous final decisions on selections, contracts, credentials, payments, disputes or exceptions.",
  },
  {
    domain: "Operational transparency",
    describes:
      "Status, disclosure, accessibility and support routes make operational trust inspectable.",
    doesntClaim:
      "Uptime percentages or incident-free claims.",
  },
];

export default function SecurityDomainsTable() {
  return (
    <section className="relative w-full bg-white text-[#0D1C27] px-6 sm:px-10 lg:px-16 xl:px-20 py-16 lg:py-24 overflow-hidden border-b border-gray-100">
      <div className="max-w-7xl w-full mx-auto">
        {/* Tag line */}
        <div className="flex items-center gap-2 mb-3">
          <span className="w-4 h-[2px] bg-[#0B6657]" />
          <span className="text-xs sm:text-[13px] font-bold text-[#0B6657] tracking-wide">
            Six trust domains
          </span>
        </div>

        {/* Heading */}
        <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#0D1C27] tracking-tight mb-3">
          What each domain means here, and what it doesn't.
        </h2>

        {/* Subtitle */}
        <p className="text-[#5A6A78] text-sm sm:text-base max-w-3xl leading-relaxed mb-10">
          Every public statement is qualified. Deeper proof lives on the specialist page for each domain.
        </p>

        {/* Table Container Card */}
        <div className="bg-white rounded-[24px] border border-gray-200/90 shadow-[0_4px_24px_rgba(0,0,0,0.03)] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-[13px]">
              <thead>
                <tr className="border-b border-gray-100 bg-[#FCFCFB]">
                  <th className="py-4 px-6 font-bold text-[#0D1C27] w-[20%]">
                    Domain
                  </th>
                  <th className="py-4 px-6 font-bold text-[#0D1C27] w-[45%]">
                    What ZoikoRum describes
                  </th>
                  <th className="py-4 px-6 font-bold text-[#0D1C27] w-[35%]">
                    What this page doesn't claim
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-[#3B4D5B]">
                {DOMAIN_DATA.map((row) => (
                  <tr
                    key={row.domain}
                    className="hover:bg-gray-50/50 transition-colors"
                  >
                    <td className="py-4 px-6 font-bold text-[#0D1C27] align-top">
                      {row.domain}
                    </td>
                    <td className="py-4 px-6 text-[#455A64] leading-relaxed align-top">
                      {row.describes}
                    </td>
                    <td className="py-4 px-6 text-[#5A6A78] leading-relaxed align-top">
                      {row.doesntClaim}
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
