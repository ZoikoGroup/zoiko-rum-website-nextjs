'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { SectionHeader } from '@/components/shared/SectionHeader';

const moments = [
  {
    label: 'Request submitted',
    buyer: 'Scope requested, reason category, current status and next step.',
    professional: 'Notification, affected scope, current status and permitted response or acknowledgement.',
  },
  {
    label: 'Impact preview',
    buyer: 'Projected effect on milestones, money and approvals before committing.',
    professional: 'Which of their milestones would end, and that accepted work stays unchanged.',
  },
  {
    label: 'Approval pending',
    buyer: 'Who must approve, and that nothing has been executed yet.',
    professional: 'That a decision is pending and no change is in effect yet.',
  },
  {
    label: 'Refund approved',
    buyer: 'The authoritative approved amount — and that approved is not yet completed.',
    professional: 'The effect on remaining scope, and that payouts for accepted work are unchanged.',
  },
  {
    label: 'Disputed',
    buyer: 'That the request is routed to Dispute Resolution, and what is on hold.',
    professional: 'The dispute route, what is held and how to respond.',
  },
  {
    label: 'Completed',
    buyer: 'Final engagement and refund state, with a provider reference where permitted.',
    professional: 'Final engagement state and the payout outcome for accepted work.',
  },
];

const PersonCard: React.FC<{ tag: string; text: string; src: string; alt: string }> = ({ tag, text, src, alt }) => (
  <div className="relative min-h-[320px] sm:min-h-[440px] rounded-3xl sm:rounded-[28px] overflow-hidden bg-stone-300 flex items-end p-3 sm:p-4">
    <Image src={src} alt={alt} fill className="object-cover" sizes="(max-width: 768px) 100vw, 35vw" />
    <div className="relative w-full p-4 sm:p-5 bg-white/90 backdrop-blur-md rounded-2xl">
      <div className="text-[#0B6E69] text-[11px] font-mono uppercase tracking-wider mb-2">{tag}</div>
      <p className="text-[#0F151B] text-sm sm:text-base leading-6">{text}</p>
    </div>
  </div>
);

export const RefundBothSides: React.FC = () => {
  const [active, setActive] = useState(0);
  const m = moments[active];

  return (
    <section id="both-sides" className="bg-white border-y border-[#E6E1D8] py-16 sm:py-24 lg:py-28">
      <div className="max-w-[1344px] mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader eyebrow="Buyer & professional experience" title="Symmetric state." accent="Appropriate privacy." />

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
                  className={`min-h-12 px-4 rounded-xl flex items-center justify-between gap-4 text-sm text-left shrink-0 transition-colors ${
                    isActive ? 'bg-[#0F151B] text-white' : 'text-[#0F151B] hover:bg-[#F6F5F2]'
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

          <div className="lg:col-span-9 grid grid-cols-1 md:grid-cols-2 gap-5">
            <PersonCard
              tag="Buyer sees"
              text={m.buyer}
              src="/images/refund-cancellation/buyer-reviewing-request.webp"
              alt="A buyer reviewing a cancellation request"
            />
            <PersonCard
              tag="Professional sees"
              text={m.professional}
              src="/images/refund-cancellation/professional-cancellation-notice.webp"
              alt="A professional reviewing a cancellation notice"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default RefundBothSides;
