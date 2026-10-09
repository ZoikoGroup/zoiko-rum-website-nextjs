"use client";

import React, { useState } from "react";
import { Calendar, Check } from "lucide-react";

type ExportScope = "Current engagement" | "Current report" | "Selected engagements";
type ExportStage = "Draft" | "Validating" | "Queued / generating" | "Ready";

type RecordCategory = {
  id: string;
  label: string;
  restricted: boolean;
};

const CATEGORIES: RecordCategory[] = [
  { id: "decisions", label: "Decisions", restricted: false },
  { id: "contracts", label: "Contracts", restricted: false },
  { id: "changes", label: "Changes", restricted: false },
  { id: "payment", label: "Payment refs", restricted: false },
  { id: "disputes", label: "Disputes", restricted: true },
  { id: "trust", label: "Trust events", restricted: true },
  { id: "evidence", label: "Evidence metadata", restricted: false },
];

const DOWNSTREAM_CATEGORIES = [
  {
    source: "Contracts",
    title: "Contract / SOW versions",
    desc: "Executed, current and historical versions with related change records.",
  },
  {
    source: "Approval Workflows",
    title: "Approval decisions",
    desc: "Decision metadata, authority and permitted reason/evidence references.",
  },
  {
    source: "Policy Engine",
    title: "Policy context",
    desc: "Policy profile/version references and evaluated results where permitted.",
  },
  {
    source: "Delivery",
    title: "Milestones & acceptance",
    desc: "Accepted, rejected and submitted states with evidence metadata.",
  },
  {
    source: "Payment Protection",
    title: "Payment-state references",
    desc: "Only authorized state references — no new financial truth.",
  },
  {
    source: "Audit & Reporting",
    title: "Audit manifest",
    desc: "Package scope, generation, definitions, freshness and omissions.",
  },
];

