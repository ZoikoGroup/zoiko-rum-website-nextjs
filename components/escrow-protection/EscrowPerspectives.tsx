'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { SectionHeader } from '@/components/shared/SectionHeader';

const moments = [
  {
    label: 'Before funding',
    buyer: 'Required amount and terms only when approved for display, plus applicable mechanism and fees disclosure.',
    professional: 'Whether funding is required before work, and what status will confirm it.',
    shared: 'Current milestone/version and market availability.',
  },
  {
    label: 'Funding confirmed',
    buyer: 'Confirmation that funding for this milestone is recorded, with a provider reference where permitted.',
    professional: 'That funding is confirmed and work can start under the agreed milestone.',
    shared: 'Funded milestone and governing version.',
  },
  {
    label: 'Delivery submitted',
    buyer: 'The submitted deliverable, its evidence and the acceptance decision you own.',
    professional: 'That the deliverable is with the acceptance authority and review is open.',
    shared: 'Submission timestamp and milestone version.',
  },
  {
    label: 'Changes requested',
    buyer: 'Your change request against the acceptance criteria and what happens next.',
    professional: 'The requested changes, the criteria they reference and the resubmission route.',
    shared: 'Change request linked to the milestone; funding state unchanged.',
  },
  {
    label: 'Release eligible',
    buyer: 'Which conditions are satisfied and who can initiate release.',
    professional: 'That release conditions are met and release is the next step.',
    shared: 'Evaluated release conditions.',
  },
  {
    label: 'Release pending',
    buyer: 'That release was initiated and is awaiting provider confirmation.',
    professional: 'Release initiated — not shown as “released” until the provider confirms.',
    shared: 'Release command and provider status.',
  },
  {
    label: 'Hold / dispute',
    buyer: 'The hold reason category, its owning process and the next route.',
    professional: 'That release is held, why at an audience-safe level, and where to respond.',
    shared: 'Hold reason and owning workflow.',
  },
  {
    label: 'Released',
    buyer: 'The provider-confirmed release outcome in the engagement record.',
    professional: 'Confirmed release and the payout route.',
    shared: 'Release event in the payment record.',
  },
];

export const EscrowPerspectives: React.FC = () => {
  const [active, setActive] = useState(0);
  const m = moments[active];

  return (
    <section id="perspectives" className="bg-[#F6F5F2] py-16 sm:py-24 lg:py-28">
      <div className="max-w-[1344px] mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Buyer & professional perspectives"
          title="Different words."
          accent="The same truth."
          aside="Choose a moment to compare what each side sees."
        />

        <div className="mt-10 sm:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Moment selector */}
          <div className="lg:col-span-3 flex lg:flex-col gap-1.5 overflow-x-auto no-scrollbar">
            {moments.map((moment, idx) => {
              const isActive = idx === active;
              return (
                <button
                  key={moment.label}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActive(idx)}
                  className={`min-h-12 px-4 rounded-xl outline outline-1 outline-offset-[-1px] flex items-center justify-between gap-4 text-sm text-left shrink-0 transition-colors ${
                    isActive
                      ? 'bg-[#0F151B] outline-[#0F151B] text-white'
                      : 'bg-white outline-[#E6E1D8] text-[#0F151B] hover:bg-stone-50'
                  }`}
                >
                  <span className="whitespace-nowrap">{moment.label}</span>
                  <span className={`font-mono text-xs ${isActive ? 'text-[#9ED3C8]' : 'text-[#6B7280]'}`}>
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Side-by-side cards */}
          <div className="lg:col-span-9 flex flex-col gap-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {[
                {
                  tag: 'Buyer sees',
                  text: m.buyer,
                  src: '/images/escrow-protection/buyer-reviewing-engagement.webp',
                  alt: 'A buyer reviewing an engagement on her laptop',
                },
                {
                  tag: 'Professional sees',
                  text: m.professional,
                  src: '/images/escrow-protection/professional-milestone-status.webp',
                  alt: 'A professional checking milestone status',
                },
              ].map((card) => (
                <div
                  key={card.tag}
                  className="bg-white rounded-3xl outline outline-1 outline-offset-[-1px] outline-[#E6E1D8] overflow-hidden flex flex-col"
                >
                  <div className="relative h-56 bg-stone-300">
                    <Image src={card.src} alt={card.alt} fill className="object-cover" sizes="(max-width: 768px) 100vw, 33vw" />
                  </div>
                  <div className="p-5 min-h-[180px]">
                    <div className="text-[#0B6E69] text-[11px] font-mono uppercase tracking-wider mb-3">{card.tag}</div>
                    <p className="text-[#0F151B] text-base leading-6">{card.text}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="px-5 py-4 bg-[#E2EFEC] rounded-2xl outline outline-1 outline-offset-[-1px] outline-[#A8D5CC] flex flex-wrap items-center gap-x-4 gap-y-1">
              <span className="text-[#0B6E69] text-[11px] font-mono uppercase tracking-wider">Shared truth</span>
              <span className="text-[#0F151B] text-sm sm:text-base">{m.shared}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EscrowPerspectives;
