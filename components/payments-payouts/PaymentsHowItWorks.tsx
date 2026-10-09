'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { SectionHeader } from '@/components/shared/SectionHeader';

const stages = [
  {
    label: 'Prepare',
    buyer: 'Review amount, currency and applicable payment terms before committing.',
    professional: 'Complete any payout configuration required for the supported market/program.',
    object: 'Pre-commitment summary',
  },
  {
    label: 'Fund',
    buyer: 'Complete the supported funding step — initiated is not the same as confirmed.',
    professional: 'See whether funding is confirmed before starting the work.',
    object: 'Funding card',
  },
  {
    label: 'Govern',
    buyer: 'Acceptance, approvals, holds and disputes govern what can happen next.',
    professional: 'See which dependencies affect release, and who owns each one.',
    object: 'Release readiness panel',
  },
  {
    label: 'Release',
    buyer: 'Release proceeds only when the governing conditions are met.',
    professional: 'See that release occurred — a release is not yet a payout.',
    object: 'Release event',
  },
  {
    label: 'Settle & payout',
    buyer: 'See settlement status where the mechanism exposes it.',
    professional: 'Track payout from initiated to completed, with the destination masked.',
    object: 'Payout timeline',
  },
  {
    label: 'Retain',
    buyer: 'Keep a payment record resolved to the exact engagement version.',
    professional: 'Keep a payout record with provider reference where applicable.',
    object: 'Payment & payout record',
  },
];

export const PaymentsHowItWorks: React.FC = () => {
  const [active, setActive] = useState(0);
  const stage = stages[active];

  return (
    <section id="how-it-works" className="bg-white border-y border-[#E6E1D8] py-16 sm:py-24 lg:py-28">
      <div className="max-w-[1344px] mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="How payments & payouts work"
          title="Six stages,"
          accent="two perspectives."
          aside="Select a stage to see what the buyer and the professional each experience."
        />

        {/* Stepper */}
        <div className="mt-10 sm:mt-12 relative">
          <span className="absolute left-8 right-8 top-6 sm:top-8 h-0.5 bg-[#D9D2C5]" />
          <ol className="relative grid grid-cols-6">
            {stages.map((s, idx) => {
              const isActive = idx === active;
              return (
                <li key={s.label} className="flex justify-center">
                  <button
                    type="button"
                    onClick={() => setActive(idx)}
                    aria-pressed={isActive}
                    className="flex flex-col items-center gap-2 group"
                  >
                    <span
                      className={`rounded-full flex items-center justify-center text-base sm:text-xl font-semibold transition-all ${
                        isActive
                          ? 'size-12 sm:size-16 bg-[#0B6E69] text-white shadow-[0px_14px_26px_-12px_rgba(10,102,96,0.60)]'
                          : 'size-10 sm:size-14 mt-1 bg-white outline outline-1 outline-offset-[-1px] outline-[#D9D2C5] text-[#5A6169] group-hover:outline-[#0B6E69]'
                      }`}
                    >
                      {idx + 1}
                    </span>
                    <span className={`hidden sm:block text-sm lg:text-base text-center ${isActive ? 'text-[#0F151B] font-medium' : 'text-[#2B333B]'}`}>
                      {s.label}
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>

        {/* Stage panel */}
        <div className="mt-6 bg-white rounded-3xl outline outline-1 outline-offset-[-1px] outline-[#E6E1D8] overflow-hidden grid grid-cols-1 md:grid-cols-3">
          <div className="relative h-56 md:h-auto md:min-h-72 bg-stone-300">
            <Image
              src="/images/payments-payouts/team-celebrating.webp"
              alt="A team celebrating agreement around a table"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 33vw"
            />
          </div>
          <div className="md:col-span-2 p-6 sm:p-8 flex flex-col justify-center">
            <h3 className="text-[#0F151B] text-2xl sm:text-3xl font-medium">
              {active + 1}. {stage.label}
            </h3>
            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                ['Buyer', stage.buyer],
                ['Professional', stage.professional],
              ].map(([who, text]) => (
                <div key={who} className="pt-2.5 border-t border-[#D9D2C5]">
                  <div className="text-[#6B7280] text-xs font-mono uppercase tracking-wide mb-1">{who}</div>
                  <p className="text-[#2B333B] text-sm leading-6">{text}</p>
                </div>
              ))}
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              <span className="text-[#2B333B] text-sm">Product object</span>
              <span className="px-2.5 py-1 bg-[#E2EFEC] rounded-lg outline outline-1 outline-offset-[-1px] outline-[#A8D5CC] text-[#0B6E69] text-xs font-mono font-medium">
                {stage.object}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PaymentsHowItWorks;
