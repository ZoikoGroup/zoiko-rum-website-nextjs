'use client';

import React, { useState } from 'react';
import { Check } from 'lucide-react';
import { SectionHeader } from '@/components/shared/SectionHeader';

const screens = [
  {
    title: 'Select engagement',
    hint: 'Anchor the filing to an eligible engagement.',
    items: ['Engagement search or list', 'Professional / firm and status', 'Market / program', 'Eligible dispute-route indicator'],
  },
  {
    title: 'Select disputed item',
    hint: 'Bind the case to the exact source object.',
    items: ['Contract / SOW version', 'Milestone and version', 'Deliverable submission', 'Acceptance decision or payment state'],
  },
  {
    title: 'Describe issue',
    hint: 'Capture the facts neutrally.',
    items: ['Issue category', 'Neutral factual statement', 'Requested outcome — a request, not a promise', 'Relevant dates'],
  },
  {
    title: 'Evidence',
    hint: 'Prefer source-linked records.',
    items: ['Source-linked records suggested first', 'Labelled party submissions', 'Visibility for each item', 'Privacy warning before upload'],
  },
  {
    title: 'Process disclosure',
    hint: 'Avoid surprise.',
    items: ['Process name and stages', 'Governing terms version', 'Known payment effect', 'Expected next actions'],
  },
  {
    title: 'Review & file',
    hint: 'Final confirmation before an irreversible step.',
    items: ['Readable case summary', 'Disclosed payment effect', 'Who will be notified', 'Confirm and file'],
  },
  {
    title: 'Confirmation',
    hint: 'Establish trust immediately.',
    items: ['Case reference', 'Current status', 'Next action and owner', 'Where to follow the case'],
  },
];

const readinessChecks = [
  { title: 'Eligible engagement', body: 'Exact engagement and supported path.' },
  { title: 'Disputed object selected', body: 'Exact object and version.' },
  { title: 'Process disclosed', body: 'Name, stages, terms, qualifier.' },
  { title: 'Payment effect disclosed', body: 'Never a surprise after submit.' },
  { title: 'Evidence availability', body: 'Existing sources and missing items.' },
  { title: 'Privacy warning', body: 'Who may see submissions.' },
  { title: 'Outcome realism', body: 'A request, not a promise.' },
  { title: 'Final review', body: 'Readable summary before filing.' },
];

export const DisputeFiling: React.FC = () => {
  const [step, setStep] = useState(0);
  const screen = screens[step];
  const last = screens.length - 1;

  return (
    <section id="filing" className="bg-[#F6F5F2] py-16 sm:py-24 lg:py-28">
      <div className="max-w-[1344px] mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Case readiness & filing"
          title="Know what applies"
          accent="before you file."
          aside="Seven screens, with the payment effect and process disclosed before submit — never after."
        />

        <div className="mt-10 sm:mt-14 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-12 gap-6 items-start">
          {/* Step list */}
          <ol className="xl:col-span-4 flex md:flex-col gap-2 overflow-x-auto no-scrollbar">
            {screens.map((s, idx) => {
              const isActive = idx === step;
              return (
                <li key={s.title} className="shrink-0">
                  <button
                    type="button"
                    onClick={() => setStep(idx)}
                    aria-current={isActive ? 'step' : undefined}
                    className={`w-full px-3 py-2.5 rounded-2xl flex items-start gap-3 text-left transition-colors ${
                      isActive ? 'bg-white outline outline-1 outline-offset-[-1px] outline-[#D9C7A6]' : 'hover:bg-white/60'
                    }`}
                  >
                    <span
                      className={`size-8 rounded-full flex items-center justify-center text-xs shrink-0 ${
                        isActive ? 'bg-[#0B6E69] text-white' : idx < step ? 'bg-[#E2EFEC] text-[#0B6E69]' : 'border border-[#D9D2C5] text-[#5A6169]'
                      }`}
                    >
                      {idx < step ? <Check className="w-3.5 h-3.5" /> : idx + 1}
                    </span>
                    <span>
                      <span className="block text-[#0F151B] text-sm font-medium whitespace-nowrap md:whitespace-normal">{s.title}</span>
                      <span className="hidden md:block text-[#5A6169] text-xs leading-5">{s.hint}</span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>

          {/* Screen preview */}
          <div className="xl:col-span-4 bg-white rounded-3xl outline outline-1 outline-offset-[-1px] outline-[#E6E1D8] shadow-[0px_40px_60px_-40px_rgba(15,21,27,0.35)] overflow-hidden">
            <div className="px-5 py-3.5 bg-[#F6F5F2] border-b border-[#E6E1D8] flex items-center gap-4">
              <span className="text-[#5A6169] text-xs whitespace-nowrap">
                Screen {step + 1} of {screens.length}
              </span>
              <span className="flex-1 h-1.5 bg-[#E6E1D8] rounded-full overflow-hidden">
                <span
                  className="block h-full bg-[#0B6E69] rounded-full transition-all"
                  style={{ width: `${((step + 1) / screens.length) * 100}%` }}
                />
              </span>
              <span className="px-1.5 py-0.5 bg-[#FBEFDC] rounded-[5px] outline outline-1 outline-offset-[-1px] outline-[#F0D2A6] text-[#7A4A12] text-[10px] font-mono uppercase tracking-wide">
                Example
              </span>
            </div>
            <div className="p-5 sm:p-6 min-h-[320px]">
              <h3 className="text-[#0F151B] text-xl font-semibold mb-2">{screen.title}</h3>
              <p className="text-[#5A6169] text-sm mb-4">{screen.hint}</p>
              <ul className="space-y-2">
                {screen.items.map((item) => (
                  <li
                    key={item}
                    className="px-4 py-2.5 bg-[#F3F1EC] rounded-xl outline outline-1 outline-offset-[-1px] outline-[#E6E1D8] flex items-center gap-2.5 text-[#0F151B] text-sm"
                  >
                    <Check className="w-4 h-4 text-[#0B6E69] shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="px-5 py-4 border-t border-[#E6E1D8] flex items-center justify-between">
              <button
                type="button"
                onClick={() => setStep(Math.max(0, step - 1))}
                disabled={step === 0}
                className="min-h-9 px-3 bg-white rounded-lg outline outline-1 outline-offset-[-1px] outline-[#D9D2C5] text-[#0F151B] text-sm disabled:opacity-40"
              >
                Back
              </button>
              <button
                type="button"
                onClick={() => setStep(step === last ? 0 : step + 1)}
                className="min-h-9 px-4 bg-[#0F151B] hover:bg-[#1E2730] rounded-lg text-white text-sm transition-colors"
              >
                {step === last ? 'Start over' : 'Next screen'}
              </button>
            </div>
          </div>

          {/* Readiness checks */}
          <div className="md:col-span-2 xl:col-span-4">
            <div className="text-[#6B7280] text-[11px] font-mono uppercase tracking-wider mb-2">Readiness checks</div>
            <ul className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-1 gap-x-6">
              {readinessChecks.map((c) => (
                <li key={c.title} className="py-3 border-b border-[#E6E1D8] flex items-start gap-3">
                  <Check className="w-4 h-4 text-[#0B6E69] shrink-0 mt-0.5" />
                  <div>
                    <div className="text-[#0F151B] text-sm font-medium">{c.title}</div>
                    <div className="text-[#5A6169] text-xs leading-5">{c.body}</div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DisputeFiling;
