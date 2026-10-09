'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Check } from 'lucide-react';
import { SectionHeader } from '@/components/shared/SectionHeader';

type Tone = 'teal' | 'amber' | 'red';

const toneClass: Record<Tone, string> = {
  teal: 'bg-[#E2EFEC] outline-[#A8D5CC] text-[#0B6E69]',
  amber: 'bg-[#FBEFDC] outline-[#F0D2A6] text-[#7A4A12]',
  red: 'bg-[#FBEDEC] outline-[#F1C2BE] text-[#A3302A]',
};

interface PayoutState {
  id: string;
  label: string;
  badge: [string, Tone];
  profile: [string, Tone];
  provider: [string, Tone];
  done: number;
  current: number;
  blocker: string;
  action: string;
}

const states: PayoutState[] = [
  {
    id: 'not-ready',
    label: 'Not ready',
    badge: ['Not ready · why?', 'amber'],
    profile: ['Action needed', 'amber'],
    provider: ['Met', 'teal'],
    done: 0,
    current: 0,
    blocker: 'Blocker: payout profile incomplete · owner: you · resolvable now.',
    action: 'Complete payout profile',
  },
  {
    id: 'ready',
    label: 'Ready',
    badge: ['Ready', 'teal'],
    profile: ['Complete', 'teal'],
    provider: ['Met', 'teal'],
    done: 1,
    current: 1,
    blocker: 'No blockers. Payout is initiated once release is confirmed.',
    action: 'View payout details',
  },
  {
    id: 'processing',
    label: 'Processing',
    badge: ['Processing', 'amber'],
    profile: ['Complete', 'teal'],
    provider: ['Met', 'teal'],
    done: 2,
    current: 2,
    blocker: 'With the provider · timing shown when available. Not yet received.',
    action: 'View payout record',
  },
  {
    id: 'completed',
    label: 'Completed',
    badge: ['Completed', 'teal'],
    profile: ['Complete', 'teal'],
    provider: ['Met', 'teal'],
    done: 5,
    current: -1,
    blocker: 'Completed with authoritative completion evidence.',
    action: 'View payout record',
  },
  {
    id: 'exception',
    label: 'Exception',
    badge: ['Exception · why?', 'red'],
    profile: ['Complete', 'teal'],
    provider: ['Destination rejected', 'red'],
    done: 2,
    current: 2,
    blocker: 'Blocker: provider rejected the destination · owner: you · resolvable now.',
    action: 'Update destination',
  },
];

const timelineSteps = ['Eligible', 'Initiated', 'Processing', 'Completed', 'Record retained'];

const Pill: React.FC<{ tone: Tone; children: React.ReactNode }> = ({ tone, children }) => (
  <span className={`px-2.5 py-0.5 rounded-full outline outline-1 outline-offset-[-1px] text-xs leading-5 shrink-0 ${toneClass[tone]}`}>
    {children}
  </span>
);

const Label: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="text-[#6B7280] text-[11px] font-mono uppercase tracking-wider mb-3">{children}</div>
);

const Row: React.FC<{ k: string; children: React.ReactNode }> = ({ k, children }) => (
  <div className="py-2.5 flex items-center justify-between gap-3 text-sm border-b border-dashed border-[#E6E1D8] last:border-0">
    <span className="text-[#5A6169]">{k}</span>
    <span className="text-[#0F151B] text-right">{children}</span>
  </div>
);

