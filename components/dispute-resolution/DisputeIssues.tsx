'use client';

import React, { useState } from 'react';
import { SectionHeader } from '@/components/shared/SectionHeader';

const issues = [
  {
    label: 'Scope / deliverable',
    framing: '“The delivered work does not match the agreed scope or milestone.”',
    guardrail: 'Link to the exact contract / SOW / milestone version.',
  },
  {
    label: 'Acceptance',
    framing: '“The acceptance decision does not reflect the agreed acceptance criteria.”',
    guardrail: 'Reference the criteria and the recorded acceptance decision.',
  },
  {
    label: 'Change order',
    framing: '“The work changed without an agreed change to scope, price or timing.”',
    guardrail: 'Link the change request and the version it would amend.',
  },
  {
    label: 'Payment / release',
    framing: '“Funds were not released or held as the governing terms describe.”',
    guardrail: 'Show the payment state from Payment Protection — never a derived score.',
  },
  {
    label: 'Cancellation / refund',
    framing: '“The engagement ended and the refund or cancellation outcome is unclear.”',
    guardrail: 'Route to Refund & Cancellation; show its current status.',
  },
  {
    label: 'Other concern',
    framing: '“Something else about this engagement needs a governed review.”',
    guardrail: 'Describe facts neutrally; safety concerns route to Trust & Safety.',
  },
];

export const DisputeIssues: React.FC = () => {
  const [active, setActive] = useState(0);
  const issue = issues[active];

  return (
    <section id="issues" className="bg-[#F6F5F2] pb-16 sm:pb-24">
      <div className="max-w-[1344px] mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="When a dispute happens"
          title="Common engagement issues,"
          accent="framed neutrally."
          aside="Select an issue to see how it is framed and the guardrail that applies."
        />

        <div className="mt-10 sm:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-4">
          {/* Issue selector */}
          <div className="lg:col-span-4 flex lg:flex-col gap-2 overflow-x-auto no-scrollbar">
            {issues.map((item, idx) => {
              const isActive = idx === active;
              return (
                <button
                  key={item.label}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActive(idx)}
                  className={`min-h-14 px-4 py-3 rounded-2xl outline outline-1 outline-offset-[-1px] flex items-center gap-3 text-left shrink-0 transition-colors ${
                    isActive
                      ? 'bg-[#0F151B] outline-[#0F151B] text-white'
                      : 'bg-white outline-[#E6E1D8] text-[#0F151B] hover:bg-stone-50'
                  }`}
                >
                  <span
                    className={`size-8 rounded-[10px] flex items-center justify-center text-xs font-mono shrink-0 ${
                      isActive ? 'bg-[#1F2A33] text-[#9ED3C8]' : 'bg-[#F6F5F2] text-[#5A6169]'
                    }`}
                  >
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="text-base font-medium whitespace-nowrap">{item.label}</span>
                </button>
              );
            })}
          </div>

          {/* Framed issue panel */}
          <div className="lg:col-span-8 relative min-h-80 lg:min-h-full rounded-3xl overflow-hidden bg-[#C9C1B3] flex items-end">
            <div className="absolute inset-0 bg-linear-to-t from-[#10161C]/90 via-[#10161C]/40 to-[#10161C]/10" />
            <div className="relative p-6 sm:p-8 max-w-[640px] flex flex-col gap-3.5">
              <span className="w-fit px-1.5 py-0.5 bg-[#E2B26B]/10 rounded-[5px] outline outline-1 outline-offset-[-1px] outline-[#E2B26B]/35 text-[#E2B26B] text-[10px] font-mono uppercase tracking-wide">
                UI example
              </span>
              <p className="text-white text-2xl sm:text-3xl font-medium leading-snug">{issue.framing}</p>
              <div className="flex flex-wrap items-start gap-x-2.5 gap-y-1">
                <span className="pt-0.5 text-[#9ED3C8] text-xs font-mono font-medium uppercase tracking-wider">
                  Guardrail
                </span>
                <span className="text-white/90 text-sm leading-5">{issue.guardrail}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DisputeIssues;
