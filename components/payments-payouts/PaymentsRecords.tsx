'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Check } from 'lucide-react';
import { SectionHeader } from '@/components/shared/SectionHeader';

const bundle = [
  ['payment_record', 'PAY-••••-•••'],
  ['payout_record', 'PO-••••-•••'],
  ['provider_ref', 'where applicable · masked'],
  ['contract / milestone', 'v4 / Milestone 2 v2'],
  ['amount + currency', '[resolved to payment version]'],
  ['support_ref', 'SUP-•••• (non-sensitive)'],
];

const groups: { name: string; basis: string; states: Record<string, string> }[] = [
  {
    name: 'Funding',
    basis: 'Provider funding confirmation',
    states: {
      not_started: 'Funding has not been initiated.',
      action_required: 'A funding step needs the buyer’s action.',
      processing: 'Funding initiated; provider confirmation pending.',
      confirmed: 'The provider confirmed funding.',
      exception: 'Funding failed or needs review; funds are not shown as available.',
    },
  },
  {
    name: 'Release',
    basis: 'Source-grounded concept',
    states: {
      blocked: 'At least one governing dependency unresolved.',
      ready: 'All governing dependencies satisfied at evaluation time.',
      released: 'Release executed; a payout is not implied.',
    },
  },
  {
    name: 'Payout',
    basis: 'Provider payout evidence',
    states: {
      not_ready: 'Payout prerequisites are incomplete.',
      ready: 'Prerequisites complete; awaiting release or initiation.',
      processing: 'Payout initiated with the provider; not yet received.',
      completed: 'Payout completed with authoritative completion evidence.',
      exception: 'Payout failed or was returned; a recovery path is shown.',
    },
  },
];

const guarantees = [
  'A release event does not imply a completed payout.',
  'A payout is never shown as completed without authoritative completion evidence.',
  'Amount and currency resolve to a specific engagement / milestone / payment version.',
  'Material contract or milestone changes invalidate stale release readiness until recomputed.',
  'Active hold, dispute, refund or cancellation states appear before any contradictory primary action.',
  'Commands are idempotent — retries cannot duplicate money movement.',
];

export const PaymentsRecords: React.FC = () => {
  const [selected, setSelected] = useState({ group: 'Release', state: 'blocked' });
  const group = groups.find((g) => g.name === selected.group) ?? groups[1];

  return (
    <section id="records" className="bg-white border-y border-[#E6E1D8] py-16 sm:py-24 lg:py-28">
      <div className="max-w-[1344px] mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Payment records & reconciliation"
          title="A durable record,"
          accent="resolved to an exact version."
          aside={
            <Link
              href="/audit-and-reporting"
              className="min-h-11 px-5 bg-[#0F151B] hover:bg-[#1E2730] text-white text-base font-medium rounded-[10px] inline-flex items-center transition-colors"
            >
              Explore payment records
            </Link>
          }
        />

        <div className="mt-10 sm:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Reference bundle */}
          <div className="lg:col-span-5 p-5 sm:p-6 bg-[#10161C] rounded-3xl">
            <div className="flex items-center justify-between gap-3 mb-2">
              <h3 className="text-white text-base font-semibold">Reference bundle</h3>
              <span className="px-1.5 py-0.5 bg-[#2A2414] rounded-[5px] outline outline-1 outline-offset-[-1px] outline-[#6B5520] text-[#E2B26B] text-[10px] font-mono uppercase tracking-wide">
                Sanitized
              </span>
            </div>
            <dl className="divide-y divide-white/10 font-mono text-xs sm:text-sm">
              {bundle.map(([k, v]) => (
                <div key={k} className="py-3 grid grid-cols-[130px_1fr] sm:grid-cols-[160px_1fr] gap-3">
                  <dt className="text-gray-400">{k}</dt>
                  <dd className="text-white break-words">{v}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-4 relative h-48 sm:h-52 rounded-2xl overflow-hidden bg-stone-300">
              <Image
                src="/images/payments-payouts/payment-documents-desk.webp"
                alt="Payment documents reviewed at a desk"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
            </div>
          </div>

          {/* State normalization */}
          <div className="lg:col-span-7 p-5 sm:p-6 bg-white rounded-3xl outline outline-1 outline-offset-[-1px] outline-[#E6E1D8]">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
              <h3 className="text-[#0F151B] text-xl font-semibold">Payment &amp; payout states</h3>
              <span className="px-1.5 py-0.5 bg-[#FBEFDC] rounded-[5px] outline outline-1 outline-offset-[-1px] outline-[#F0D2A6] text-[#7A4A12] text-[10px] font-mono uppercase tracking-wide">
                Recommended normalization
              </span>
            </div>

            <div className="flex flex-col gap-3">
              {groups.map((g) => (
                <div key={g.name} className="grid grid-cols-1 sm:grid-cols-[90px_1fr] gap-2 sm:gap-3 items-start">
                  <span className="pt-2.5 text-[#6B7280] text-[11px] font-mono uppercase tracking-wider">{g.name}</span>
                  <div className="flex flex-wrap gap-2">
                    {Object.keys(g.states).map((st) => {
                      const isSelected = selected.group === g.name && selected.state === st;
                      return (
                        <button
                          key={st}
                          type="button"
                          aria-pressed={isSelected}
                          onClick={() => setSelected({ group: g.name, state: st })}
                          className={`min-h-10 px-3 rounded-lg outline outline-1 outline-offset-[-1px] text-xs sm:text-sm font-mono transition-colors ${
                            isSelected ? 'bg-[#0F151B] outline-[#0F151B] text-white' : 'bg-white outline-[#D9D2C5] text-[#2B333B] hover:bg-stone-50'
                          }`}
                        >
                          {st}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="p-4 bg-[#F6F5F2] rounded-xl outline outline-1 outline-offset-[-1px] outline-[#E6E1D8]">
                <div className="text-[#6B7280] text-[11px] font-mono uppercase tracking-wide mb-1">User-facing meaning</div>
                <div className="text-[#5A6169] text-xs font-mono uppercase tracking-wide leading-5">
                  {group.states[selected.state]}
                </div>
              </div>
              <div className="p-4 bg-[#F6F5F2] rounded-xl outline outline-1 outline-offset-[-1px] outline-[#E6E1D8]">
                <div className="text-[#6B7280] text-[11px] font-mono uppercase tracking-wide mb-1">Source basis</div>
                <div className="text-[#5A6169] text-xs font-mono uppercase tracking-wide leading-5">{group.basis}</div>
              </div>
            </div>

            <ul className="mt-5 border-t border-[#E6E1D8] divide-y divide-[#E6E1D8]">
              {guarantees.map((g) => (
                <li key={g} className="py-3 flex items-start gap-3 text-[#0F151B] text-sm leading-6">
                  <Check className="w-4 h-4 text-[#0B6E69] shrink-0 mt-1" />
                  {g}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PaymentsRecords;
