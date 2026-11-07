"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Search } from "lucide-react";
import TermsSection2Operator from "./TermsSection2Operator";
import TermsSection3Accounts from "./TermsSection3Accounts";
import TermsSection4Marketplace from "./TermsSection4Marketplace";
import TermsSection5Fees from "./TermsSection5Fees";
import TermsSection6DataPrivacy from "./TermsSection6DataPrivacy";
import TermsSection7IPContent from "./TermsSection7IPContent";
import TermsSection8Suspension from "./TermsSection8Suspension";
import TermsSection9GoverningLaw from "./TermsSection9GoverningLaw";
import TermsSection10Versions from "./TermsSection10Versions";
import TermsSection11Related from "./TermsSection11Related";

interface RoleContext {
  id: string;
  label: string;
  answer: string;
  inputPlaceholder?: string;
}

const roleContexts: RoleContext[] = [
  {
    id: "public-website-visitor",
    label: "Public website visitor",
    answer: "Public terms, privacy and cookie notices apply to website browsing.",
    inputPlaceholder: "Public browsing terms and privacy disclosures",
  },
  {
    id: "registered-buyer",
    label: "Registered buyer",
    answer: "What platform and account terms apply.",
    inputPlaceholder: "Standard Buyer Terms, payment terms and account rules apply",
  },
  {
    id: "professional-firm",
    label: "Professional / firm",
    answer: "Professional Terms of Service, verification conditions, and payout rules apply.",
    inputPlaceholder: "Professional terms, standard verification & payout schedule",
  },
  {
    id: "enterprise-organization",
    label: "Enterprise organization",
    answer: "Master Services Agreement (MSA) or negotiated enterprise contract governs.",
    inputPlaceholder: "Enterprise MSA, custom SOW & governance schedules",
  },
  {
    id: "authorized-user",
    label: "Authorized user",
    answer: "Organization account delegation and acceptable use policies apply.",
    inputPlaceholder: "Delegated enterprise seat, workspace policies & access controls",
  },
  {
    id: "api-integration-user",
    label: "API / integration user",
    answer: "API Terms, rate limits, developer credential policies and data security rules apply.",
    inputPlaceholder: "Developer license, API quotas and webhook security guidelines",
  },
  {
    id: "evaluation-beta-user",
    label: "Evaluation / beta user",
    answer: "Beta evaluation agreement, confidential feedback terms, and disclaimers apply.",
    inputPlaceholder: "Pre-release software evaluation terms & preview terms",
  },
];

const documentFamilyRows = [
  {
    family: "Executed enterprise / customer agreement",
    role: "Account-specific governing agreement",
    precedence: "Authenticated source; exact Legal metadata",
  },
  {
    family: "Order / schedule / amendment",
    role: "Commercial or product-specific modifications",
    precedence: "Linked only if applicable and authorized",
  },
  {
    family: "Engagement contract / SOW",
    role: "Buyer–professional scope and obligations",
    precedence: "Contracts & Controls remains owner",
  },
  {
    family: "Standard Terms of Service",
    role: "Public baseline where applicable",
    precedence: "Current Legal Registry version",
  },
  {
    family: "Privacy · Cookie · Professional Disclaimer",
    role: "Specialist policies and disclosures",
    precedence: "Cross-linked; precedence source-controlled",
  },
  {
    family: "Third-party terms",
    role: "External provider terms where relevant",
    precedence: "ZoikoRum doesn't control them",
  },
];

const navSections = [
  { num: "01", title: "Applicability & agreement hierarchy", id: "section-1", active: true },
  { num: "02", title: "Operator, platform role & professional services", id: "section-2" },
  { num: "03", title: "Accounts, authority & acceptable use", id: "section-3" },
  { num: "04", title: "Marketplace & engagements", id: "section-4" },
  { num: "05", title: "Fees, payments, refunds & disputes", id: "section-5" },
  { num: "06", title: "Data, privacy, security, cookies & AI", id: "section-6" },
  { num: "07", title: "IP, content, third parties & service changes", id: "section-7" },
  { num: "08", title: "Suspension, termination, warranties, liability & indemnity", id: "section-8" },
  { num: "09", title: "Governing law, disputes, notices & regional schedules", id: "section-9" },
  { num: "10", title: "Versions, effective dates & archive", id: "section-10" },
  { num: "11", title: "Related legal policies", id: "section-11", isDark: true },
];

