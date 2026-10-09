'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Check } from 'lucide-react';
import { SectionHeader } from '@/components/shared/SectionHeader';

type Tone = 'teal' | 'amber' | 'red' | 'neutral';

const toneClass: Record<Tone, string> = {
  teal: 'bg-[#E2EFEC] outline-[#A8D5CC] text-[#0B6E69]',
  amber: 'bg-[#FBEFDC] outline-[#F0D2A6] text-[#7A4A12]',
  red: 'bg-[#FBEDEC] outline-[#F1C2BE] text-[#A3302A]',
  neutral: 'bg-white outline-[#D9D2C5] text-[#2B333B]',
};

interface FundingState {
  id: string;
  label: string;
  badge: [string, Tone];
  methodStatus: string;
  acceptance: [string, Tone];
  /** Number of timeline steps completed */
  done: number;
  /** Index of the current timeline step, or -1 when nothing is in progress */
  current: number;
  primary: string;
  primaryDisabled?: boolean;
  note: string;
}

const states: FundingState[] = [
  {
    id: 'not-ready',
    label: 'Not ready to fund',
    badge: ['Not ready · why?', 'amber'],
    methodStatus: 'Not configured',
    acceptance: ['Not started', 'neutral'],
    done: 0,
    current: -1,
    primary: 'Complete funding setup',
    note: 'Funding is not yet possible — a supported payment method is required.',
  },
  {
    id: 'ready',
    label: 'Ready to fund',
    badge: ['Ready to fund', 'teal'],
    methodStatus: 'Confirmed',
    acceptance: ['Not started', 'neutral'],
    done: 0,
    current: 0,
    primary: 'Fund milestone',
    note: 'Amount, known fees and terms are shown before you commit.',
  },
  {
    id: 'processing',
    label: 'Funding processing',
    badge: ['Processing', 'amber'],
    methodStatus: 'Confirmed',
    acceptance: ['Not started', 'neutral'],
    done: 1,
    current: 1,
    primary: 'Funding in progress…',
    primaryDisabled: true,
    note: 'While funding is processing there is no second submit.',
  },
  {
    id: 'exception',
    label: 'Funding exception',
    badge: ['Exception · why?', 'red'],
    methodStatus: 'Action required',
    acceptance: ['Not started', 'neutral'],
    done: 1,
    current: 1,
    primary: 'Resolve funding exception',
    note: 'Funding was not confirmed, so funds are never shown as available.',
  },
  {
    id: 'funded',
    label: 'Funded / waiting',
    badge: ['Funded · why?', 'teal'],
    methodStatus: 'Confirmed',
    acceptance: ['Pending', 'amber'],
    done: 2,
    current: 2,
    primary: 'View release dependencies',
    note: 'Release depends on the engagement dependencies.',
  },
  {
    id: 'release-ready',
    label: 'Release ready',
    badge: ['Release ready', 'teal'],
    methodStatus: 'Confirmed',
    acceptance: ['Accepted', 'teal'],
    done: 2,
    current: 2,
    primary: 'Authorize release',
    note: 'All governing dependencies are satisfied at evaluation time.',
  },
  {
    id: 'released',
    label: 'Released',
    badge: ['Released', 'teal'],
    methodStatus: 'Confirmed',
    acceptance: ['Accepted', 'teal'],
    done: 3,
    current: 3,
    primary: 'View payment record',
    note: 'Released is not the same as the professional having been paid.',
  },
];

const timelineSteps = ['Funding initiated', 'Funding confirmed', 'Release authorized', 'Settlement', 'Downstream payout'];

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
    <span className="text-[#0F151B] font-medium text-right">{children}</span>
  </div>
);

