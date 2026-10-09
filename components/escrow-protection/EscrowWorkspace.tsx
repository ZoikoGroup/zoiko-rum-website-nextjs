'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { SectionHeader } from '@/components/shared/SectionHeader';

type Tone = 'teal' | 'amber' | 'red';

const toneClass: Record<Tone, string> = {
  teal: 'bg-[#E2EFEC] outline-[#A8D5CC] text-[#0B6E69]',
  amber: 'bg-[#FBEFDC] outline-[#F0D2A6] text-[#7A4A12]',
  red: 'bg-[#FBEDEC] outline-[#F1C2BE] text-[#A3302A]',
};

interface Scenario {
  id: string;
  label: string;
  acceptance: { text: string; tone: Tone };
  payment: { text: string; tone: Tone };
  milestoneVersion: string;
  funding: string;
  releaseCondition: string;
  hold: string;
  primaryAction: string;
  activity: string[];
}

const scenarios: Scenario[] = [
  {
    id: 'awaiting-review',
    label: 'Awaiting review',
    acceptance: { text: 'Under review', tone: 'amber' },
    payment: { text: 'Protected · mechanism-specific', tone: 'teal' },
    milestoneVersion: 'v2',
    funding: 'Funded · confirmed',
    releaseCondition: 'Accepted + approval complete + no active hold',
    hold: 'None',
    primaryAction: 'Why can’t this release?',
    activity: ['Funding confirmed', 'Deliverable submitted', 'Review started'],
  },
  {
    id: 'release-eligible',
    label: 'Release eligible',
    acceptance: { text: 'Accepted', tone: 'teal' },
    payment: { text: 'Release eligible', tone: 'teal' },
    milestoneVersion: 'v2',
    funding: 'Funded · confirmed',
    releaseCondition: 'All conditions satisfied at evaluation time',
    hold: 'None',
    primaryAction: 'View release route',
    activity: ['Funding confirmed', 'Deliverable submitted', 'Accepted', 'Approval complete'],
  },
  {
    id: 'hold-active',
    label: 'Hold active',
    acceptance: { text: 'Accepted', tone: 'teal' },
    payment: { text: 'Held · dispute linked', tone: 'red' },
    milestoneVersion: 'v2',
    funding: 'Funded · confirmed',
    releaseCondition: 'Blocked until the owning process resolves the hold',
    hold: 'Active · DISPUTE_HOLD',
    primaryAction: 'Why is this held?',
    activity: ['Funding confirmed', 'Deliverable submitted', 'Dispute opened', 'Hold applied'],
  },
  {
    id: 'milestone-changed',
    label: 'Milestone changed',
    acceptance: { text: 'Revalidation required', tone: 'amber' },
    payment: { text: 'Funded against v2 · stale', tone: 'amber' },
    milestoneVersion: 'v3',
    funding: 'Funded against v2',
    releaseCondition: 'Release conditions must be revalidated for v3',
    hold: 'VERSION_CHANGED',
    primaryAction: 'What changed?',
    activity: ['Funding confirmed', 'Milestone v3 published', 'Conditions marked stale'],
  },
];

const Pill: React.FC<{ tone: Tone; children: React.ReactNode }> = ({ tone, children }) => (
  <span
    className={`px-2.5 py-0.5 rounded-full outline outline-1 outline-offset-[-1px] text-xs leading-5 ${toneClass[tone]}`}
  >
    {children}
  </span>
);

const Row: React.FC<{ label: string; children: React.ReactNode }> = ({ label, children }) => (
  <div className="py-3 grid grid-cols-[130px_1fr] sm:grid-cols-[150px_1fr] gap-3 items-center border-b border-dashed border-[#E6E1D8] last:border-0 text-sm">
    <span className="text-[#5A6169]">{label}</span>
    <span className="text-[#0F151B] font-medium">{children}</span>
  </div>
);

