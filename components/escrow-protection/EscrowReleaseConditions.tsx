'use client';

import React, { useState } from 'react';
import { Check } from 'lucide-react';
import { SectionHeader } from '@/components/shared/SectionHeader';

const conditions = [
  { title: 'Funding confirmed', body: 'The supported funding step has been confirmed for this milestone.', status: 'Satisfied', pending: false },
  { title: 'Correct contract + milestone version', body: 'Release eligibility is tied to the currently governing version.', status: 'Satisfied', pending: false },
  { title: 'Deliverable submitted', body: 'Required work and evidence has been submitted.', status: 'Satisfied', pending: false },
  { title: 'Milestone acceptance', body: 'The authorized acceptance decision controls the milestone state.', status: 'Pending · Finance Lead', pending: true },
  { title: 'Required approval', body: 'Organizational approval requirements are shown when they apply.', status: 'Complete', pending: false },
  { title: 'Payment hold', body: 'An active hold prevents release until its owning process resolves it.', status: 'None', pending: false },
  { title: 'Dispute state', body: 'An open dispute can affect payment state under governing terms.', status: 'None', pending: false },
  { title: 'Provider / payment availability', body: 'Provider or market conditions may affect execution even when engagement conditions are satisfied.', status: 'Available', pending: false },
];

const states: Record<string, { meaning: string; next: string[] }> = {
  NOT_FUNDED: { meaning: 'Milestone agreed; no confirmed funding.', next: ['FUNDING_PENDING', 'NOT_AVAILABLE'] },
  FUNDING_PENDING: { meaning: 'Funding initiated; provider confirmation outstanding.', next: ['FUNDED', 'NOT_FUNDED'] },
  FUNDED: { meaning: 'Provider-confirmed funding for the current milestone version.', next: ['AWAITING_DELIVERY', 'HOLD_ACTIVE', 'SUPERSEDED'] },
  AWAITING_DELIVERY: { meaning: 'Funded; deliverable not yet submitted.', next: ['AWAITING_REVIEW', 'HOLD_ACTIVE', 'REFUND_PENDING'] },
  AWAITING_REVIEW: { meaning: 'Deliverable submitted; acceptance/approval unresolved.', next: ['RELEASE_ELIGIBLE', 'CHANGES_REQUESTED', 'HOLD_ACTIVE', 'DISPUTE_ACTIVE'] },
  CHANGES_REQUESTED: { meaning: 'Acceptance authority requested changes against the criteria.', next: ['AWAITING_REVIEW', 'DISPUTE_ACTIVE'] },
  RELEASE_ELIGIBLE: { meaning: 'All release conditions satisfied at evaluation time.', next: ['RELEASE_PENDING', 'HOLD_ACTIVE'] },
  RELEASE_PENDING: { meaning: 'Release initiated; provider outcome not yet confirmed.', next: ['RELEASED', 'HOLD_ACTIVE'] },
  RELEASED: { meaning: 'Provider-confirmed release outcome.', next: [] },
  HOLD_ACTIVE: { meaning: 'An owning process has blocked release.', next: ['AWAITING_REVIEW', 'RELEASE_ELIGIBLE', 'REFUND_PENDING'] },
  DISPUTE_ACTIVE: { meaning: 'Open dispute affects payment state under governing terms.', next: ['HOLD_ACTIVE', 'RELEASE_ELIGIBLE', 'REFUND_PENDING'] },
  REFUND_PENDING: { meaning: 'A refund process exists; outcome not yet confirmed.', next: ['REFUNDED'] },
  REFUNDED: { meaning: 'Provider-confirmed refund outcome.', next: [] },
  SUPERSEDED: { meaning: 'Milestone version changed after funding; conditions are stale.', next: ['AWAITING_REVIEW', 'REFUND_PENDING'] },
  NOT_AVAILABLE: { meaning: 'Mechanism not available for this market or engagement.', next: [] },
};