export const PaymentsPayoutWorkspace: React.FC = () => {
  const [activeId, setActiveId] = useState('not-ready');
  const s = states.find((x) => x.id === activeId) ?? states[0];

  const checklist: { title: string; owner: string; status: [string, Tone] }[] = [
    { title: 'Identity', owner: 'Owner: Trust & Verification', status: ['Complete', 'teal'] },
    { title: 'Payout profile', owner: 'Owner: you · resolvable', status: s.profile },
    { title: 'Market / program', owner: 'Owner: platform', status: ['Supported', 'teal'] },
    { title: 'Provider requirements', owner: 'Owner: provider', status: s.provider },
  ];

  return (
    <section id="professional-payout" className="bg-white border-y border-[#E6E1D8] py-16 sm:py-24 lg:py-28">
      <div className="max-w-[1344px] mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Professional payout workspace"
          title="Payout progress, never"
          accent="inferred from release."
          aside="Every blocker names its category, owner and whether you can resolve it."
        />

        <div className="mt-10 sm:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Photo + rule */}
          <div className="lg:col-span-4 flex flex-col gap-4 order-last lg:order-none">
            <div className="relative h-80 lg:h-[590px] rounded-3xl overflow-hidden bg-stone-300">
              <Image
                src="/images/payments-payouts/professional-checking-payout.webp"
                alt="A professional checking payout progress"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 33vw"
              />
            </div>
            <div className="p-5 bg-[#10161C] rounded-2xl">
              <div className="text-[#E2B26B] text-[11px] font-mono uppercase tracking-wider mb-2">No silent payout blockers</div>
              <p className="text-white text-sm leading-6">
                If you cannot progress to payout, the UI states the blocker category, who owns the next
                action, and whether you can resolve it. An indefinite &ldquo;pending&rdquo; is never a final state.
              </p>
            </div>
          </div>

          {/* Payout card */}
          <div className="lg:col-span-8 bg-white rounded-3xl outline outline-1 outline-offset-[-1px] outline-[#E6E1D8] shadow-[0px_60px_90px_-60px_rgba(15,21,27,0.40)] overflow-hidden">
            <div className="px-5 sm:px-6 py-4 bg-[#F6F5F2] border-b border-[#E6E1D8] flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="text-[#0F151B] text-base font-semibold">Payout · Finance Transformation</div>
                <div className="text-[#5A6169] text-xs leading-5">Currency [Currency] · last updated [timestamp]</div>
              </div>
              <Pill tone={s.badge[1]}>{s.badge[0]}</Pill>
            </div>

            <div className="px-5 sm:px-6 py-3.5 border-b border-[#E6E1D8] flex gap-2 overflow-x-auto no-scrollbar items-center">
              <span className="pr-1 text-[#6B7280] text-xs font-mono uppercase tracking-wide shrink-0">State</span>
              {states.map((st) => {
                const isActive = st.id === activeId;
                return (
                  <button
                    key={st.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveId(st.id)}
                    className={`min-h-9 px-3 rounded-full outline outline-1 outline-offset-[-1px] text-sm whitespace-nowrap shrink-0 transition-colors ${
                      isActive ? 'bg-[#0F151B] outline-[#0F151B] text-white' : 'bg-white outline-[#D9D2C5] text-[#2B333B] hover:bg-stone-50'
                    }`}
                  >
                    {st.label}
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 md:divide-x divide-[#E6E1D8]">
              <div className="p-5 sm:p-6 border-b border-[#E6E1D8]">
                <Label>Readiness checklist</Label>
                <ul className="divide-y divide-dashed divide-[#E6E1D8]">
                  {checklist.map((c) => {
                    const ok = c.status[1] === 'teal';
                    return (
                      <li key={c.title} className="py-2.5 flex items-center gap-3">
                        <span
                          className={`size-6 rounded-full flex items-center justify-center shrink-0 text-[10px] ${
                            ok ? 'bg-[#E2EFEC] text-[#0B6E69]' : c.status[1] === 'red' ? 'bg-[#FBEDEC] text-[#A3302A]' : 'bg-[#FBEFDC] text-[#7A4A12]'
                          }`}
                        >
                          {ok ? <Check className="w-3 h-3" /> : '!'}
                        </span>
                        <div className="flex-1 min-w-0">
                          <div className="text-[#0F151B] text-sm">{c.title}</div>
                          <div className="text-[#5A6169] text-xs">{c.owner}</div>
                        </div>
                        <Pill tone={c.status[1]}>{c.status[0]}</Pill>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div className="p-5 sm:p-6 border-b border-[#E6E1D8]">
                <Label>Payout timeline</Label>
                <ol>
                  {timelineSteps.map((step, idx) => {
                    const done = idx < s.done;
                    const current = idx === s.current && !done;
                    return (
                      <li key={step} className="relative pl-6 pb-3 last:pb-0 flex items-start justify-between gap-3">
                        {idx < timelineSteps.length - 1 && <span className="absolute left-[5px] top-3.5 bottom-0 w-px bg-[#D9D2C5]" />}
                        <span
                          className={`absolute left-0 top-1 size-3 rounded-full border-2 ${
                            done ? 'bg-[#0B6E69] border-[#0B6E69]' : current ? 'bg-white border-[#0B6E69]' : 'bg-white border-[#D9D2C5]'
                          }`}
                        />
                        <span className={`text-sm ${done || current ? 'text-[#0F151B]' : 'text-[#5A6169]'}`}>{step}</span>
                        <span className="text-[#6B7280] text-[10px] font-mono">{done ? '[time]' : current ? 'now' : '—'}</span>
                      </li>
                    );
                  })}
                </ol>
              </div>

              <div className="p-5 sm:p-6 border-b md:border-b-0 border-[#E6E1D8]">
                <Label>Amount breakdown</Label>
                <Row k="Gross"><span className="font-medium">[Source-backed]</span></Row>
                <Row k="Payout fee"><span className="font-medium">[If applicable]</span></Row>
                <Row k="Tax / withholding"><span className="text-[#5A6169] text-xs">Omitted — no source value</span></Row>
                <Row k="Net"><span className="font-medium">From authoritative lines only</span></Row>
              </div>

              <div className="p-5 sm:p-6">
                <Label>Destination &amp; record</Label>
                <Row k="Destination">
                  <span className="px-2 py-0.5 bg-[#EFEDE7] rounded-md font-mono text-xs">Bank account •••• 4021</span>
                </Row>
                <Row k="Configuration"><span className="font-medium">Verified by provider</span></Row>
                <Row k="Payout record">
                  <span className="px-2 py-0.5 bg-[#EFEDE7] rounded-md font-mono text-xs">PO-••••-•••</span>
                </Row>
              </div>
            </div>

            <div className="px-5 sm:px-6 py-4 bg-[#FBFAF8] border-t border-[#E6E1D8] flex flex-wrap items-center gap-3">
              <span className="text-[#0F151B] text-sm">{s.blocker}</span>
              <button type="button" className="min-h-10 px-4 bg-white rounded-lg outline outline-1 outline-offset-[-1px] outline-[#D9D2C5] text-[#0F151B] text-sm font-medium hover:bg-stone-50">
                {s.action}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PaymentsPayoutWorkspace;
