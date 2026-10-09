'use client';

import React, { useState } from 'react';
import { TriangleAlert } from 'lucide-react';
import { SectionHeader } from '@/components/shared/SectionHeader';

type Tone = 'teal' | 'amber' | 'red';

interface Scenario {
  id: string;
  label: string;
  badge: { text: string; tone: Tone };
  dataAsOf: string;
  current: [string, string][];
  proposed: [string, string][];
  projected: [string, string][];
  warning?: { tone: Tone; text: string };
  primaryLabel: string;
}

const baseCurrent: [string, string][] = [
  ['Obligations', 'M3, M4 remaining'],
  ['M1 · M2', 'Accepted'],
  ['M3', 'Not started'],
  ['Funding', 'Confirmed'],
  ['Release', 'M1, M2 released'],
  ['Payout', 'M2 completed'],
  ['Hold / dispute', 'None'],
];

const baseProposed: [string, string][] = [
  ['Request type', 'Cancel + refund review'],
  ['Scope', 'Remaining: M3, M4'],
  ['Effective point', 'After M2 acceptance'],
];

const baseProjected: [string, string][] = [
  ['Engagement', 'Ends after M2'],
  ['Milestones affected', 'M3, M4'],
  ['Refund relevance', 'Review required'],
  ['Professional impact', 'Remaining scope ends'],
  ['Approvals', 'Budget owner'],
];

const withRow = (rows: [string, string][], key: string, value: string): [string, string][] =>
  rows.map(([k, v]) => [k, k === key ? value : v]);

const scenarios: Scenario[] = [
  {
    id: 'clean',
    label: 'Clean',
    badge: { text: 'Current', tone: 'teal' },
    dataAsOf: '[timestamp]',
    current: baseCurrent,
    proposed: baseProposed,
    projected: baseProjected,
    primaryLabel: 'Continue to request',
  },
  {
    id: 'payout-processing',
    label: 'Payout processing',
    badge: { text: 'Current', tone: 'teal' },
    dataAsOf: '[timestamp]',
    current: withRow(baseCurrent, 'Payout', 'M2 processing'),
    proposed: baseProposed,
    projected: withRow(baseProjected, 'Refund relevance', 'Review after payout settles'),
    warning: {
      tone: 'amber',
      text: 'A payout for M2 is processing. This request can cover M3 and M4; it does not reverse the M2 payout.',
    },
    primaryLabel: 'Continue to request',
  },
  {
    id: 'active-dispute',
    label: 'Active dispute',
    badge: { text: 'Current', tone: 'teal' },
    dataAsOf: '[timestamp]',
    current: withRow(baseCurrent, 'Hold / dispute', 'Dispute open · M2'),
    proposed: baseProposed,
    projected: withRow(baseProjected, 'Engagement', 'Pending dispute outcome'),
    warning: {
      tone: 'red',
      text: 'An open dispute affects this engagement. The request is routed to Dispute Resolution and has no effect until the dispute owner responds.',
    },
    primaryLabel: 'Open dispute route',
  },
  {
    id: 'stale-version',
    label: 'Stale version',
    badge: { text: 'Stale', tone: 'amber' },
    dataAsOf: '[earlier timestamp]',
    current: baseCurrent,
    proposed: baseProposed,
    projected: baseProjected,
    warning: {
      tone: 'amber',
      text: 'Contract v5 was published after this preview was read. Refresh before continuing — a stale preview can never authorize execution.',
    },
    primaryLabel: 'Refresh preview',
  },
];

const toneClass: Record<Tone, string> = {
  teal: 'bg-[#E2EFEC] outline-[#A8D5CC] text-[#0B6E69]',
  amber: 'bg-[#FBEFDC] outline-[#F0D2A6] text-[#7A4A12]',
  red: 'bg-[#FBEDEC] outline-[#F1C2BE] text-[#A3302A]',
};

const Column: React.FC<{ num: number; title: string; rows: [string, string][]; note?: string; tinted?: boolean }> = ({
  num,
  title,
  rows,
  note,
  tinted,
}) => (
  <div className={`p-5 sm:p-6 ${tinted ? 'bg-[#F6F5F2]' : 'bg-white'}`}>
    <div className="flex items-center gap-2.5 mb-3">
      <span className="size-5 rounded-full bg-[#0F151B] text-white text-[10px] flex items-center justify-center">{num}</span>
      <span className="text-[#5A6169] text-[11px] font-mono uppercase tracking-wider">{title}</span>
    </div>
    <dl className="divide-y divide-dashed divide-[#E6E1D8]">
      {rows.map(([k, v]) => (
        <div key={k} className="py-3 flex items-center justify-between gap-3 text-sm">
          <dt className="text-[#5A6169]">{k}</dt>
          <dd className="text-[#0F151B] font-medium text-right">{v}</dd>
        </div>
      ))}
    </dl>
    {note && <p className="mt-3 text-[#5A6169] text-xs">{note}</p>}
  </div>
);