export const EscrowReleaseConditions: React.FC = () => {
  const [selected, setSelected] = useState('AWAITING_REVIEW');
  const current = states[selected];

  return (
    <section id="release-conditions" className="bg-[#F6F5F2] py-16 sm:py-24 lg:py-28">
      <div className="max-w-[1344px] mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Release conditions & explainability"
          title="Not a release button —"
          accent="a reason for every state."
          aside="Every condition is explained and linked to its authoritative record. No hidden risk scores."
        />

        <div className="mt-10 sm:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Conditions checklist */}
          <div className="lg:col-span-7 bg-white rounded-3xl outline outline-1 outline-offset-[-1px] outline-[#E6E1D8] overflow-hidden">
            <div className="px-5 py-4 bg-[#F6F5F2] border-b border-[#E6E1D8] flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-[#0F151B] text-base font-semibold">Release conditions · Milestone 2</h3>
              <span className="px-1.5 py-0.5 bg-[#FBEFDC] rounded-[5px] outline outline-1 outline-offset-[-1px] outline-[#F0D2A6] text-[#7A4A12] text-[10px] font-mono uppercase tracking-wide">
                Scenario: Awaiting review
              </span>
            </div>
            <ul className="divide-y divide-[#E6E1D8]">
              {conditions.map((c) => (
                <li key={c.title} className="px-4 sm:px-5 py-4 flex flex-wrap sm:flex-nowrap items-start gap-x-4 gap-y-2">
                  <span
                    className={`size-7 rounded-full shrink-0 flex items-center justify-center text-xs ${
                      c.pending ? 'bg-[#FBEFDC] text-[#7A4A12]' : 'bg-[#E2EFEC] text-[#0B6E69]'
                    }`}
                  >
                    {c.pending ? '!' : <Check className="w-3.5 h-3.5" />}
                  </span>
                  <div className="flex-1 min-w-0 basis-[calc(100%-2.75rem)] sm:basis-0">
                    <div className="text-[#0F151B] text-sm sm:text-base font-medium">{c.title}</div>
                    <div className="text-[#5A6169] text-sm leading-6">{c.body}</div>
                  </div>
                  <span
                    className={`px-2.5 py-0.5 rounded-full outline outline-1 outline-offset-[-1px] text-xs leading-5 shrink-0 ml-11 sm:ml-0 ${
                      c.pending
                        ? 'bg-[#FBEFDC] outline-[#F0D2A6] text-[#7A4A12]'
                        : 'bg-[#E2EFEC] outline-[#A8D5CC] text-[#0B6E69]'
                    }`}
                  >
                    {c.status}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Eligibility explanation */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <div className="p-6 bg-[#10161C] rounded-3xl text-white">
              <div className="text-gray-400 text-[11px] font-mono uppercase tracking-wider mb-2">Release eligibility</div>
              <h3 className="text-2xl font-semibold mb-2">Release is not available yet</h3>
              <p className="text-gray-300 text-sm sm:text-base leading-6 mb-5">
                Finance Lead reviews the milestone against the current acceptance criteria.
              </p>
              <button
                type="button"
                className="min-h-11 px-5 bg-white hover:bg-stone-100 text-[#0F151B] text-sm font-medium rounded-[10px] transition-colors"
              >
                Open diagnostic
              </button>
            </div>
            <div className="p-5 bg-white rounded-2xl outline outline-1 outline-offset-[-1px] outline-[#E6E1D8]">
              <div className="text-[#0B6E69] text-[11px] font-mono uppercase tracking-wider mb-2">Design rule</div>
              <p className="text-[#0F151B] text-sm leading-6">
                If eligibility is computed, the user-visible factors are explained and each one links
                to its authoritative record where permissions allow.
              </p>
            </div>
          </div>
        </div>

        {/* State machine explorer */}
        <div className="mt-8 p-6 sm:p-7 bg-white rounded-3xl outline outline-1 outline-offset-[-1px] outline-[#E6E1D8]">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <h3 className="text-[#0F151B] text-xl font-semibold">Recommended payment-protection states</h3>
            <span className="px-1.5 py-0.5 bg-[#FBEFDC] rounded-[5px] outline outline-1 outline-offset-[-1px] outline-[#F0D2A6] text-[#7A4A12] text-[10px] font-mono uppercase tracking-wide">
              Implementation recommendation · Not yet live
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {Object.keys(states).map((key) => {
              const isSelected = key === selected;
              const isNext = current.next.includes(key);
              return (
                <button
                  key={key}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setSelected(key)}
                  className={`min-h-10 px-3 rounded-lg outline outline-1 outline-offset-[-1px] text-xs font-mono transition-colors ${
                    isSelected
                      ? 'bg-[#0F151B] outline-[#0F151B] text-white'
                      : isNext
                        ? 'bg-[#E2EFEC] outline-[#0B6E69]/40 text-[#0B6E69]'
                        : 'bg-white outline-[#E6E1D8] text-[#2B333B] hover:bg-stone-50'
                  }`}
                >
                  {key}
                </button>
              );
            })}
          </div>
          <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="p-4 bg-[#F6F5F2] rounded-xl outline outline-1 outline-offset-[-1px] outline-[#E6E1D8]">
              <div className="text-[#6B7280] text-[11px] font-mono uppercase tracking-wide mb-1">Meaning</div>
              <div className="text-[#5A6169] text-xs font-mono uppercase tracking-wide leading-5">{current.meaning}</div>
            </div>
            <div className="p-4 bg-[#F6F5F2] rounded-xl outline outline-1 outline-offset-[-1px] outline-[#E6E1D8]">
              <div className="text-[#6B7280] text-[11px] font-mono uppercase tracking-wide mb-1">Allowed next transitions</div>
              <div className="text-[#5A6169] text-xs font-mono uppercase tracking-wide leading-5">
                {current.next.length ? current.next.join(' · ') : 'None · terminal state'}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EscrowReleaseConditions;
