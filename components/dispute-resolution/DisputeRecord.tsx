'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { SectionHeader } from '@/components/shared/SectionHeader';

const recordRows = [
  ['Filing', 'Case reference, disputed object/version, issue category, requested outcome'],
  ['Evidence', 'Source-linked items with provenance and visibility'],
  ['Timeline', 'Material events with actor, source and time'],
  ['Resolution state', 'Outcome, authority, explanation, recorded time'],
  ['Downstream refs', 'Payment, refund and contract action references — never fabricated completion'],
  ['Retention', 'Subject to governing retention and access rules'],
];

const states: Record<string, { meaning: string; next: string[] }> = {
  Draft: { meaning: 'Filing started; not yet submitted.', next: ['Filed'] },
  Filed: { meaning: 'Case submitted and referenced.', next: ['Awaiting Response', 'Paused / External'] },
  'Awaiting Response': { meaning: 'The other party has been notified and may respond.', next: ['Evidence Gathering', 'Review'] },
  'Evidence Gathering': { meaning: 'Permitted evidence is being collected or clarified.', next: ['Review', 'Awaiting Response'] },
  Review: { meaning: 'The applicable reviewer is assessing the record.', next: ['Mediation / Facilitated', 'Outcome Pending', 'Evidence Gathering'] },
  'Mediation / Facilitated': { meaning: 'A facilitated or mediation route is in progress under approved terms.', next: ['Outcome Pending', 'Paused / External'] },
  'Outcome Pending': { meaning: 'An outcome is being finalized by the authorized role.', next: ['Resolved'] },
  Resolved: { meaning: 'Authorized outcome recorded with its reason.', next: ['Closed'] },
  Closed: { meaning: 'Case closed; record retained per rules.', next: [] },
  'Paused / External': { meaning: 'Paused, or directed to an external route under governing terms.', next: ['Review', 'Closed'] },
};

export const DisputeRecord: React.FC = () => {
  const [selected, setSelected] = useState('Evidence Gathering');
  const current = states[selected];

  return (
    <section id="record" className="bg-[#F6F5F2] py-16 sm:py-24 lg:py-28">
      <div className="max-w-[1344px] mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Dispute record"
          title="Filing, evidence, timeline"
          accent="and resolution — connected."
          aside={
            <Link href="/audit-and-reporting" className="inline-flex items-center gap-2 text-[#0F151B] font-medium hover:text-[#0B6E69] transition-colors">
              Audit &amp; Reporting <ArrowRight className="w-4 h-4 text-[#0B6E69]" />
            </Link>
          }
        />

        <div className="mt-10 sm:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Record card */}
          <div className="lg:col-span-6 bg-white rounded-3xl outline outline-1 outline-offset-[-1px] outline-[#E6E1D8] overflow-hidden">
            <div className="relative h-48 sm:h-52 bg-stone-300">
              <Image
                src="/images/dispute-resolution/case-record-laptop.webp"
                alt="A laptop on a desk showing a case record"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <dl className="px-5 sm:px-6 py-2 divide-y divide-[#E6E1D8]">
              {recordRows.map(([label, body]) => (
                <div key={label} className="py-3.5 grid grid-cols-1 sm:grid-cols-[150px_1fr] gap-1 sm:gap-4 text-sm">
                  <dt className="text-[#2B333B]">{label}</dt>
                  <dd className="text-[#5A6169] leading-6">{body}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Case state explorer */}
          <div className="lg:col-span-6 p-5 sm:p-6 bg-white rounded-3xl outline outline-1 outline-offset-[-1px] outline-[#E6E1D8]">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <h3 className="text-[#0F151B] text-xl font-semibold">Recommended case states</h3>
              <span className="px-1.5 py-0.5 bg-[#FBEFDC] rounded-[5px] outline outline-1 outline-offset-[-1px] outline-[#F0D2A6] text-[#7A4A12] text-[10px] font-mono uppercase tracking-wide">
                Recommendation · Not yet live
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
                    className={`min-h-10 px-3 rounded-xl outline outline-1 outline-offset-[-1px] text-sm transition-colors ${
                      isSelected
                        ? 'bg-[#0F151B] outline-[#0F151B] text-white'
                        : isNext
                          ? 'bg-[#E2EFEC] outline-[#0B6E69]/40 text-[#0B6E69]'
                          : 'bg-white outline-[#D9D2C5] text-[#2B333B] hover:bg-stone-50'
                    }`}
                  >
                    {key}
                  </button>
                );
              })}
            </div>
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="p-4 bg-[#F6F5F2] rounded-xl outline outline-1 outline-offset-[-1px] outline-[#E6E1D8]">
                <div className="text-[#6B7280] text-[11px] font-mono uppercase tracking-wide mb-1">Meaning</div>
                <div className="text-[#5A6169] text-xs font-mono uppercase tracking-wide leading-5">{current.meaning}</div>
              </div>
              <div className="p-4 bg-[#F6F5F2] rounded-xl outline outline-1 outline-offset-[-1px] outline-[#E6E1D8]">
                <div className="text-[#6B7280] text-[11px] font-mono uppercase tracking-wide mb-1">Allowed transitions</div>
                <div className="text-[#5A6169] text-xs font-mono uppercase tracking-wide leading-5">
                  {current.next.length ? current.next.map((n) => `→ ${n}`).join(' · ') : 'None · terminal state'}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DisputeRecord;
