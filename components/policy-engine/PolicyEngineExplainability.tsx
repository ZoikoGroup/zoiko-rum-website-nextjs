import React from 'react';

const transparencyLevels = [
  {
    title: 'Decision Summary',
    desc: 'Plain-language outcome with exact rationale',
  },
  {
    title: 'Matched Requirements',
    desc: 'Clear audit of verified attributes',
  },
  {
    title: 'Authority Trail',
    desc: 'Exact approver roles, timestamps, and certificates',
  },
];

const dossierData = [
  { key: 'decision_id', val: 'dec_948201a4' },
  { key: 'policy_version', val: 'regulated_advisory_v4.2' },
  { key: 'timestamp', val: '2026-03-29T14:22:18Z' },
  { key: 'evaluation_result', val: 'ELIGIBLE_DUAL_APPROVAL_REQUIRED' },
  { key: 'approvers', val: 'VP_FINANCE (signed) · LEGAL_COUNSEL (signed)' },
  { key: 'evidence_hash', val: 'sha256:7f9b8c312a0e4...' },
];

export const PolicyEngineExplainability: React.FC = () => {
  return (
    <section id="explainability" className="py-20 sm:py-24 bg-[#E2DDD3] border-b border-stone-300">
      <div className="max-w-[1344px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-14 lg:mb-16 flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6 lg:gap-12">
          <div className="max-w-2xl">
            {/* Eyebrow */}
            <div className="flex items-center gap-2.5 mb-3 text-teal-800 text-xs font-mono uppercase tracking-widest font-semibold">
              <div className="w-4 h-0.5 bg-teal-800" />
              <span>EXPLAINABILITY &amp; DECISION EVIDENCE</span>
            </div>

            {/* Heading */}
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 tracking-tight leading-[52px]">
              Every result can say{' '}
              <span className="font-['Instrument_Serif'] italic font-normal text-gray-900">
                why — to the
                <br />
                right audience.
              </span>
            </h2>
          </div>

          <div className="lg:max-w-md self-start lg:pt-8">
            <p className="text-gray-600 text-base sm:text-lg font-normal leading-7">
              The same decision is explained with appropriate transparency:
              full rule traces for auditors, clear actionable instructions for
              requesters and partners.
            </p>
          </div>
        </div>

        {/* 2-Column Split: Visibility Cards on Left, Audit Dossier on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left Column: 3 Transparency Cards (5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            {transparencyLevels.map((lvl) => (
              <div
                key={lvl.title}
                className="px-3.5 pt-2.5 pb-3 bg-white rounded-xl border border-stone-300 flex items-center justify-between gap-3 shadow-xs"
              >
                <div className="flex items-center gap-3">
                  <div className="size-7 bg-slate-200 rounded-lg flex items-center justify-center shrink-0">
                    <svg
                      className="w-3.5 h-3.5 text-teal-800"
                      viewBox="0 0 16 16"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M13.25 4.75L6 12 2.75 8.75" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-gray-900 text-sm font-semibold leading-6">
                      {lvl.title}
                    </h4>
                    <p className="text-gray-600 text-xs font-normal leading-5">
                      {lvl.desc}
                    </p>
                  </div>
                </div>

                <div className="px-2 py-1 bg-slate-200 rounded-md border border-slate-300 flex items-center gap-1.5 shrink-0">
                  <span className="size-1.5 bg-teal-800 rounded-full" />
                  <span className="text-teal-800 text-xs font-mono leading-5 tracking-tight font-medium">
                    Visible
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Right Column: Immutable Decision Record (7 cols) */}
          <div className="lg:col-span-7 p-6 bg-neutral-900 rounded-[20px] shadow-xl flex flex-col justify-start">
            <div className="pb-3 border-b border-slate-800 flex items-center justify-between">
              <h3 className="text-white text-base font-semibold leading-6">
                Immutable Decision Record
              </h3>
              <div className="px-1.5 py-0.5 bg-orange-100 rounded-[5px] border border-orange-200 inline-flex items-center">
                <span className="text-yellow-800 text-[10px] font-semibold font-mono uppercase leading-4 tracking-wide">
                  AUDIT DOSSIER
                </span>
              </div>
            </div>

            <div className="divide-y divide-slate-800">
              {dossierData.map((d, idx) => (
                <div
                  key={d.key}
                  className={`pt-2 pb-2.5 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 ${
                    idx === dossierData.length - 1 ? 'border-b-0' : ''
                  }`}
                >
                  <div className="w-36 sm:w-44 shrink-0 text-gray-400 text-xs font-mono leading-5">
                    {d.key}
                  </div>
                  <div className="flex-1 text-slate-200 text-xs font-mono leading-5 break-all">
                    {d.val}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PolicyEngineExplainability;
