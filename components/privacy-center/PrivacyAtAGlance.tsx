"use client";

import React from "react";
import Image from "next/image";

interface OwnershipRow {
  source: string;
  owns: string;
  doesNotOwn: string;
}

interface DefinitionCard {
  title: string;
  means: string;
  not: string;
}

const OWNERSHIP_ROWS: OwnershipRow[] = [
  {
    source: "Privacy Center",
    owns: "Orientation, action routing, approved request/preference entry points, notices index",
    doesNotOwn: "New legal terms, universal rights, technical security",
  },
  {
    source: "Privacy Policy / notice",
    owns: "Authoritative privacy disclosure for its approved scope",
    doesNotOwn: "Product settings UX or technical architecture",
  },
  {
    source: "Data Protection",
    owns: "Technical/operational lifecycle, minimization, access, retention, location",
    doesNotOwn: "Statutory rights or legal notice",
  },
  {
    source: "Security Overview",
    owns: "Platform security architecture and evidence routes",
    doesNotOwn: "Privacy rights or legal disclosure",
  },
  {
    source: "Responsible Disclosure",
    owns: "Security vulnerability reporting",
    doesNotOwn: "General privacy rights or account support",
  },
  {
    source: "Records & Exports",
    owns: "Permissioned product/engagement record packages",
    doesNotOwn: "A complete legal privacy-access response by default",
  },
  {
    source: "Account / Profile",
    owns: "Product data and visibility controls",
    doesNotOwn: "Universal legal deletion/access entitlement",
  },
] as const;

const DEFINITION_CARDS: DefinitionCard[] = [
  {
    title: "Privacy Center",
    means: "One place to find the right information or action.",
    not: "One notice covering every user.",
  },
  {
    title: "Privacy request",
    means: "A request through the approved process.",
    not: "Immediate completion.",
  },
  {
    title: "Preference",
    means: "A control with source-defined scope.",
    not: "Exercising every right.",
  },
  {
    title: "Account closure",
    means: "A product account-lifecycle action.",
    not: "Deleting every record.",
  },
  {
    title: "Export",
    means: "A product record package.",
    not: "A full legal access response.",
  },
] as const;

export default function PrivacyAtAGlance() {
  return (
    <section
      id="privacy-at-a-glance"
      className="w-full bg-[#F7F5F0] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-10">
        {/* Section Header */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
            <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
              PRIVACY AT A GLANCE
            </span>
          </div>

          <h2 className="text-4xl sm:text-[52px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.08] max-w-3xl">
            Privacy information is <br />
            easier to use <span className="text-[#0E5A44]">when each</span>{" "}
            <br />
            <span className="text-[#0E5A44]">source keeps its job.</span>
          </h2>
        </div>

        {/* Ownership Matrix Table & Image Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Source Ownership Matrix */}
          <div className="lg:col-span-8 bg-white rounded-[28px] border border-black/10 shadow-[0_4px_12px_#0000001A] overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-black/10 bg-[#F7F5F0]">
                    <th className="p-4 sm:p-5 text-[10px] font-mono font-bold tracking-widest text-[#6B7280] uppercase">
                      SOURCE
                    </th>
                    <th className="p-4 sm:p-5 text-[10px] font-mono font-bold tracking-widest text-[#6B7280] uppercase">
                      OWNS
                    </th>
                    <th className="p-4 sm:p-5 text-[10px] font-mono font-bold tracking-widest text-[#6B7280] uppercase">
                      DOES NOT OWN
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/10">
                  {OWNERSHIP_ROWS.map((row, idx) => (
                    <tr
                      key={idx}
                      className={`transition-colors ${
                        idx === 0 ? "bg-[#EBF3F0]" : "hover:bg-[#FCFBF9]"
                      }`}
                    >
                      <td className="p-4 sm:p-5 text-xs sm:text-sm font-bold text-[#111827] whitespace-nowrap">
                        {row.source}
                      </td>
                      <td className="p-4 sm:p-5 text-xs text-[#374151] leading-relaxed font-medium">
                        {row.owns}
                      </td>
                      <td className="p-4 sm:p-5 text-xs text-[#6B7280] leading-relaxed font-normal">
                        {row.doesNotOwn}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Right Column: Context Image */}
          <div className="lg:col-span-4 relative min-h-[350px] lg:min-h-full">
            <div className="relative w-full h-full rounded-[28px] overflow-hidden border border-black/10 shadow-[0_4px_12px_#0000001A] bg-gray-100">
              <Image
                src="/images/priv/7.png"
                alt="Two people discussing privacy governance in a bright modern workspace"
                fill
                sizes="(max-width: 1024px) 100vw, 33vw"
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>

        {/* Bottom 5 Disambiguation Definition Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 items-stretch">
          {DEFINITION_CARDS.map((card, idx) => (
            <div
              key={idx}
              className="bg-white rounded-[24px] p-5 border border-black/10 shadow-[0_4px_12px_#0000001A] flex flex-col justify-between gap-4"
            >
              <h3 className="text-sm font-bold text-[#111827]">{card.title}</h3>

              <div className="flex flex-col gap-2 font-mono text-[10.5px]">
                <p className="text-[#374151] leading-relaxed">
                  <span className="font-bold text-[#0E5A44] uppercase mr-1">
                    MEANS
                  </span>
                  · {card.means}
                </p>
                <p className="text-[#6B7280] leading-relaxed">
                  <span className="font-bold text-[#855B14] uppercase mr-1">
                    NOT
                  </span>
                  · {card.not}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
