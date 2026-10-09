"use client";

import React, { useState } from "react";
import { Check, X } from "lucide-react";

type RoleItem = {
  id: string;
  name: string;
  allowed: string;
  restricted: string;
};

const ROLES: RoleItem[] = [
  {
    id: "compliance_admin",
    name: "Compliance / Audit Admin",
    allowed: "Full read model access, semantic definition verification and export approvals.",
    restricted: "Cannot execute financial releases or modify underlying operational smart contracts.",
  },
  {
    id: "auditor",
    name: "Auditor / Reviewer",
    allowed: "Read-only reports, timeline inspection and approved exports.",
    restricted: "No changes to contracts, policies, approvals, payments, disputes or trust state.",
  },
  {
    id: "procurement",
    name: "Procurement Lead",
    allowed: "SOW milestone progress reports, change order analytics and delivery health metrics.",
    restricted: "Masked dispute evidence details and restricted cross-border tax compliance records.",
  },
  {
    id: "finance",
    name: "Finance Reviewer",
    allowed: "Payment-state reference tracking, escrow funding reconciliation and billing audit trails.",
    restricted: "Cannot override legal approvals or alter technical deliverable acceptance status.",
  },
  {
    id: "legal",
    name: "Legal Reviewer",
    allowed: "Full contract version lineages, clause redlines and regulatory exception dossiers.",
    restricted: "No operational disbursement triggers or milestone creation authority.",
  },
  {
    id: "report_builder",
    name: "Report Builder",
    allowed: "Custom query assembly across permitted data schemas and chart layout configurations.",
    restricted: "Cannot export PII or confidential sensitive fields without secondary approval.",
  },
  {
    id: "export_approver",
    name: "Export Approver",
    allowed: "Dual-key authorization of high-sensitivity evidence packages and regulatory dossiers.",
    restricted: "Cannot initiate operational contract modifications or approve own export requests.",
  },
  {
    id: "professional",
    name: "Professional / Firm",
    allowed: "Own engagement timeline inspection, own milestone acceptance records and payment reference proof.",
    restricted: "Zero visibility into buyer internal margin, other supplier engagements or confidential buyer policies.",
  },
];

const PRIVACY_CARDS = [
  {
    title: "Data minimization",
    desc: "Default reports carry only the fields the stated review purpose needs.",
  },
  {
    title: "Retention",
    desc: "Follows the platform’s approved retention policy and legal obligations.",
  },
  {
    title: "Deletion & closure",
    desc: "Deleted personal display data is distinguished from preserved governance records.",
  },
  {
    title: "Jurisdiction",
    desc: "Exports, fields, payment references and retention may vary by jurisdiction.",
  },
  {
    title: "Cross-border",
    desc: "No report or export bypasses local data-transfer, professional, tax or privacy rules.",
  },
  {
    title: "Privacy requests",
    desc: "Reporting never obstructs applicable privacy workflows.",
  },
  {
    title: "Sensitive evidence",
    desc: "Dispute, identity, credential and payment data get category-specific access.",
  },
  {
    title: "Demo & marketing",
    desc: "Public screenshots and sample exports never use real record data.",
  },
];

const WE_DONT_CLAIM = [
  "Tamper-proof",
  "Legally admissible",
  "Compliant with every regulation",
  "Complete audit history",
  "Real-time reporting",
];

const WE_SAY = [
  "Traceable",
  "Source-linked",
  "Role-aware",
  "Controlled",
  "Audit/review-supporting",
];

const EVAL_STEPS = [
  "Authenticate actor and organization context.",
  "Check base role and resource access.",
  "Apply engagement / program scope.",
  "Apply field and category sensitivity rules.",
  "Apply jurisdiction, privacy and contract restrictions.",
  "Apply purpose / export policy where relevant.",
  "Return the permitted projection — never fetch, then hide.",
];