export const RefundImpactPreview: React.FC = () => {
  const [activeId, setActiveId] = useState(scenarios[0].id);
  const s = scenarios.find((x) => x.id === activeId) ?? scenarios[0];

  return (
    <section id="impact-preview" className="bg-[#F6F5F2] py-16 sm:py-24 lg:py-28">
      <div className="max-w-[1344px] mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Cancellation impact preview"
          title="Current state → proposed change →"
          accent="projected impact."
          aside="Switch scenarios to see warnings. A stale preview can never authorize execution."
        />

        <div className="mt-10 flex flex-wrap items-center gap-2">
          <span className="pr-1 text-[#6B7280] text-xs font-mono uppercase tracking-wide">Scenario</span>
          {scenarios.map((sc) => {
            const active = sc.id === activeId;
            return (
              <button
                key={sc.id}
                type="button"
                aria-pressed={active}
                onClick={() => setActiveId(sc.id)}
                className={`min-h-10 px-3.5 rounded-full outline outline-1 outline-offset-[-1px] text-sm transition-colors ${
                  active ? 'bg-[#0F151B] outline-[#0F151B] text-white' : 'bg-white outline-[#D9D2C5] text-[#2B333B] hover:bg-stone-50'
                }`}
              >
                {sc.label}
              </button>
            );
          })}
        </div>

        <div className="mt-4 bg-white rounded-3xl outline outline-1 outline-offset-[-1px] outline-[#E6E1D8] shadow-[0px_60px_90px_-60px_rgba(15,21,27,0.40)] overflow-hidden">
          {/* Header */}
          <div className="px-5 sm:px-6 py-5 bg-[#F3F1EC] border-b border-[#E6E1D8] flex flex-wrap items-start justify-between gap-3">
            <div>
              <div className="text-[#0F151B] text-lg font-semibold">Finance Transformation · ENG-••••</div>
              <dl className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-sm">
                {[
                  ['Parties', 'Buyer · Example Advisory LLC'],
                  ['Contract', 'v4'],
                  ['Lifecycle', 'In delivery'],
                  ['Data as of', s.dataAsOf],
                ].map(([k, v]) => (
                  <div key={k} className="flex gap-1.5">
                    <dt className="text-[#5A6169]">{k}</dt>
                    <dd className="text-[#0F151B] font-medium">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <span className={`px-3 py-1 rounded-full outline outline-1 outline-offset-[-1px] text-xs ${toneClass[s.badge.tone]}`}>
              {s.badge.text}
            </span>
          </div>

          {s.warning && (
            <div className={`mx-5 sm:mx-6 mt-5 px-4 py-3 rounded-xl outline outline-1 outline-offset-[-1px] flex items-start gap-2.5 text-sm ${toneClass[s.warning.tone]}`}>
              <TriangleAlert className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{s.warning.text}</span>
            </div>
          )}

          {/* Three columns */}
          <div className="grid grid-cols-1 lg:grid-cols-3 lg:divide-x divide-y lg:divide-y-0 divide-[#E6E1D8]">
            <Column num={1} title="Current state" rows={s.current} />
            <Column num={2} title="Proposed change" rows={s.proposed} note="No effect is implied until evaluation succeeds." />
            <Column num={3} title="Projected impact" rows={s.projected} tinted />
          </div>

          <div className="px-5 sm:px-6 py-3.5 border-t border-[#E6E1D8] flex flex-wrap gap-x-5 gap-y-1 text-sm">
            {[
              ['Policy basis', '[Policy profile] v[n]'],
              ['Terms', '[Governing term reference]'],
              ['Market / program', '[Qualifier]'],
            ].map(([k, v]) => (
              <span key={k}>
                <span className="text-[#5A6169]">{k}</span> <span className="text-[#0F151B] font-medium">{v}</span>
              </span>
            ))}
          </div>

          <div className="px-5 sm:px-6 py-4 border-t border-[#E6E1D8] flex flex-wrap items-center gap-2">
            <a
              href={s.id === 'active-dispute' ? '/dispute-resolution' : '#request'}
              className="min-h-10 px-4 bg-[#0F151B] hover:bg-[#1E2730] rounded-lg text-white text-sm inline-flex items-center transition-colors"
            >
              {s.primaryLabel}
            </a>
            <button type="button" className="min-h-10 px-4 bg-white rounded-lg outline outline-1 outline-offset-[-1px] outline-[#D9D2C5] text-[#0F151B] text-sm hover:bg-stone-50">
              Review terms
            </button>
            <button type="button" className="min-h-10 px-4 bg-white rounded-lg outline outline-1 outline-offset-[-1px] outline-[#D9D2C5] text-[#0F151B] text-sm hover:bg-stone-50">
              Contact support
            </button>
            <button
              type="button"
              className="sm:ml-auto min-h-10 px-4 bg-white rounded-lg outline outline-1 outline-offset-[-1px] outline-[#E3A9A4] text-[#A3302A] text-sm hover:bg-[#FBEDEC]"
            >
              Cancel preview
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RefundImpactPreview;