export default function AuditReportingExportBuilder() {
  const [scope, setScope] = useState<ExportScope>("Current engagement");
  const [selectedCats, setSelectedCats] = useState<string[]>([
    "decisions",
    "contracts",
    "changes",
    "evidence",
  ]);
  const [purpose, setPurpose] = useState<string>(
    "Internal procurement review of Q3 advisory engagements"
  );
  const [stage, setStage] = useState<ExportStage>("Draft");
  const [isValidating, setIsValidating] = useState<boolean>(false);

  const toggleCategory = (id: string) => {
    if (stage !== "Draft") return;
    if (selectedCats.includes(id)) {
      setSelectedCats(selectedCats.filter((c) => c !== id));
    } else {
      setSelectedCats([...selectedCats, id]);
    }
  };

  const restrictedCount = selectedCats.filter(
    (id) => CATEGORIES.find((c) => c.id === id)?.restricted
  ).length;

  const handleGenerate = () => {
    if (!purpose.trim()) return;
    setStage("Validating");
    setIsValidating(true);

    setTimeout(() => {
      setStage("Queued / generating");
      setTimeout(() => {
        setStage("Ready");
        setIsValidating(false);
      }, 1200);
    }, 1000);
  };

  const handleReset = () => {
    setStage("Draft");
    setIsValidating(false);
    setSelectedCats(["decisions", "contracts", "changes", "evidence"]);
    setScope("Current engagement");
    setPurpose("Internal procurement review of Q3 advisory engagements");
  };

  return (
    <section id="controlled-export-builder" className="w-full bg-white py-20 lg:py-28 border-t border-b border-stone-200">
      <div className="w-full max-w-[1344px] mx-auto px-6 sm:px-8 flex flex-col gap-10">
        {/* Section Header */}
        <div className="w-full flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div className="flex flex-col gap-4 max-w-[760px]">
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2.5">
              <div className="w-4 h-px bg-teal-800" />
              <span className="text-teal-800 text-xs font-normal font-['Geist_Mono'] uppercase leading-5 tracking-widest">
                Controlled export builder
              </span>
            </div>

            {/* Heading */}
            <div className="flex flex-col">
              <h2 className="text-gray-900 text-4xl sm:text-5xl font-semibold font-['Geist'] leading-tight sm:leading-[56px]">
                Export is a governed action
              </h2>
              <div className="text-gray-900 text-4xl sm:text-5xl leading-tight sm:leading-[60px]">
                <span className="font-semibold font-['Geist']">— </span>
                <span className="font-normal font-['Instrument_Serif'] italic text-5xl sm:text-6xl">
                  not a convenience download.
                </span>
              </div>
            </div>
          </div>

          {/* Subtext on Right */}
          <div className="max-w-[360px] pb-1">
            <p className="text-stone-500 text-sm font-normal font-['Geist'] leading-relaxed">
              Try it: choose a scope and categories, state a purpose, then generate. Restricted categories produce a partial package.
            </p>
          </div>
        </div>

        {/* Builder Workspace: Outer rounded container with 2 columns */}
        <div className="w-full bg-white rounded-3xl border border-stone-200/90 shadow-[0px_50px_80px_-50px_rgba(15,21,27,0.35)] p-4 sm:p-6 lg:p-8 flex flex-col gap-8">
          <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Create evidence export interactive form */}
            <div className="lg:col-span-8 w-full bg-white rounded-2xl border border-stone-200 shadow-sm overflow-hidden flex flex-col">
              {/* Card Top Bar */}
              <div className="px-5 py-4 bg-[#FAF9F6] border-b border-stone-200 flex justify-between items-center">
                <span className="text-gray-900 text-base font-medium font-['Geist'] leading-5">
                  Create evidence export
                </span>
                <span className="px-2 pt-[3px] pb-1 bg-[#FAF5EE] rounded-md border border-stone-300 text-stone-700 text-[10px] font-normal font-['Geist_Mono'] uppercase leading-4 tracking-wide">
                  Demo
                </span>
              </div>

              {/* Form Content */}
              <div className="p-5 sm:p-6 flex flex-col divide-y divide-stone-200/80">
                {/* 1. Scope */}
                <div className="pb-5 flex flex-col gap-3">
                  <div className="text-gray-900 text-sm font-semibold font-['Geist'] leading-5">
                    Scope
                  </div>
                  <div className="flex flex-wrap gap-2.5">
                    {(["Current engagement", "Current report", "Selected engagements"] as ExportScope[]).map((s) => {
                      const isScopeActive = scope === s;
                      return (
                        <button
                          key={s}
                          type="button"
                          onClick={() => setScope(s)}
                          disabled={stage !== "Draft"}
                          className={`min-h-10 px-3.5 py-2 rounded-xl text-sm font-normal font-['Geist'] leading-5 flex items-center gap-2.5 transition-colors cursor-pointer ${
                            isScopeActive
                              ? "bg-[#EAF3F1] border border-teal-800 text-teal-950 font-medium"
                              : "bg-white border border-stone-300 text-gray-800 hover:border-stone-400"
                          }`}
                        >
                          <div
                            className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                              isScopeActive
                                ? "border-teal-800 bg-white"
                                : "border-stone-400 bg-white"
                            }`}
                          >
                            {isScopeActive && (
                              <div className="w-2.5 h-2.5 rounded-full bg-teal-800" />
                            )}
                          </div>
                          <span>{s}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 2. Date Range */}
                <div className="py-5 flex flex-col gap-3">
                  <div className="text-gray-900 text-sm font-semibold font-['Geist'] leading-5">
                    Date range
                  </div>
                  <div className="flex flex-wrap items-center gap-4">
                    {/* From */}
                    <div className="flex flex-col gap-1 min-w-[170px]">
                      <span className="text-stone-500 text-xs font-normal font-['Geist']">From</span>
                      <div className="min-h-10 px-3 py-2 bg-white rounded-xl border border-stone-300 flex items-center justify-between gap-2 shadow-2xs">
                        <span className="text-gray-800 text-sm font-normal font-['Geist']">
                          07 / 01 / 2026
                        </span>
                        <Calendar className="w-4 h-4 text-gray-600" />
                      </div>
                    </div>

                    {/* To */}
                    <div className="flex flex-col gap-1 min-w-[170px]">
                      <span className="text-stone-500 text-xs font-normal font-['Geist']">To</span>
                      <div className="min-h-10 px-3 py-2 bg-white rounded-xl border border-stone-300 flex items-center justify-between gap-2 shadow-2xs">
                        <span className="text-gray-800 text-sm font-normal font-['Geist']">
                          09 / 30 / 2026
                        </span>
                        <Calendar className="w-4 h-4 text-gray-600" />
                      </div>
                    </div>

                    {/* Timezone Note */}
                    <div className="pt-5 text-stone-500 text-xs font-normal font-['Geist'] leading-5">
                      Timezone: [org timezone]
                    </div>
                  </div>
                </div>

                {/* 3. Include Record Categories */}
                <div className="py-5 flex flex-col gap-3">
                  <div className="text-gray-900 text-sm font-semibold font-['Geist'] leading-5">
                    Include record categories
                  </div>
                  <div className="flex flex-wrap gap-2.5">
                    {CATEGORIES.map((cat) => {
                      const isChecked = selectedCats.includes(cat.id);
                      return (
                        <button
                          key={cat.id}
                          type="button"
                          onClick={() => toggleCategory(cat.id)}
                          disabled={stage !== "Draft"}
                          className={`min-h-10 px-3.5 py-2 rounded-xl border text-sm font-normal font-['Geist'] leading-5 flex items-center gap-2.5 transition-colors cursor-pointer ${
                            isChecked
                              ? "bg-[#EAF3F1] border-teal-800 text-teal-950"
                              : "bg-white border-stone-300 text-gray-800 hover:border-stone-400"
                          }`}
                        >
                          <div
                            className={`w-4 h-4 rounded-[4px] flex items-center justify-center shrink-0 border ${
                              isChecked
                                ? "bg-teal-800 border-teal-800 text-white"
                                : "bg-white border-stone-400"
                            }`}
                          >
                            {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                          </div>
                          <span>{cat.label}</span>
                          {cat.restricted && (
                            <span className="px-1.5 py-0.5 rounded text-[10px] font-['Geist_Mono'] bg-[#FAF5EE] border border-stone-300 text-amber-800 uppercase tracking-tight">
                              restricted
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 4. Sensitive Fields & Format */}
                <div className="py-5 flex flex-col gap-2">
                  <div className="text-gray-900 text-sm font-semibold font-['Geist'] leading-5">
                    Sensitive fields &amp; format
                  </div>
                  <div className="text-stone-700 text-sm font-normal font-['Geist'] leading-5">
                    <span>Sensitive fields: </span>
                    <span className="font-medium text-gray-900">Role-policy controlled</span>
                    <span> · Format: </span>
                    <span className="font-medium text-gray-900">[Only implemented formats appear]</span>
                  </div>
                </div>

                {/* 5. Purpose / Reason Input */}
                <div className="py-5 flex flex-col gap-2.5">
                  <div className="text-gray-900 text-sm font-semibold font-['Geist'] leading-5">
                    Purpose / reason (required)
                  </div>
                  <input
                    type="text"
                    value={purpose}
                    onChange={(e) => setPurpose(e.target.value)}
                    disabled={stage !== "Draft"}
                    placeholder="e.g., Internal procurement review of Q3 advisory engagements"
                    className="w-full min-h-12 px-4 py-2.5 bg-white rounded-xl border border-stone-300 text-sm font-normal font-['Geist'] text-gray-900 placeholder:text-stone-400 focus:outline-none focus:ring-1 focus:ring-teal-800"
                  />
                </div>
              </div>

              {/* Card Footer: Preview & Action Buttons */}
              <div className="px-5 py-4 bg-[#FAF9F6] border-t border-stone-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="text-stone-700 text-sm font-normal font-['Geist'] leading-5">
                  <span>Preview: </span>
                  <span className="font-medium text-gray-900">{scope}</span>
                  <span> · </span>
                  <span className="font-medium text-gray-900">{selectedCats.length}</span>
                  <span> categories · </span>
                  <span className="font-medium text-gray-900">{restrictedCount}</span>
                  <span> restricted</span>
                </div>

                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="px-5 py-2.5 bg-white hover:bg-stone-50 border border-stone-300 rounded-xl text-gray-800 text-sm font-medium font-['Geist'] transition-colors cursor-pointer"
                  >
                    Reset
                  </button>

                  <button
                    type="button"
                    onClick={handleGenerate}
                    disabled={isValidating || !purpose.trim()}
                    className="px-5 py-2.5 bg-stone-700 hover:bg-stone-800 disabled:opacity-50 text-white rounded-xl text-sm font-medium font-['Geist'] transition-colors cursor-pointer shadow-xs"
                  >
                    {isValidating ? "Validating..." : "Generate controlled export"}
                  </button>
                </div>
              </div>
            </div>

            {/* Right Column: 4 Workflow Pipeline Stages + Security Rule Card */}
            <div className="lg:col-span-4 w-full flex flex-col gap-4">
              {/* Workflow Pipeline Stages Card */}
              <div className="p-4 bg-white rounded-2xl border border-stone-200/90 shadow-2xs flex flex-col gap-1.5">
                {/* 1. Draft (Active) */}
                <div
                  className={`px-3 py-2.5 rounded-xl flex items-center justify-between gap-3 transition-colors ${
                    stage === "Draft"
                      ? "bg-[#EAF3F1] border border-teal-800/60"
                      : "bg-white"
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <div
                      className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                        stage === "Draft"
                          ? "border-teal-800 bg-white"
                          : "border-stone-400 bg-white"
                      }`}
                    >
                      {stage === "Draft" && (
                        <div className="w-2.5 h-2.5 rounded-full bg-teal-800" />
                      )}
                    </div>
                    <span className="text-gray-900 text-xs font-semibold font-['Geist']">
                      Draft
                    </span>
                  </div>
                  <span className="text-stone-500 text-xs font-normal font-['Geist']">
                    Scope and fields editable
                  </span>
                </div>

                {/* 2. Validating */}
                <div
                  className={`px-3 py-2.5 rounded-xl flex items-center justify-between gap-3 transition-colors ${
                    stage === "Validating"
                      ? "bg-[#EAF3F1] border border-teal-800/60"
                      : "bg-white"
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <div
                      className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                        stage === "Validating"
                          ? "border-teal-800 bg-white"
                          : "border-stone-400 bg-white"
                      }`}
                    >
                      {stage === "Validating" && (
                        <div className="w-2.5 h-2.5 rounded-full bg-teal-800" />
                      )}
                    </div>
                    <span className="text-gray-900 text-xs font-semibold font-['Geist']">
                      Validating
                    </span>
                  </div>
                  <span className="text-stone-500 text-xs font-normal font-['Geist']">
                    Permissions, field policy, sources, scope
                  </span>
                </div>

                {/* 3. Queued / generating */}
                <div
                  className={`px-3 py-2.5 rounded-xl flex items-center justify-between gap-3 transition-colors ${
                    stage === "Queued / generating"
                      ? "bg-[#EAF3F1] border border-teal-800/60"
                      : "bg-white"
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <div
                      className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                        stage === "Queued / generating"
                          ? "border-teal-800 bg-white"
                          : "border-stone-400 bg-white"
                      }`}
                    >
                      {stage === "Queued / generating" && (
                        <div className="w-2.5 h-2.5 rounded-full bg-teal-800" />
                      )}
                    </div>
                    <span className="text-gray-900 text-xs font-semibold font-['Geist']">
                      Queued / generating
                    </span>
                  </div>
                  <span className="text-stone-500 text-xs font-normal font-['Geist']">
                    You can leave; no duplicate jobs
                  </span>
                </div>

                {/* 4. Ready */}
                <div
                  className={`px-3 py-2.5 rounded-xl flex items-center justify-between gap-3 transition-colors ${
                    stage === "Ready"
                      ? "bg-[#EAF3F1] border border-teal-800/60"
                      : "bg-white"
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <div
                      className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                        stage === "Ready"
                          ? "border-teal-800 bg-white"
                          : "border-stone-400 bg-white"
                      }`}
                    >
                      {stage === "Ready" && (
                        <div className="w-2.5 h-2.5 rounded-full bg-teal-800" />
                      )}
                    </div>
                    <span className="text-gray-900 text-xs font-semibold font-['Geist']">
                      Ready
                    </span>
                  </div>
                  <span className="text-stone-500 text-xs font-normal font-['Geist']">
                    Complete for selected categories
                  </span>
                </div>
              </div>

              {/* Security Rule Card */}
              <div className="px-5 py-4 bg-white rounded-2xl border border-stone-200/90 shadow-2xs flex flex-col gap-1.5">
                <div className="text-teal-800 text-xs font-semibold font-['Geist_Mono'] uppercase tracking-wider">
                  Security rule
                </div>
                <p className="text-gray-900 text-sm font-normal font-['Geist'] leading-relaxed">
                  Generation and download are themselves auditable events, subject to least privilege, data minimization and applicable retention and privacy rules.
                </p>
              </div>
            </div>
          </div>

          {/* Bottom Grid: 6 Source Categories Included in Manifest */}
          <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-6 pt-6 border-t border-stone-200">
            {DOWNSTREAM_CATEGORIES.map((item) => (
              <div
                key={item.source}
                className="pt-3.5 border-t border-stone-300 flex flex-col gap-1"
              >
                <div className="text-teal-800 text-xs font-normal font-['Geist_Mono'] uppercase leading-4 tracking-wide">
                  {item.source}
                </div>
                <div className="text-gray-900 text-base font-semibold font-['Geist'] leading-6">
                  {item.title}
                </div>
                <div className="text-stone-500 text-sm font-normal font-['Geist'] leading-relaxed">
                  {item.desc}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