export default function AuditReportingRolesPrivacy() {
  const [selectedRoleId, setSelectedRoleId] = useState<string>("auditor");
  const selectedRole = ROLES.find((r) => r.id === selectedRoleId) || ROLES[1];

  return (
    <section id="roles-privacy-jurisdiction" className="w-full bg-[#FAF9F6] py-20 lg:py-28 border-b border-stone-200/80">
      <div className="w-full max-w-[1344px] mx-auto px-6 sm:px-8 flex flex-col gap-12">
        {/* Section Header */}
        <div className="w-full flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div className="flex flex-col gap-4 max-w-[760px]">
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2.5">
              <div className="w-4 h-px bg-teal-800" />
              <span className="text-teal-800 text-xs font-normal font-['Geist_Mono'] uppercase leading-5 tracking-widest">
                Roles, privacy &amp; jurisdiction
              </span>
            </div>

            {/* Heading */}
            <div className="flex flex-col">
              <div className="flex flex-wrap items-baseline gap-x-3.5">
                <span className="text-gray-900 text-4xl sm:text-5xl font-semibold font-['Geist'] leading-tight sm:leading-[56px]">
                  Who sees what —
                </span>
                <span className="text-gray-900 text-5xl sm:text-6xl font-normal font-['Instrument_Serif'] italic leading-tight sm:leading-[60px]">
                  decided
                </span>
              </div>
              <div className="text-gray-900 text-5xl sm:text-6xl font-normal font-['Instrument_Serif'] italic leading-tight sm:leading-[60px]">
                before the data leaves.
              </div>
            </div>
          </div>

          {/* Subtext on Right */}
          <div className="max-w-[420px] pb-1">
            <p className="text-stone-500 text-base font-normal font-['Geist'] leading-6">
              Reporting permissions never confer operational decision rights.
            </p>
          </div>
        </div>

        {/* 2-Column Middle Section: Role Selection & 7-Stage Evaluation Order */}
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: 8 Role Selector Links + Visual Detail Card (7 cols) */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            {/* 8 Role Tab Triggers */}
            <div className="flex flex-wrap gap-x-5 gap-y-2 py-1">
              {ROLES.map((r) => {
                const isSelected = r.id === selectedRoleId;
                return (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => setSelectedRoleId(r.id)}
                    className={`text-base font-normal font-['Geist'] transition-colors cursor-pointer text-left pb-0.5 ${
                      isSelected
                        ? "text-gray-900 font-semibold border-b-2 border-gray-900"
                        : "text-stone-500 hover:text-gray-800"
                    }`}
                  >
                    {r.name}
                  </button>
                );
              })}
            </div>

            {/* Selected Role Card */}
            <div className="w-full bg-white rounded-3xl border border-stone-200 shadow-sm flex flex-col sm:flex-row overflow-hidden min-h-[240px]">
              {/* Visual Taupe Block on Left */}
              <div className="w-full sm:w-56 h-48 sm:h-auto bg-[#D7CEC7] relative shrink-0">
                <div className="w-full h-full shadow-[inset_0px_0px_0px_1px_rgba(20,26,33,0.06)]" />
              </div>

              {/* Content on Right */}
              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-start gap-4">
                <h3 className="text-gray-900 text-xl font-semibold font-['Geist'] leading-8">
                  {selectedRole.name}
                </h3>

                {/* Positive Permission Line */}
                <div className="flex items-start gap-3">
                  <div className="w-4 h-5 pt-0.5 flex items-center justify-center shrink-0">
                    <Check className="w-4 h-4 text-teal-800 stroke-[2.5]" />
                  </div>
                  <p className="text-gray-900 text-sm font-normal font-['Geist'] leading-relaxed">
                    {selectedRole.allowed}
                  </p>
                </div>

                {/* Negative Boundary Line */}
                <div className="flex items-start gap-3">
                  <div className="w-4 h-5 pt-0.5 flex items-center justify-center shrink-0">
                    <X className="w-4 h-4 text-red-500 stroke-[2.5]" />
                  </div>
                  <p className="text-gray-900 text-sm font-normal font-['Geist'] leading-relaxed">
                    {selectedRole.restricted}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Permission Evaluation Order Card (5 cols) */}
          <div className="lg:col-span-5 bg-[#0B151E] rounded-3xl p-6 sm:p-7 flex flex-col gap-4 text-white shadow-lg">
            <h4 className="text-white text-lg font-medium font-['Geist'] leading-7 pb-1">
              Permission evaluation order
            </h4>

            <div className="flex flex-col">
              {EVAL_STEPS.map((stepText, idx) => {
                const stepNum = idx + 1;
                const isFinal = idx === EVAL_STEPS.length - 1;

                return (
                  <div key={stepNum} className="relative flex items-start gap-3.5 pb-4 last:pb-0">
                    {/* Connecting Vertical Line */}
                    {!isFinal && (
                      <div className="absolute left-3.5 top-7 w-px h-5 bg-[#1E3A4C]" />
                    )}

                    {/* Step Circle */}
                    <div
                      className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 text-xs font-['Geist_Mono'] ${
                        isFinal
                          ? "bg-[#5EEAD4] text-[#0B151E] font-bold"
                          : "bg-[#132330] text-[#5EEAD4] border border-[#1E3A4C] font-normal"
                      }`}
                    >
                      {stepNum}
                    </div>

                    {/* Step Text */}
                    <div className="pt-0.5">
                      <p
                        className={`text-sm font-['Geist'] leading-5 ${
                          isFinal ? "text-white font-medium" : "text-stone-300 font-normal"
                        }`}
                      >
                        {stepText}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* 8 Governance & Privacy Principle Cards (4 Columns x 2 Rows) */}
        <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {PRIVACY_CARDS.map((card) => (
            <div
              key={card.title}
              className="bg-white rounded-2xl border border-stone-200/90 p-4 sm:p-5 flex flex-col gap-1.5 shadow-2xs"
            >
              <h4 className="text-gray-900 text-base font-semibold font-['Geist'] leading-6">
                {card.title}
              </h4>
              <p className="text-stone-500 text-sm font-normal font-['Geist'] leading-relaxed">
                {card.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom Card: Claims Must Be Earned */}
        <div className="w-full bg-white rounded-3xl border border-stone-200 p-6 sm:p-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 shadow-sm">
          {/* Left Title Block */}
          <div className="flex flex-col gap-2 max-w-[280px] shrink-0">
            <div className="inline-flex items-center gap-2.5">
              <div className="w-4 h-px bg-teal-800" />
              <span className="text-teal-800 text-xs font-normal font-['Geist_Mono'] uppercase leading-5 tracking-widest">
                Claims must be earned
              </span>
            </div>
            <h3 className="text-gray-900 text-xl font-semibold font-['Geist'] leading-8">
              How we describe the audit trail
            </h3>
          </div>

          {/* Middle: WE DON'T CLAIM */}
          <div className="flex-1 flex flex-col gap-2.5">
            <div className="text-stone-400 text-[10px] font-normal font-['Geist_Mono'] uppercase tracking-wide">
              We don&apos;t claim
            </div>
            <div className="flex flex-wrap gap-2">
              {WE_DONT_CLAIM.map((item) => (
                <span
                  key={item}
                  className="px-2.5 py-1 bg-[#FDF2F2] border border-[#F8B4B4] text-[#B91C1C] rounded-md text-xs font-normal font-['Geist'] line-through"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* Right: WE SAY */}
          <div className="flex-1 flex flex-col gap-2.5">
            <div className="text-stone-400 text-[10px] font-normal font-['Geist_Mono'] uppercase tracking-wide">
              We say
            </div>
            <div className="flex flex-wrap gap-2">
              {WE_SAY.map((item) => (
                <span
                  key={item}
                  className="px-2.5 py-1 bg-[#EAF3F1] border border-[#B9D7D2] text-teal-800 rounded-md text-xs font-normal font-['Geist']"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
