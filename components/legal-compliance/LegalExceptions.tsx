import React from 'react';
import { SectionHeader } from '@/components/shared/SectionHeader';

const steps = [
  { title: 'Initiation', body: 'Only authorized roles may request; reason/context required where policy supports it.' },
  { title: 'Review', body: 'Routed to the authoritative policy/approval workflow — no local bypass.' },
  { title: 'Decision', body: 'Records actor, authority, time, source version and scope.' },
  { title: 'Expiry / review', body: 'Shown only if the governing policy supports it — no invented dates.' },
  { title: 'Material change', body: 'Scope, professional, jurisdiction or requirement changes may invalidate it.' },
  { title: 'Visibility', body: 'Enough for authorized oversight; confidential rationale stays hidden.' },
];

export const LegalExceptions: React.FC = () => {
  return (
    <section id="exceptions" className="bg-[#F6F5F2] pb-16 sm:pb-24">
      <div className="max-w-[1344px] mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader eyebrow="Exceptions & escalation" title="Explicit paths." accent="Auditable decisions." />

        <ol className="mt-10 sm:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7 gap-3">
          {steps.map((s, idx) => (
            <li key={s.title} className="p-5 bg-white rounded-2xl outline outline-1 outline-offset-[-1px] outline-[#E6E1D8]">
              <div className="text-[#0B6E69] text-xs font-mono tracking-wide">{String(idx + 1).padStart(2, '0')}</div>
              <h3 className="mt-3 text-[#0F151B] text-base font-semibold">{s.title}</h3>
              <p className="mt-2 text-[#5A6169] text-sm leading-5">{s.body}</p>
            </li>
          ))}
          <li className="p-5 bg-[#10161C] rounded-2xl">
            <div className="text-[#9ED3C8] text-xs font-mono tracking-wide">07 · AI</div>
            <h3 className="mt-3 text-white text-base font-semibold">Assist only</h3>
            <p className="mt-2 text-gray-400 text-sm leading-5">May summarize a permitted record — cannot approve or recommend a bypass.</p>
          </li>
        </ol>
      </div>
    </section>
  );
};

export default LegalExceptions;
