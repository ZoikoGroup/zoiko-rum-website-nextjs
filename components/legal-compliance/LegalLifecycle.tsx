import React from 'react';
import Image from 'next/image';

const steps = [
  { tag: 'Structured intake · safe-data guidance', title: 'Define need', body: 'Describe outcome, service context and relevant geography — without oversharing confidential facts.', img: 'step-define-need' },
  { tag: 'Source-linked requirement profile / version', title: 'Establish requirements', body: 'Identify approved verification, eligibility, policy, authority and data requirements.', img: 'step-requirements' },
  { tag: 'Marketplace + Trust/Verification · no composite score', title: 'Source & qualify', body: 'Find professionals or firms and inspect evidence-bounded trust.', img: 'step-source-qualify' },
  { tag: 'Approval Workflows · organization authority', title: 'Authorize', body: 'Route required review, approval and signature authority.', img: 'step-authorize' },
  { tag: 'Contracts/SOW/Change · version-bound revalidation', title: 'Contract & govern change', body: 'Execute scope/agreement and handle material changes.', img: 'step-contract' },
  { tag: 'Audit & Reporting + source-linked workspace', title: 'Evidence & oversight', body: 'Retain authorized engagement evidence and current status.', img: 'step-evidence' },
];

export const LegalLifecycle: React.FC = () => {
  return (
    <section id="lifecycle" className="bg-white border-y border-[#E6E1D8] py-16 sm:py-24 lg:py-32">
      <div className="max-w-[1344px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2.5 mb-5 text-[#0B6E69]">
          <span className="w-4 h-px bg-[#0B6E69]" />
          <span className="text-xs font-mono uppercase tracking-widest">Governed engagement lifecycle</span>
        </div>
        <h2 className="max-w-[640px] text-[#0F151B] text-[32px] sm:text-4xl lg:text-5xl font-semibold tracking-tight leading-[1.12]">
          Define → Requirements → Source → Authorize → Contract → <span className="text-[#0B6E69]">Evidence.</span>
        </h2>

        <ol className="mt-10 sm:mt-16 relative flex flex-col gap-5">
          {/* Spine: left edge on mobile, centred on desktop */}
          <span className="absolute top-0 bottom-0 left-7 lg:left-1/2 w-0.5 bg-[#D9D2C5] lg:-translate-x-1/2" />
          {steps.map((s, idx) => {
            const right = idx % 2 === 1;
            return (
              <li key={s.title} className="relative grid grid-cols-[56px_1fr] lg:grid-cols-[1fr_80px_1fr] items-center gap-4 lg:gap-0">
                <span
                  className={`relative z-10 size-14 rounded-full bg-[#0B6E69] text-white text-lg font-semibold flex items-center justify-center shadow-[0px_0px_0px_8px_rgba(246,244,239,1)] lg:col-start-2 lg:row-start-1 lg:justify-self-center`}
                >
                  {idx + 1}
                </span>
                <div
                  className={`bg-white rounded-3xl outline outline-1 outline-offset-[-1px] outline-[#0F151B]/[0.07] shadow-[0px_18px_40px_-28px_rgba(15,21,27,0.25)] overflow-hidden flex lg:row-start-1 ${
                    right ? 'lg:col-start-3 lg:ml-2' : 'lg:col-start-1 lg:mr-2'
                  }`}
                >
                  <div className="relative w-24 sm:w-36 shrink-0 bg-stone-300">
                    <Image src={`/images/legal-compliance/${s.img}.webp`} alt="" fill className="object-cover" sizes="150px" />
                  </div>
                  <div className="p-4 sm:min-h-36">
                    <div className="text-[#0B6E69] text-[11px] sm:text-xs font-mono tracking-wide">{s.tag}</div>
                    <h3 className="mt-1.5 text-[#0F151B] text-base font-semibold">{s.title}</h3>
                    <p className="mt-1.5 text-[#2B333B] text-sm leading-5">{s.body}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
};

export default LegalLifecycle;