export default function TermsBody() {
  const [selectedRole, setSelectedRole] = useState("registered-buyer");
  const [searchFilter, setSearchFilter] = useState("");

  const activeRole = roleContexts.find((r) => r.id === selectedRole) || roleContexts[1];

  const filteredSections = navSections.filter((sec) =>
    sec.title.toLowerCase().includes(searchFilter.toLowerCase())
  );

  return (
    <section className="relative w-full bg-[#FAF9F5] text-[#0D1C27] px-4 sm:px-10 lg:px-16 xl:px-20 py-8 sm:py-12 lg:py-16">
      <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* Left Column: Sidebar Table of Contents (hidden sticky on desktop, inline on mobile) */}
        <aside className="lg:col-span-3 lg:sticky lg:top-24 space-y-4">
          <div className="text-[11px] font-bold text-[#8A9BA8] uppercase tracking-wider mb-2 font-mono">
            CONTENTS
          </div>

          {/* Search / Filter box */}
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Filter sections"
              value={searchFilter}
              onChange={(e) => setSearchFilter(e.target.value)}
              className="w-full bg-white border border-gray-200 rounded-xl pl-9 pr-3 py-2 text-xs text-[#0D1C27] placeholder:text-gray-400 focus:outline-none focus:border-[#0B6657]"
            />
          </div>

          {/* Nav List */}
          <nav className="flex flex-col gap-1 pt-1 sm:pt-2">
            {filteredSections.map((sec) => {
              if (sec.isDark) {
                return (
                  <a
                    key={sec.num}
                    href={`#${sec.id}`}
                    className="flex items-center gap-2.5 p-2.5 rounded-xl bg-[#0D1C27] text-white text-xs font-semibold shadow-sm transition-colors mt-2"
                  >
                    <span className="text-[11px] text-gray-400 font-mono">{sec.num}</span>
                    <span className="leading-tight">{sec.title}</span>
                  </a>
                );
              }

              return (
                <a
                  key={sec.num}
                  href={`#${sec.id}`}
                  className={`flex items-start gap-2.5 p-2 rounded-xl text-xs transition-colors ${
                    sec.active
                      ? "text-[#0B6657] font-semibold bg-[#EAF5EE]"
                      : "text-[#5A6A78] hover:text-[#0D1C27] hover:bg-white"
                  }`}
                >
                  <span className="text-[11px] text-[#8A9BA8] font-mono mt-0.5">{sec.num}</span>
                  <span className="leading-tight">{sec.title}</span>
                </a>
              );
            })}
          </nav>

          {/* Utility Buttons */}
          <div className="flex items-center gap-2 pt-3 border-t border-gray-200">
            <button
              type="button"
              onClick={() => window.print()}
              className="flex-1 px-3 py-2 rounded-lg bg-white border border-gray-200 text-xs font-medium text-[#5A6A78] hover:text-[#0D1C27] hover:bg-gray-50 text-center"
            >
              Print / save
            </button>
            <a
              href="#"
              className="flex-1 px-3 py-2 rounded-lg bg-white border border-gray-200 text-xs font-medium text-[#5A6A78] hover:text-[#0D1C27] hover:bg-gray-50 text-center"
            >
              Back to top
            </a>
          </div>
        </aside>

        {/* Right Column: Main Content (9 cols) */}
        <div className="lg:col-span-9 flex flex-col gap-10 sm:gap-12">
          {/* ================= PART 01: Applicability & agreement hierarchy ================= */}
          <div id="section-1" className="flex flex-col gap-6 sm:gap-8">
            {/* Desktop Banner: tos2.png (hidden on mobile, visible on desktop) */}
            <div className="hidden lg:flex relative w-full rounded-2xl overflow-hidden shadow-sm aspect-[962/150] min-h-[140px] items-center">
              <Image
                src="/images/Terms-of-Service/tos2.png"
                alt="Part 01 Applicability and agreement hierarchy banner background"
                fill
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent flex flex-col justify-center px-6 sm:px-10">
                <span className="text-[10px] sm:text-[11px] font-bold text-[#63D6A6] uppercase tracking-wider font-mono mb-1">
                  PART 01
                </span>
                <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white tracking-tight">
                  Applicability &amp; agreement hierarchy
                </h2>
              </div>
            </div>

            {/* Mobile Banner: tos20.png (visible on mobile only, hidden on desktop) */}
            <div className="flex lg:hidden relative w-full rounded-2xl overflow-hidden shadow-sm aspect-[350/150] min-h-[120px] items-center">
              <Image
                src="/images/Terms-of-Service/tos20.png"
                alt="Part 01 Applicability and agreement hierarchy banner mobile"
                fill
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-black/30 flex flex-col justify-center px-5 py-4">
                <span className="text-[9px] font-bold text-[#63D6A6] uppercase tracking-wider font-mono mb-0.5">
                  PART 01
                </span>
                <h2 className="text-base sm:text-lg font-bold text-white tracking-tight leading-snug">
                  Applicability &amp; agreement hierarchy
                </h2>
              </div>
            </div>

            {/* Explanatory text */}
            <p className="text-xs sm:text-sm text-[#5A6A78] leading-relaxed">
              These Terms may be one of several documents that apply to you. Choose your context to see what a legal source must answer — precedence comes only from counsel-approved language.
            </p>

            {/* Interactive Role Context Selector & Dark Details Box */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-5 items-stretch">
              {/* Left list of selectable roles (6 cols) */}
              <div className="md:col-span-6 flex flex-col gap-2">
                {roleContexts.map((role) => {
                  const isSelected = role.id === selectedRole;
                  return (
                    <button
                      key={role.id}
                      type="button"
                      onClick={() => setSelectedRole(role.id)}
                      className={`w-full text-left px-4 py-3 rounded-xl text-xs sm:text-[13px] font-medium transition-all ${
                        isSelected
                          ? "bg-white border-2 border-[#0B6657] text-[#0D1C27] font-semibold shadow-sm"
                          : "bg-white border border-gray-200/80 text-[#5A6A78] hover:border-gray-300 hover:text-[#0D1C27]"
                      }`}
                    >
                      {role.label}
                    </button>
                  );
                })}
              </div>

              {/* Right dark card showing answer (6 cols) */}
              <div className="md:col-span-6 bg-[#0E1B24] rounded-2xl p-5 sm:p-7 text-white flex flex-col justify-between shadow-sm">
                <div>
                  <span className="text-[10px] font-bold text-[#63D6A6] uppercase tracking-wider block mb-2 font-mono">
                    {activeRole.label.toUpperCase()}
                  </span>
                  <h3 className="text-base sm:text-lg font-bold text-white mb-2">
                    The legal source must answer
                  </h3>
                  <p className="text-xs sm:text-[13px] text-gray-300 leading-relaxed mb-6">
                    {activeRole.answer}
                  </p>
                </div>

                {/* Readonly preview input badge */}
                <div className="w-full bg-[#162733] border border-[#22394A] rounded-xl px-4 py-3 text-[11px] sm:text-xs text-gray-400 font-mono truncate">
                  {activeRole.inputPlaceholder}
                </div>
              </div>
            </div>

            {/* Desktop Table: Document Family Precedence Table (hidden on mobile) */}
            <div className="hidden lg:block w-full bg-[#F3F2EE] rounded-2xl border border-gray-200/80 p-5 sm:p-6 overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[600px]">
                <thead>
                  <tr className="border-b border-gray-300 text-[10px] sm:text-[11px] font-bold text-[#8A9BA8] uppercase tracking-wider">
                    <th className="pb-3 pr-4 font-semibold">DOCUMENT FAMILY</th>
                    <th className="pb-3 px-4 font-semibold">POSSIBLE ROLE</th>
                    <th className="pb-3 pl-4 font-semibold">ROLE</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200/70 text-xs sm:text-[13px]">
                  {documentFamilyRows.map((row, idx) => (
                    <tr key={idx} className="hover:bg-white/40 transition-colors">
                      <td className="py-3.5 pr-4 font-bold text-[#0D1C27] align-top">
                        {row.family}
                      </td>
                      <td className="py-3.5 px-4 text-[#5A6A78] align-top">
                        {row.role}
                      </td>
                      <td className="py-3.5 pl-4 text-[#5A6A78] align-top">
                        {row.precedence}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile Cards: Document Family Precedence List (visible on mobile only) */}
            <div className="block lg:hidden w-full bg-white rounded-2xl border border-gray-200/80 divide-y divide-gray-100 overflow-hidden shadow-xs">
              {documentFamilyRows.map((row, idx) => (
                <div key={idx} className="p-4 flex flex-col gap-1">
                  <h4 className="text-xs font-bold text-[#0D1C27]">
                    {row.family}
                  </h4>
                  <p className="text-[11px] text-[#5A6A78]">
                    {row.role}
                  </p>
                  <p className="text-[11px] text-[#7A8B99] font-mono pt-0.5">
                    {row.precedence}
                  </p>
                </div>
              ))}
            </div>

            {/* Section 1.1 Order of Precedence Box */}
            <div className="w-full bg-white border border-gray-200/80 rounded-xl p-4 sm:p-5">
              <div className="text-xs font-bold text-[#0D1C27] mb-1 font-mono">
                § 1.1 Order of precedence
              </div>
              <p className="text-xs text-[#7A8B99] leading-relaxed">
                Counsel-approved text appears here only after Legal approval.
              </p>
            </div>
          </div>

          {/* ================= PART 02: Operator, platform role & professional services ================= */}
          <TermsSection2Operator />

          {/* ================= PART 03: Accounts, authority & acceptable use ================= */}
          <TermsSection3Accounts />

          {/* ================= PART 04: Marketplace & engagements ================= */}
          <TermsSection4Marketplace />

          {/* ================= PART 05: Fees, payments, refunds & disputes ================= */}
          <TermsSection5Fees />

          {/* ================= PART 06: Data, privacy, security, cookies & AI ================= */}
          <TermsSection6DataPrivacy />

          {/* ================= PART 07: IP, content, third parties & service changes ================= */}
          <TermsSection7IPContent />

          {/* ================= PART 08: Suspension, termination, warranties, liability & indemnity ================= */}
          <TermsSection8Suspension />

          {/* ================= PART 09: Governing law, disputes, notices & regional schedules ================= */}
          <TermsSection9GoverningLaw />

          {/* ================= PART 10: Versions, effective dates & archive ================= */}
          <TermsSection10Versions />

          {/* ================= PART 11: Related legal policies ================= */}
          <TermsSection11Related />
        </div>
      </div>
    </section>
  );
}