export const PaymentsBuyerFunding: React.FC = () => {
  const [activeId, setActiveId] = useState('funded');
  const s = states.find((x) => x.id === activeId) ?? states[0];

  const readiness: { title: string; owner: string; status: [string, Tone] }[] = [
    { title: 'Contract version', owner: 'v4 current', status: ['Valid', 'teal'] },
    { title: 'Milestone acceptance', owner: 'Finance Lead', status: s.acceptance },
    { title: 'Approval', owner: 'Approval Workflows', status: ['Complete', 'teal'] },
    { title: 'Hold', owner: 'Payment Protection', status: ['None', 'teal'] },
    { title: 'Dispute', owner: 'Dispute Resolution', status: ['None', 'teal'] },
  ];

  return (
    <section id="buyer-funding" className="bg-[#F6F5F2] py-16 sm:py-24 lg:py-28">
      <div className="max-w-[1344px] mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Buyer funding workspace"
          title="Amount, state, dependencies —"
          accent="and one clear next action."
          aside="Pick a state. The primary action changes, and duplicate submits are never possible."
        />

        <div className="mt-10 sm:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Workspace card */}
          <div className="lg:col-span-8 bg-white rounded-3xl outline outline-1 outline-offset-[-1px] outline-[#E6E1D8] shadow-[0px_60px_90px_-60px_rgba(15,21,27,0.40)] overflow-hidden">
            <div className="px-5 sm:px-6 py-4 bg-[#F6F5F2] border-b border-[#E6E1D8] flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="text-[#0F151B] text-base font-semibold">Finance Transformation · Example Advisory LLC</div>
                <div className="text-[#5A6169] text-xs leading-5">Engagement ENG-•••• · last updated [timestamp]</div>
              </div>
              <Pill tone={s.badge[1]}>{s.badge[0]}</Pill>
            </div>

            {/* State picker */}
            <div className="px-5 sm:px-6 py-3.5 border-b border-[#E6E1D8] flex gap-2 overflow-x-auto no-scrollbar sm:flex-wrap items-center">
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
                <Label>Amount summary</Label>
                <Row k="Engagement amount">[Authoritative value]</Row>
                <Row k="Funded / released / remaining">Shown when authoritative</Row>
                <Row k="Currency">[Currency]</Row>
                <Row k="Fees / tax">If configured</Row>
              </div>
              <div className="p-5 sm:p-6 border-b border-[#E6E1D8]">
                <Label>Funding card</Label>
                <Row k="Method">[From configuration]</Row>
                <Row k="Method status">{s.methodStatus}</Row>
                <Row k="Applicable terms">
                  <a href="#fees" className="text-[#0B6E69] hover:underline">View terms</a>
                </Row>
              </div>

              <div className="p-5 sm:p-6 border-b border-[#E6E1D8]">
                <Label>Release readiness</Label>
                <ul className="divide-y divide-dashed divide-[#E6E1D8]">
                  {readiness.map((r) => {
                    const ok = r.status[1] === 'teal';
                    return (
                      <li key={r.title} className="py-2.5 flex items-center gap-3">
                        <span
                          className={`size-6 rounded-full flex items-center justify-center shrink-0 text-[10px] ${
                            ok ? 'bg-[#E2EFEC] text-[#0B6E69]' : 'bg-[#FBEFDC] text-[#7A4A12]'
                          }`}
                        >
                          {ok ? <Check className="w-3 h-3" /> : '!'}
                        </span>
                        <div className="flex-1 min-w-0">
                          <div className="text-[#0F151B] text-sm">{r.title}</div>
                          <div className="text-[#5A6169] text-xs">{r.owner}</div>
                        </div>
                        <Pill tone={r.status[1]}>{r.status[0]}</Pill>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div className="p-5 sm:p-6 border-b border-[#E6E1D8]">
                <Label>Timeline</Label>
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
            </div>

            <div className="p-5 sm:p-6">
              <Label>Reference bundle</Label>
              <Row k="Payment record">
                <span className="px-2 py-0.5 bg-[#EFEDE7] rounded-md font-mono text-xs">PAY-••••-•••</span>
              </Row>
              <Row k="Provider reference">
                <span className="px-2 py-0.5 bg-[#EFEDE7] rounded-md font-mono text-xs">Where applicable · masked</span>
              </Row>
              <Row k="Contract / milestone">Contract v4 · Milestone 2 v2</Row>
            </div>

            <div className="px-5 sm:px-6 py-4 bg-[#FBFAF8] border-t border-[#E6E1D8] flex flex-wrap items-center gap-2">
              <button
                type="button"
                disabled={s.primaryDisabled}
                className="min-h-10 px-4 bg-[#0F151B] hover:bg-[#1E2730] rounded-lg text-white text-sm transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {s.primary}
              </button>
              <button type="button" className="min-h-10 px-4 bg-white rounded-lg outline outline-1 outline-offset-[-1px] outline-[#D9D2C5] text-[#0F151B] text-sm hover:bg-stone-50">
                Open milestone / approval
              </button>
              <span className="w-full sm:w-auto sm:ml-auto text-[#5A6169] text-xs sm:text-sm">{s.note}</span>
            </div>
          </div>

          {/* Photo + note */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            <div className="relative h-80 lg:h-[640px] rounded-3xl overflow-hidden bg-stone-300">
              <Image
                src="/images/payments-payouts/buyer-checking-funding.webp"
                alt="A buyer checking funding status on her laptop"
                fill
                className="object-cover object-top"
                sizes="(max-width: 1024px) 100vw, 33vw"
              />
            </div>
            <div className="p-5 bg-white rounded-2xl outline outline-1 outline-offset-[-1px] outline-[#E6E1D8]">
              <div className="text-[#0B6E69] text-[11px] font-mono uppercase tracking-wider mb-2">Idempotent by design</div>
              <p className="text-[#0F151B] text-sm leading-6">
                Repeated clicks or retries cannot duplicate money movement. While funding is processing,
                there is no second submit.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PaymentsBuyerFunding;
