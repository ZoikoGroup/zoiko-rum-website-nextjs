import React from 'react';
import { Check } from 'lucide-react';
import { SectionHeader } from '@/components/shared/SectionHeader';

type Tone = 'teal' | 'amber' | 'neutral';

const toneClass: Record<Tone, string> = {
  teal: 'bg-[#E2EFEC] outline-[#A8D5CC] text-[#0B6E69]',
  amber: 'bg-[#FBEFDC] outline-[#F0D2A6] text-[#7A4A12]',
  neutral: 'bg-white outline-[#D9D2C5] text-[#5A6169]',
};

const rows: { dimension: string; state: string; tone: Tone; check?: boolean; pattern: string; guardrail: string }[] = [
  { dimension: 'Identity', state: 'Current', tone: 'teal', check: true, pattern: 'Required / current / action required / unavailable.', guardrail: 'States what was checked; implies nothing about character or quality.' },
  { dimension: 'Credentials', state: 'Current', tone: 'teal', pattern: 'Relevant credential plus currentness where applicable.', guardrail: 'Never implies all credentials were independently verified.' },
  { dimension: 'Jurisdiction / eligibility', state: 'Resolved', tone: 'neutral', pattern: 'Applicable geography/service context and current evaluation.', guardrail: 'No universal portability claim.' },
  { dimension: 'Professional standing', state: 'Source-backed', tone: 'neutral', pattern: 'Current source-backed standing where applicable.', guardrail: 'Explains source, scope and currentness.' },
  { dimension: 'Insurance', state: 'As configured', tone: 'neutral', pattern: 'Required / status only where applicable and source-backed.', guardrail: 'No invented minimums or coverage guarantees.' },
  { dimension: 'Enterprise policy', state: 'Action required', tone: 'amber', pattern: 'Policy profile/version and outcome where authorized.', guardrail: 'No confidential policy rationale in shared contexts.' },
  { dimension: 'Data handling', state: 'Linked', tone: 'neutral', pattern: 'Approved handling requirements for the engagement.', guardrail: 'Links to authoritative privacy/security controls.' },
];

export const LegalRequirements: React.FC = () => {
  return (
    <section id="requirements" className="bg-[#F6F5F2] py-16 sm:py-24 lg:py-28">
      <div className="max-w-[1344px] mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Requirements & jurisdiction context"
          title="A contextual read surface"
          accent="— not a legal-rules engine."
          aside="Only approved requirements and authoritative evaluations relevant to the current engagement."
        />

        <div className="mt-10 sm:mt-14 border-t-2 border-[#0F151B] border-b border-b-[#E6E1D8]">
          <div className="hidden lg:grid grid-cols-[200px_140px_1fr_1fr] gap-4 py-4 border-b border-[#E6E1D8] text-[#2B333B] text-[11px] font-mono uppercase tracking-wide">
            <span>Dimension</span>
            <span>Example state</span>
            <span>Display pattern</span>
            <span>Guardrail</span>
          </div>
          <ul className="divide-y divide-[#E6E1D8]">
            {rows.map((r) => (
              <li key={r.dimension} className="py-4 sm:py-5 grid grid-cols-[1fr_auto] lg:grid-cols-[200px_140px_1fr_1fr] gap-x-4 gap-y-1.5 lg:items-center">
                <span className="text-[#0F151B] text-base font-medium">{r.dimension}</span>
                <span
                  className={`justify-self-end lg:justify-self-stretch w-fit lg:w-full px-2 py-0.5 rounded-full outline outline-1 outline-offset-[-1px] text-xs leading-5 inline-flex items-center gap-1 ${toneClass[r.tone]}`}
                >
                  {r.check && <Check className="w-3 h-3" />}
                  {r.state}
                </span>
                <span className="col-span-2 lg:col-span-1 text-[#2B333B] text-sm leading-5">{r.pattern}</span>
                <span className="col-span-2 lg:col-span-1 text-[#5A6169] text-sm leading-5">{r.guardrail}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default LegalRequirements;
