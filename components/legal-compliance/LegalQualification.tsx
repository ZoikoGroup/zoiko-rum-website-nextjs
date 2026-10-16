'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Check } from 'lucide-react';
import { SectionHeader } from '@/components/shared/SectionHeader';

type Subject = 'individual' | 'firm';

const cards: Record<Subject, { title: string; subtitle: string; rows: { label: string; note: string; status: string; tone: 'teal' | 'neutral' }[] }> = {
  individual: {
    title: 'Example individual professional',
    subtitle: 'Approved demo state · individual subject',
    rows: [
      { label: 'Identity', note: 'What was checked: identity record', status: 'Verified', tone: 'teal' },
      { label: 'Bar / credential', note: 'Source and currentness shown', status: 'Current', tone: 'teal' },
      { label: 'Jurisdiction', note: 'Not universal portability', status: 'Resolved for EMEA program', tone: 'neutral' },
    ],
  },
  firm: {
    title: 'Example firm',
    subtitle: 'Approved demo state · firm subject',
    rows: [
      { label: 'Firm entity', note: 'What was checked: registration record', status: 'Verified', tone: 'teal' },
      { label: 'Firm insurance', note: 'Where applicable and source-backed', status: 'As configured', tone: 'neutral' },
      { label: 'Service markets', note: 'Firm status never passes to individuals', status: 'Resolved for EMEA program', tone: 'neutral' },
    ],
  },
};

const rules = [
  'Individual credentials never pass to a firm — and firm status never passes to an individual.',
  'Legal/compliance category = service taxonomy, not legal authorization in every jurisdiction.',
  'Buyer policy and hard eligibility outrank ranking, sponsorship or placement.',
  'Reviews and history complement trust — never replace credential truth.',
];

const neverShown = ['100% verified', 'Approved lawyer', 'Low risk', 'Universal quality score'];

export const LegalQualification: React.FC = () => {
  const [subject, setSubject] = useState<Subject>('individual');
  const card = cards[subject];

  return (
    <section id="qualification" className="bg-white border-y border-[#E6E1D8] py-16 sm:py-24 lg:py-28">
      <div className="max-w-[1344px] mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader eyebrow="Professional / firm qualification" title="Individuals and firms," accent="never blurred together." />

        <div className="mt-10 sm:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
          {/* Photo with example card */}
          <div className="lg:col-span-7 relative min-h-[460px] sm:min-h-[520px] rounded-3xl sm:rounded-[32px] overflow-hidden bg-stone-300 flex items-end p-3 sm:p-5">
            <Image
              src="/images/legal-compliance/team-qualifying-office.webp"
              alt="Colleagues qualifying professionals in an office"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 58vw"
            />
            <div className="relative w-full sm:max-w-[440px] p-5 bg-white/90 backdrop-blur-md rounded-3xl">
              <div className="text-[#0F151B] text-base font-semibold">{card.title}</div>
              <div className="text-[#5A6169] text-xs mt-1">{card.subtitle}</div>
              <ul className="mt-3 divide-y divide-dashed divide-[#D9D2C5]">
                {card.rows.map((r) => (
                  <li key={r.label} className="py-3 flex items-start justify-between gap-3">
                    <div>
                      <div className="text-[#0F151B] text-sm font-medium">{r.label}</div>
                      <div className="text-[#5A6169] text-[11px] font-mono mt-1">{r.note}</div>
                    </div>
                    <span
                      className={`px-2 py-0.5 rounded-full outline outline-1 outline-offset-[-1px] text-xs leading-5 text-right ${
                        r.tone === 'teal' ? 'bg-[#E2EFEC] outline-[#A8D5CC] text-[#0B6E69]' : 'bg-white outline-[#D9D2C5] text-[#2B333B]'
                      }`}
                    >
                      {r.status}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Toggle + rules */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <div role="tablist" aria-label="Subject" className="w-fit p-1 bg-[#EFEDE7] rounded-xl outline outline-1 outline-offset-[-1px] outline-[#E6E1D8] flex gap-1">
              {(['individual', 'firm'] as Subject[]).map((s) => (
                <button
                  key={s}
                  type="button"
                  role="tab"
                  aria-selected={subject === s}
                  onClick={() => setSubject(s)}
                  className={`min-h-10 px-4 rounded-lg text-sm capitalize transition-all ${
                    subject === s ? 'bg-white text-[#0F151B] font-medium shadow-sm' : 'text-[#5A6169] hover:text-[#0F151B]'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>

            <ul className="p-5 bg-white rounded-3xl outline outline-1 outline-offset-[-1px] outline-[#E6E1D8] flex flex-col gap-3">
              {rules.map((r) => (
                <li key={r} className="flex items-start gap-3 text-[#0F151B] text-sm leading-5">
                  <Check className="w-4 h-4 text-[#0B6E69] shrink-0 mt-0.5" />
                  {r}
                </li>
              ))}
            </ul>

            <div>
              <div className="flex items-center gap-2.5 text-[#7A4A12] mb-3">
                <span className="w-4 h-px bg-[#7A4A12]" />
                <span className="text-xs font-mono uppercase tracking-widest">Never shown</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {neverShown.map((n) => (
                  <span
                    key={n}
                    className="px-2.5 py-1 bg-[#FBEDEC] rounded-lg outline outline-1 outline-offset-[-1px] outline-[#F1C2BE] text-[#A3302A] text-xs line-through"
                  >
                    {n}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LegalQualification;
