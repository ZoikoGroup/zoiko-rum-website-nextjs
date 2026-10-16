import React from 'react';
import { SectionHeader } from '@/components/shared/SectionHeader';

const proofs = [
  { title: 'Trust', body: 'Dimension-level verification and eligibility context.', boundary: 'Not a universal quality or suitability guarantee.' },
  { title: 'Authority', body: 'Explicit reviewers, approvers and signatory paths where configured.', boundary: 'No hidden or implied authority.' },
  { title: 'Change control', body: 'Scope and agreement versions remain connected to approvals.', boundary: 'Prior approval never silently applies to changed terms.' },
  { title: 'Evidence', body: 'Authorized actions and records remain source-linked.', boundary: 'No “court-ready” or admissibility guarantee.' },
];

export const LegalProofs: React.FC = () => {
  return (
    <section id="proofs" className="bg-[#F6F5F2] py-16 sm:py-20">
      <div className="max-w-[1344px] mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader eyebrow="What stays defensible" title="Four proofs —" accent="each with an honest boundary." />

        <div className="mt-10 sm:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t-2 border-[#0F151B] border-b border-b-[#D9D2C5]">
          {proofs.map((p, idx) => (
            <div
              key={p.title}
              className={`py-6 sm:px-6 flex flex-col border-[#E6E1D8] ${idx > 0 ? 'border-t sm:border-t-0' : ''} ${
                idx % 2 === 1 ? 'sm:border-l' : ''
              } ${idx >= 2 ? 'sm:border-t lg:border-t-0' : ''} ${idx === 2 ? 'lg:border-l' : ''} ${
                idx === 0 ? 'sm:pl-0' : idx === 2 ? 'sm:pl-0 lg:pl-6' : ''
              }`}
            >
              <div className="text-[#0B6E69] text-5xl font-semibold leading-none">{String(idx + 1).padStart(2, '0')}</div>
              <h3 className="mt-4 text-[#0F151B] text-lg font-medium">{p.title}</h3>
              <p className="mt-2 text-[#2B333B] text-sm leading-5 flex-1">{p.body}</p>
              <p className="mt-5 pt-3 border-t border-dashed border-[#D9D2C5] text-xs leading-5 text-[#5A6169]">
                <span className="text-[#7A4A12] text-[10px] font-mono uppercase tracking-wide">Boundary · </span>
                {p.boundary}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LegalProofs;
