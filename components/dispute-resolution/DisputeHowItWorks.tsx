'use client';

import React, { useState } from 'react';
import { Check } from 'lucide-react';
import { SectionHeader } from '@/components/shared/SectionHeader';

const stages = [
  {
    title: 'Open the case',
    body: 'Select the engagement and the exact item in dispute, then describe the issue and requested outcome.',
    ui: 'Case readiness + filing form',
    shows: ['Eligible engagement', 'Disputed item and version', 'Issue and requested outcome'],
  },
  {
    title: 'Confirm the process',
    body: 'ZoikoRum shows the applicable process, terms, known payment effect and required next actions for the supported program.',
    ui: 'Process disclosure',
    shows: ['Process name and stages', 'Governing terms version', 'Known payment effect'],
  },
  {
    title: 'Build the evidence record',
    body: 'Use linked scope, versions, messages, deliverables, acceptance and payment records, plus permitted party submissions.',
    ui: 'Evidence room',
    shows: ['Source-linked records', 'Party submissions', 'Visibility per item'],
  },
  {
    title: 'Review / resolve',
    body: 'Follow the applicable review, facilitated resolution, mediation or other configured route.',
    ui: 'Dispute workspace',
    shows: ['Current stage and owner', 'Requested actions', 'Applicable route'],
  },
  {
    title: 'Record the outcome',
    body: 'The authorized outcome is recorded with its reason and any downstream actions sent to payment, refund or contract domains.',
    ui: 'Outcome record',
    shows: ['Outcome and authority', 'Recorded reason', 'Downstream references'],
  },
  {
    title: 'Close with a traceable record',
    body: 'Filing, evidence, timeline and resolution state remain connected to the engagement, subject to retention and access rules.',
    ui: 'Dispute record',
    shows: ['Filing and evidence', 'Timeline', 'Retention and access rules'],
  },
];

export const DisputeHowItWorks: React.FC = () => {
  const [active, setActive] = useState(0);
  const stage = stages[active];

  return (
    <section id="how-it-works" className="bg-white border-y border-[#E6E1D8] py-16 sm:py-24 lg:py-28">
      <div className="max-w-[1344px] mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="How dispute resolution works"
          title="Six governed stages,"
          accent="from filing to record."
        />

        <div className="mt-10 sm:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Active stage detail */}
          <div className="hidden lg:block lg:col-span-5 lg:sticky lg:top-44">
            <div className="text-[#0B6E69] text-7xl sm:text-9xl font-semibold leading-none tracking-tight">
              {String(active + 1).padStart(2, '0')}
            </div>
            <div className="mt-4 text-[#6B7280] text-xs font-mono uppercase tracking-wide leading-6">
              Primary UI ·<br />
              {stage.ui}
            </div>
            <div className="mt-5 p-6 bg-[#EFEDE7] rounded-3xl min-h-56 flex flex-col justify-end">
              <div className="p-5 bg-white rounded-2xl outline outline-1 outline-offset-[-1px] outline-[#E6E1D8]">
                <div className="text-[#0F151B] text-base font-semibold mb-3">{stage.title}</div>
                <ul className="space-y-2">
                  {stage.shows.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm text-[#2B333B]">
                      <Check className="w-4 h-4 text-[#0B6E69] shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Stage list */}
          <ol className="lg:col-span-7 border-t border-[#D9D2C5]">
            {stages.map((s, idx) => {
              const isActive = idx === active;
              return (
                <li key={s.title} className="border-b border-[#E6E1D8]">
                  <button
                    type="button"
                    onClick={() => setActive(idx)}
                    aria-pressed={isActive}
                    className="w-full py-5 flex items-start gap-4 sm:gap-6 text-left group"
                  >
                    <span
                      className={`size-12 rounded-2xl outline outline-1 outline-offset-[-1px] flex items-center justify-center shrink-0 font-mono text-sm transition-colors ${
                        isActive
                          ? 'bg-[#0B6E69] outline-[#0B6E69] text-white'
                          : 'outline-[#D9D2C5] text-[#5A6169] group-hover:outline-[#0B6E69]'
                      }`}
                    >
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span>
                      <span
                        className={`block text-base font-medium leading-6 ${
                          isActive ? 'text-[#0F151B]' : 'text-[#5A6169] group-hover:text-[#0F151B]'
                        }`}
                      >
                        {s.title}
                      </span>
                      <span className="block mt-1 text-[#5A6169] text-sm sm:text-base leading-6">{s.body}</span>
                      {/* Mobile/tablet: show the stage's UI detail inline, since the side panel is desktop-only */}
                      {isActive && (
                        <span className="lg:hidden mt-3 p-4 bg-[#F6F5F2] rounded-2xl outline outline-1 outline-offset-[-1px] outline-[#E6E1D8] block">
                          <span className="block text-[#6B7280] text-[11px] font-mono uppercase tracking-wide mb-2">
                            Primary UI · {s.ui}
                          </span>
                          {s.shows.map((item) => (
                            <span key={item} className="flex items-center gap-2 py-0.5 text-sm text-[#2B333B]">
                              <Check className="w-4 h-4 text-[#0B6E69] shrink-0" />
                              {item}
                            </span>
                          ))}
                        </span>
                      )}
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
};

export default DisputeHowItWorks;
