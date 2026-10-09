'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { SectionHeader } from '@/components/shared/SectionHeader';

const layers = [
  {
    label: 'Agreement',
    mayChange: 'Future obligations / effective engagement state.',
    pageShows: 'The authoritative contract/change reference and effective state — no legal interpretation beyond approved terms.',
  },
  {
    label: 'Work',
    mayChange: 'Which milestones stop, continue or stay accepted.',
    pageShows: 'Delivery and acceptance state per milestone — accepted work is not automatically reversed.',
  },
  {
    label: 'Funding',
    mayChange: 'Whether unreleased funds stay held, are released or enter refund review.',
    pageShows: 'The current funding state from Payment Protection, read-only.',
  },
  {
    label: 'Release / settlement',
    mayChange: 'Pending or eligible releases for affected milestones.',
    pageShows: 'Release state and any settlement reference — approved is not executed.',
  },
  {
    label: 'Professional payout',
    mayChange: 'Payouts for work already accepted or released.',
    pageShows: 'Payout status from Payments & Payouts — never hidden from the professional.',
  },
  {
    label: 'Refund',
    mayChange: 'Whether a refund review is relevant, and its basis and amount.',
    pageShows: 'Refund case state, authorization and execution status — no invented amounts.',
  },
  {
    label: 'Evidence',
    mayChange: 'What is recorded about the request, decision and outcome.',
    pageShows: 'The durable record and audit link, subject to access rules.',
  },
];

export const RefundLayers: React.FC = () => {
  const [active, setActive] = useState(0);
  const layer = layers[active];

  return (
    <section id="what-changes" className="bg-[#F6F5F2] pb-16 sm:pb-24">
      <div className="max-w-[1344px] mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="What changes when an engagement stops"
          title="Seven layers,"
          accent="kept separate."
          aside="Cancellation, release, payout and refund are different things. Select a layer."
        />

        <div className="mt-10 sm:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
          {/* Layer selector */}
          <div className="lg:col-span-5 flex lg:flex-col gap-1.5 overflow-x-auto no-scrollbar">
            {layers.map((l, idx) => {
              const isActive = idx === active;
              return (
                <button
                  key={l.label}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActive(idx)}
                  className={`min-h-14 px-4 py-3 rounded-2xl flex items-center gap-3.5 text-left shrink-0 transition-all ${
                    isActive
                      ? 'bg-white outline outline-1 outline-offset-[-1px] outline-[#D9C7A6] shadow-[0px_20px_40px_-30px_rgba(15,21,27,0.35)]'
                      : 'hover:bg-white/60'
                  }`}
                >
                  <span
                    className={`size-10 rounded-xl flex items-center justify-center text-xs font-mono shrink-0 ${
                      isActive ? 'bg-[#0B6E69] text-white' : 'bg-[#EFEDE7] text-[#5A6169]'
                    }`}
                  >
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="flex-1 text-[#0F151B] text-base font-medium whitespace-nowrap">{l.label}</span>
                  <ArrowRight className={`hidden lg:block w-4 h-4 text-[#0B6E69] ${isActive ? 'opacity-100' : 'opacity-0'}`} />
                </button>
              );
            })}
          </div>

          {/* Layer panel */}
          <div className="lg:col-span-7 relative min-h-[440px] sm:min-h-[520px] rounded-3xl sm:rounded-[32px] overflow-hidden bg-stone-300 flex items-end p-3 sm:p-5">
            <Image
              src="/images/refund-cancellation/contract-agreement-hands.webp"
              alt="Hands joined over a signed contract agreement"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 58vw"
            />
            <div className="relative w-full p-5 sm:p-6 bg-white/[0.93] backdrop-blur-sm rounded-3xl outline outline-1 outline-offset-[-1px] outline-white/70 shadow-[0px_30px_60px_-30px_rgba(0,0,0,0.40)]">
              <div className="text-[#6B7280] text-xs font-mono uppercase tracking-wide">
                Layer {String(active + 1).padStart(2, '0')}
              </div>
              <h3 className="mt-2 text-[#0F151B] text-2xl sm:text-3xl font-medium">{layer.label}</h3>
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="pt-2 border-t border-[#D9D2C5]">
                  <div className="text-[#6B7280] text-xs font-mono uppercase tracking-wide mb-1">What may change</div>
                  <p className="text-[#2B333B] text-sm leading-6">{layer.mayChange}</p>
                </div>
                <div className="pt-2 border-t border-[#D9D2C5]">
                  <div className="text-[#6B7280] text-xs font-mono uppercase tracking-wide mb-1">What the page shows</div>
                  <p className="text-[#2B333B] text-sm leading-6">{layer.pageShows}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RefundLayers;
