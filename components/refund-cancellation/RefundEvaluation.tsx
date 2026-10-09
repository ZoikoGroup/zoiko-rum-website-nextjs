'use client';

import React, { useState } from 'react';
import { SectionHeader } from '@/components/shared/SectionHeader';

const rows = [
  ['Relevance', 'Whether a refund review applies to this cancellation.', 'Not every cancellation creates a refund.'],
  ['Basis', 'Governing policy/term/config reference and current payment state.', 'No hidden support discretion.'],
  ['Amount', 'Only an authoritative calculated/approved amount and currency.', 'No invented percentages or estimates.'],
  ['Authorization', 'Who or what approved the refund, and required approvals.', 'Requester is not automatically authorizer.'],
  ['Execution', 'Processing status and provider reference where applicable.', 'Approved ≠ completed.'],
  ['Failure', 'A clear recovery path and whether the approved outcome stays valid.', 'No silent reversal on provider failure.'],
  ['Record', 'Final transaction reference, decision event and audit link.', 'Durable record.'],
];

const states: Record<string, string> = {
  'Not Applicable': 'No refund review applies to this cancellation under the governing terms.',
  'Review Required': 'A refund review is relevant; basis and current payment state are being assessed.',
  'Awaiting Authorization': 'A refund outcome is proposed and waits for the required approver.',
  Approved: 'The refund is authorized. It is not yet executed — approved is not completed.',
  Processing: 'The provider is executing the refund; a reference is shown where permitted.',
  Completed: 'The provider confirmed the refund. The final reference is in the record.',
  Failed: 'Execution failed. A recovery path is shown; the approved outcome is not silently reversed.',
  Cancelled: 'The refund case was withdrawn or superseded, with the reason recorded.',
};

export const RefundEvaluation: React.FC = () => {
  const [selected, setSelected] = useState('Review Required');

  return (
    <section id="refund" className="bg-[#F6F5F2] py-16 sm:py-24 lg:py-28">
      <div className="max-w-[1344px] mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Refund evaluation & execution"
          title="Approved is not completed."
          accent="Both are shown."
          aside={
            <button
              type="button"
              onClick={() => setSelected('Approved')}
              className="min-h-11 px-5 bg-[#0F151B] hover:bg-[#1E2730] text-white text-base font-medium rounded-[10px] inline-flex items-center transition-colors"
            >
              Why is it still pending?
            </button>
          }
        />

        <div className="mt-10 sm:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Evaluation table */}
          <dl className="lg:col-span-7 border-y border-[#D9C7A6] divide-y divide-[#E6E1D8]">
            {rows.map(([label, body, rule]) => (
              <div key={label} className="py-5 grid grid-cols-1 sm:grid-cols-[140px_1fr_1fr] gap-1.5 sm:gap-5">
                <dt className="text-[#0F151B] text-base font-medium">{label}</dt>
                <dd className="text-[#5A6169] text-sm leading-6">{body}</dd>
                <dd className="text-[#0B6E69] text-sm font-medium leading-6">{rule}</dd>
              </div>
            ))}
          </dl>

          {/* Refund case states */}
          <div className="lg:col-span-5 p-5 sm:p-6 bg-white rounded-3xl outline outline-1 outline-offset-[-1px] outline-[#E6E1D8] lg:sticky lg:top-44">
            <div className="flex items-center justify-between gap-3 mb-4">
              <span className="text-[#6B7280] text-[11px] font-mono uppercase tracking-wider">Refund case states</span>
              <span className="px-1.5 py-0.5 bg-[#FBEFDC] rounded-[5px] outline outline-1 outline-offset-[-1px] outline-[#F0D2A6] text-[#7A4A12] text-[10px] font-mono uppercase tracking-wide">
                Recommended
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {Object.keys(states).map((key) => {
                const isSelected = key === selected;
                return (
                  <button
                    key={key}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setSelected(key)}
                    className={`min-h-10 px-3 rounded-xl outline outline-1 outline-offset-[-1px] text-sm transition-colors ${
                      isSelected ? 'bg-[#0F151B] outline-[#0F151B] text-white' : 'bg-white outline-[#D9D2C5] text-[#2B333B] hover:bg-stone-50'
                    }`}
                  >
                    {key}
                  </button>
                );
              })}
            </div>
            <div className="mt-4 p-4 bg-[#10161C] rounded-2xl">
              <div className="text-[#9ED3C8] text-[11px] font-mono uppercase tracking-wider mb-1.5">{selected}</div>
              <p className="text-white text-sm sm:text-base leading-6">{states[selected]}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RefundEvaluation;
