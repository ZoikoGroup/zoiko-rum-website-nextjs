'use client';

import React, { useState } from 'react';

export const PolicyEngineRuleBuilder: React.FC = () => {
  const [activeStep, setActiveStep] = useState<string>('02');

  return (
    <section id="rule-builder" className="py-20 sm:py-24 bg-[#F6F5F2] border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header: Heading on left, Description on right */}
        <div className="mb-14 flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 mb-4 text-[#0B6E69] text-xs font-mono tracking-widest uppercase font-semibold">
              <span className="w-4 h-0.5 bg-[#0B6E69]" />
              BUILD RULES WITHOUT CODE
            </div>
            <h2 className="text-4xl sm:text-5xl lg:text-[54px] font-bold text-gray-900 tracking-tight leading-[1.08]">
              Controlled attributes.
              <br />
              <span className="font-['Instrument_Serif'] italic font-normal text-gray-900 block mt-1">
                Plain-language results.
              </span>
            </h2>
          </div>

          <div className="lg:max-w-md self-start lg:pt-8">
            <p className="text-gray-600 text-base sm:text-lg font-normal leading-relaxed">
              Rules use an approved attribute registry, valid operators, and approved outcomes — no free-form scripts, no hidden logic.
            </p>
          </div>
        </div>

        {/* Visual Rule Builder Window */}
        <div className="bg-white rounded-3xl border border-stone-300 shadow-2xl shadow-stone-900/10 overflow-hidden">
          {/* Top Bar */}
          <div className="px-6 py-4 bg-stone-100 border-b border-stone-200 flex flex-wrap justify-between items-center gap-4">
            <div className="flex items-center gap-3">
              <span className="text-base font-semibold text-gray-900">
                Regulated Advisory Policy
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-mono font-medium bg-slate-200 text-teal-800 border border-slate-300">
                <span className="w-1.5 h-1.5 rounded-full bg-teal-800" />
                Schema Validated
              </span>
            </div>
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-mono bg-gray-900 text-white hover:bg-gray-800 transition-colors shadow-sm"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                Preview Impact
              </button>
              <button
                type="button"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-mono bg-stone-200 text-teal-800 hover:bg-stone-300 transition-colors border border-stone-300"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-teal-800" />
                Publish v4.3
              </button>
            </div>
          </div>

          {/* Builder Layout: Sidebar, Canvas, Inspector */}
          <div className="grid grid-cols-1 md:grid-cols-12 min-h-[500px]">
            {/* Step Selector (2 cols) */}
            <div className="md:col-span-2 p-3 border-b md:border-b-0 md:border-r border-stone-200 bg-stone-50/50 space-y-1">
              {[
                { id: '01', name: 'Scope' },
                { id: '02', name: 'Rule Group' },
                { id: '03', name: 'Actions' },
                { id: '04', name: 'Exceptions' },
              ].map((step) => {
                const isActive = activeStep === step.id;
                return (
                  <button
                    key={step.id}
                    onClick={() => setActiveStep(step.id)}
                    className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm text-left transition-colors ${
                      isActive
                        ? 'bg-gray-900 text-white font-medium shadow-sm'
                        : 'text-gray-700 hover:bg-stone-200/60'
                    }`}
                  >
                    <span
                      className={`text-xs font-mono ${
                        isActive ? 'text-emerald-300 font-medium' : 'text-zinc-500'
                      }`}
                    >
                      {step.id}
                    </span>
                    <span>{step.name}</span>
                  </button>
                );
              })}
            </div>

            {/* Canvas / Condition Blocks (7 cols) */}
            <div className="md:col-span-7 p-6 bg-stone-50 space-y-5">
              {/* Rule Group 1 */}
              <div className="p-5 bg-white rounded-2xl border border-stone-300 shadow-sm space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-semibold text-gray-900">
                    Rule Group · Jurisdiction Eligibility
                  </h4>
                  <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-xs font-mono bg-slate-100 text-teal-800 border border-slate-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-teal-800" />
                    Active
                  </span>
                </div>

                {/* Condition Row 1 */}
                <div className="p-2.5 bg-slate-100 rounded-xl border border-teal-800 grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <div className="p-2 bg-white rounded-lg border border-stone-200">
                    <div className="text-[10px] font-mono text-zinc-500 uppercase tracking-wide">
                      ATTRIBUTE
                    </div>
                    <div className="text-sm text-gray-900 font-medium">Service Category</div>
                  </div>
                  <div className="p-2 bg-white rounded-lg border border-stone-200">
                    <div className="text-[10px] font-mono text-zinc-500 uppercase tracking-wide">
                      OPERATOR
                    </div>
                    <div className="text-sm text-gray-900 font-medium">equals</div>
                  </div>
                  <div className="p-2 bg-white rounded-lg border border-stone-200">
                    <div className="text-[10px] font-mono text-zinc-500 uppercase tracking-wide">
                      VALUE
                    </div>
                    <div className="text-sm text-gray-900 font-medium">Regulated Advisory</div>
                  </div>
                </div>

                {/* Connector */}
                <div className="flex justify-center">
                  <span className="px-2.5 py-0.5 rounded text-xs font-mono bg-slate-200 text-teal-800 border border-slate-300">
                    AND
                  </span>
                </div>

                {/* Condition Row 2 */}
                <div className="p-2.5 bg-slate-100 rounded-xl border border-teal-800 grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <div className="p-2 bg-white rounded-lg border border-stone-200">
                    <div className="text-[10px] font-mono text-zinc-500 uppercase tracking-wide">
                      ATTRIBUTE
                    </div>
                    <div className="text-sm text-gray-900 font-medium">Professional Standing</div>
                  </div>
                  <div className="p-2 bg-white rounded-lg border border-stone-200">
                    <div className="text-[10px] font-mono text-zinc-500 uppercase tracking-wide">
                      OPERATOR
                    </div>
                    <div className="text-sm text-gray-900 font-medium">satisfies</div>
                  </div>
                  <div className="p-2 bg-white rounded-lg border border-stone-200">
                    <div className="text-[10px] font-mono text-zinc-500 uppercase tracking-wide">
                      VALUE
                    </div>
                    <div className="text-sm text-gray-900 font-medium">Bar / Regulatory Association</div>
                  </div>
                </div>
              </div>

              {/* Rule Group 2 */}
              <div className="p-5 bg-white rounded-2xl border border-stone-300 shadow-sm space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-semibold text-gray-900">
                    Rule Group · Authority Threshold
                  </h4>
                  <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-xs font-mono bg-amber-50 text-amber-800 border border-amber-200">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-600" />
                    Approval Required
                  </span>
                </div>

                <div className="p-2.5 bg-slate-100 rounded-xl border border-teal-800 grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <div className="p-2 bg-white rounded-lg border border-stone-200">
                    <div className="text-[10px] font-mono text-zinc-500 uppercase tracking-wide">
                      ATTRIBUTE
                    </div>
                    <div className="text-sm text-gray-900 font-medium">Contract Value</div>
                  </div>
                  <div className="p-2 bg-white rounded-lg border border-stone-200">
                    <div className="text-[10px] font-mono text-zinc-500 uppercase tracking-wide">
                      OPERATOR
                    </div>
                    <div className="text-sm text-gray-900 font-medium">exceeds</div>
                  </div>
                  <div className="p-2 bg-white rounded-lg border border-stone-200">
                    <div className="text-[10px] font-mono text-zinc-500 uppercase tracking-wide">
                      VALUE
                    </div>
                    <div className="text-sm text-gray-900 font-medium">$100,000 USD</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Inspector Panel (3 cols) */}
            <div className="md:col-span-3 p-5 border-t md:border-t-0 md:border-l border-stone-200 bg-white space-y-4">
              <div className="text-xs font-mono uppercase tracking-wider text-zinc-500 font-semibold border-b border-stone-200 pb-2">
                INSPECTOR · SELECTED ATTRIBUTE
              </div>

              <div className="space-y-3 text-xs">
                <div>
                  <div className="font-mono text-zinc-400">attribute_id</div>
                  <div className="font-mono text-gray-900 font-semibold mt-0.5">
                    trust.jurisdiction_standing
                  </div>
                </div>
                <div>
                  <div className="font-mono text-zinc-400">domain_owner</div>
                  <div className="text-gray-900 font-medium mt-0.5">
                    Trust &amp; Verification
                  </div>
                </div>
                <div>
                  <div className="font-mono text-zinc-400">data_type</div>
                  <div className="font-mono text-gray-900 mt-0.5">verified_enum</div>
                </div>
                <div>
                  <div className="font-mono text-zinc-400">freshness</div>
                  <div className="font-mono text-emerald-700 font-semibold mt-0.5">live_api</div>
                </div>
                <div>
                  <div className="font-mono text-zinc-400">sensitivity</div>
                  <div className="font-mono text-amber-700 font-semibold mt-0.5">confidential</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
