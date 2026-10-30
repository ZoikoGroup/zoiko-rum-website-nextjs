"use client";

import React, { useState } from "react";

interface GovernanceQuestion {
  id: string;
  tabLabel: string;
  title: string;
  answer: string;
  boundary: string;
}

const GOVERNANCE_QUESTIONS: GovernanceQuestion[] = [
  {
    id: "model-definition",
    tabLabel: "What is the Governance Model?",
    title: "What is the Governance Model?",
    answer:
      "An explanatory framework for how source-backed information, scoped policy requirements, accountable authority and evidence relate across a governed professional-services engagement.",
    boundary: "Does not itself evaluate or enforce policy.",
  },
  {
    id: "policy-ownership",
    tabLabel: "Who owns policy rules?",
    title: "Who owns policy rules?",
    answer:
      "Policy rules are owned and declared by the respective operating authority or client entity, recorded within their approved registry scope.",
    boundary: "ZoikoRum does not author or alter underlying policy mandates.",
  },
  {
    id: "approval-authority",
    tabLabel: "Who approves an action?",
    title: "Who approves an action?",
    answer:
      "Designated accountable authorities or designated client roles evaluate and sign off on specific engagement steps based on documented evidence.",
    boundary: "System routes do not auto-approve or override human authority.",
  },
  {
    id: "verification-vs-approval",
    tabLabel: "Does verification mean approval?",
    title: "Does verification mean approval?",
    answer:
      "No. Verification confirms that a record, document, or identity meets factual provenance requirements — approval remains a separate authorization decision.",
    boundary: "Provenance proof is distinct from commercial or legal sign-off.",
  },
  {
    id: "compliance-guarantees",
    tabLabel: "Does governance guarantee compliance?",
    title: "Does governance guarantee compliance?",
    answer:
      "No. Governance structures organize context, evidence, and authority trails; regulatory and legal compliance remains the sole responsibility of the engaging parties.",
    boundary: "Never promises outcomes or legal indemnification.",
  },
  {
    id: "audit-record-location",
    tabLabel: "Where is the audit record?",
    title: "Where is the audit record?",
    answer:
      "Audit records and immutable event chains reside within the controlled engagement ledger, accessible to authorized stakeholders per policy permissions.",
    boundary:
      "Audit access requires explicit authorization and role verification.",
  },
];

export default function GovernanceModelExplanationSection() {
  const [activeTabId, setActiveTabId] = useState<string>("model-definition");

  const activeQuestion =
    GOVERNANCE_QUESTIONS.find((q) => q.id === activeTabId) ||
    GOVERNANCE_QUESTIONS[0];

  return (
    <section
      id="governance-model-explanation"
      className="w-full bg-[#F7F5F0] py-16 px-4 md:px-8 lg:px-12 antialiased text-[#111827]"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left Column: Section Title & Static Direct Answer Card */}
        <div className="lg:col-span-5 flex flex-col gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
              <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
                WHAT IS THE GOVERNANCE MODEL?
              </span>
            </div>

            <h2 className="text-4xl sm:text-[50px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.08] mb-6">
              An explanation <br />
              <span className="text-[#0E5A44]">— not an</span> <br />
              <span className="text-[#0E5A44]">enforcement engine.</span>
            </h2>
          </div>

          {/* Static Answer Card */}
          <div className="bg-white rounded-[24px] p-6 sm:p-8 border border-black/10 shadow-[0_4px_16px_#0000001A] flex flex-col gap-3">
            <span className="text-[10px] font-mono font-bold tracking-widest text-gray-400 uppercase">
              DIRECT ANSWER
            </span>
            <p className="text-xs sm:text-sm text-[#4B5563] leading-relaxed font-normal">
              An explanatory framework for how source-backed information, scoped
              policy requirements, accountable authority and evidence relate
              across a governed professional-services engagement. It does not
              itself evaluate or enforce policy.
            </p>
          </div>
        </div>

        {/* Right Column: Tabbed Interactive Component */}
        <div className="lg:col-span-7 bg-white rounded-[28px] border border-black/10 shadow-[0_4px_20px_#0000001A] overflow-hidden grid grid-cols-1 md:grid-cols-12 min-h-[420px]">
          {/* Left Side: Question Selector Tabs */}
          <div className="md:col-span-5 border-b md:border-b-0 md:border-r border-black/10 flex flex-col divide-y divide-black/10 bg-[#FBF9F5]">
            {GOVERNANCE_QUESTIONS.map((q) => {
              const isActive = activeTabId === q.id;

              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => setActiveTabId(q.id)}
                  className={`p-4 sm:p-5 text-left text-xs sm:text-[13px] font-medium transition-colors cursor-pointer leading-snug flex items-center justify-between ${
                    isActive
                      ? "bg-[#111827] text-white font-semibold"
                      : "text-[#4B5563] hover:text-[#111827] hover:bg-black/5"
                  }`}
                >
                  <span>{q.tabLabel}</span>
                </button>
              );
            })}
          </div>

          {/* Right Side: Active Answer Panel */}
          <div className="md:col-span-7 p-6 sm:p-10 flex flex-col justify-between gap-8 bg-white">
            <div className="flex flex-col gap-4">
              <span className="text-[10px] font-mono font-bold tracking-widest text-gray-400 uppercase">
                DIRECT ANSWER
              </span>

              <h3 className="text-base sm:text-lg font-bold text-[#111827] leading-snug">
                {activeQuestion.title}
              </h3>

              <p className="text-xs sm:text-sm text-[#4B5563] leading-relaxed font-normal">
                {activeQuestion.answer}
              </p>
            </div>

            {/* Boundary Pill Warning Box */}
            <div className="bg-[#FEF3C7]/70 rounded-xl p-3.5 border border-amber-200/80 text-xs text-[#92400E] leading-relaxed flex items-center gap-2">
              <span className="font-bold text-[#92400E] shrink-0 font-mono text-[11px]">
                Boundary -
              </span>
              <span className="font-normal">{activeQuestion.boundary}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