export const EscrowWorkspace: React.FC = () => {
  const [activeId, setActiveId] = useState(scenarios[0].id);
  const s = scenarios.find((x) => x.id === activeId) ?? scenarios[0];

  return (
    <section id="workspace" className="bg-white border-y border-[#E6E1D8] py-16 sm:py-24 lg:py-28">
      <div className="max-w-[1344px] mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Milestone funding workspace"
          title="A funded milestone,"
          accent="exactly as it is."
          aside="Pick a scenario. The workspace, release conditions and diagnostic drawer all read the same state."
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
                  active
                    ? 'bg-[#0F151B] outline-[#0F151B] text-white'
                    : 'bg-white outline-[#D9D2C5] text-[#2B333B] hover:bg-stone-50'
                }`}
              >
                {sc.label}
              </button>
            );
          })}
        </div>

        <div className="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Workspace card */}
          <div className="lg:col-span-8 bg-white rounded-3xl outline outline-1 outline-offset-[-1px] outline-[#E6E1D8] shadow-[0px_60px_90px_-60px_rgba(15,21,27,0.40)] overflow-hidden">
            <div className="px-5 py-3.5 bg-[#F6F5F2] border-b border-[#E6E1D8] flex flex-col gap-2.5">
              <div className="flex items-start justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#5A6169]">
                  <span>Engagements</span>
                  <span>/</span>
                  <span>Finance Transformation</span>
                  <span>/</span>
                  <span className="text-[#0F151B] font-medium">Milestone 2</span>
                </div>
                <span className="px-1.5 py-0.5 bg-[#FBEFDC] rounded-[5px] outline outline-1 outline-offset-[-1px] outline-[#F0D2A6] text-[#7A4A12] text-[10px] font-mono uppercase tracking-wide shrink-0">
                  Sanitized demo
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#5A6169]">
                <span>Status</span>
                <Pill tone="teal">{s.funding}</Pill>
                <span>Acceptance</span>
                <Pill tone={s.acceptance.tone}>{s.acceptance.text}</Pill>
                <span>Payment</span>
                <Pill tone={s.payment.tone}>{s.payment.text}</Pill>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 md:divide-x divide-[#E6E1D8]">
              <div className="p-5">
                <div className="mb-2 text-[#6B7280] text-[11px] font-mono uppercase tracking-wide">
                  Milestone summary
                </div>
                <Row label="Name">Board reporting pack</Row>
                <Row label="Contract version">v4</Row>
                <Row label="Milestone version">{s.milestoneVersion}</Row>
                <Row label="Due date">[source value]</Row>
                <Row label="Acceptance authority">Finance Lead</Row>
              </div>
              <div className="p-5 border-t md:border-t-0 border-[#E6E1D8]">
                <div className="mb-2 text-[#6B7280] text-[11px] font-mono uppercase tracking-wide">
                  Payment protection
                </div>
                <Row label="Funding">{s.funding}</Row>
                <Row label="Mechanism">[Market-specific approved label]</Row>
                <Row label="Provider / ref">
                  <span className="px-2 py-0.5 bg-[#EFEDE7] rounded-md font-mono text-xs tracking-widest">
                    •••• ••• 4F2
                  </span>
                </Row>
                <Row label="Release condition">{s.releaseCondition}</Row>
                <Row label="Hold status">{s.hold}</Row>
              </div>
            </div>

            <div className="px-5 py-4 bg-[#FBFAF8] border-t border-[#E6E1D8] flex flex-wrap gap-2">
              <button
                type="button"
                className="min-h-9 px-3 bg-white rounded-lg outline outline-1 outline-offset-[-1px] outline-[#D9D2C5] text-[#0F151B] text-sm hover:bg-stone-50"
              >
                Review deliverable
              </button>
              <button
                type="button"
                className="min-h-9 px-3 bg-white rounded-lg outline outline-1 outline-offset-[-1px] outline-[#D9D2C5] text-[#0F151B] text-sm hover:bg-stone-50"
              >
                View funding details
              </button>
              <a
                href="#release-conditions"
                className="min-h-9 px-3 bg-[#0F151B] rounded-lg text-white text-sm inline-flex items-center hover:bg-[#1E2730]"
              >
                {s.primaryAction}
              </a>
            </div>

            <div className="px-5 py-3 border-t border-[#E6E1D8] flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-[#5A6169]">
              <span>Activity</span>
              {s.activity.map((a) => (
                <span key={a} className="inline-flex items-center gap-1.5">
                  <span className="size-1.5 rounded-full bg-[#0B6E69]" />
                  {a}
                </span>
              ))}
            </div>
          </div>

          {/* Photo + read-only note */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            <div className="relative h-80 lg:h-[380px] rounded-3xl overflow-hidden bg-stone-300">
              <Image
                src="/images/escrow-protection/milestone-review-laptop.webp"
                alt="A milestone review open on a laptop beside a cup of tea"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 33vw"
              />
            </div>
            <div className="p-5 bg-white rounded-2xl outline outline-1 outline-offset-[-1px] outline-[#E6E1D8]">
              <div className="mb-2 text-[#0B6E69] text-[11px] font-mono uppercase tracking-wider">
                Read-only by design
              </div>
              <p className="text-[#0F151B] text-sm sm:text-base leading-6">
                Acceptance, approval and hold states are projections from their owning domains.
                They are never editable from the payment card.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EscrowWorkspace;
