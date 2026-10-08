import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

const aiAssists = [
  (
    <>
      Drafting plain-language summaries of complex rule
      <br />
      matrixes
    </>
  ),
  (
    <>
      Detecting schema inconsistencies or unreachable
      <br />
      rule conflicts
    </>
  ),
  (
    <>
      Translating verified evidence attributes into
      <br />
      readable status notes
    </>
  ),
  (
    <>
      Highlighting missing documentation ahead of
      <br />
      submission deadlines
    </>
  ),
];

const aiNeverDecides = [
  (
    <>
      Granting legal or regulatory compliance
      <br />
      certifications
    </>
  ),
  (
    <>
      Publishing unapproved policy edits or threshold
      <br />
      changes
    </>
  ),
  (
    <>
      Overriding human executive authority or signing
      <br />
      agreements
    </>
  ),
  (
    <>
      Acting as a substitute for licensed legal, financial or
      <br />
      risk counsel
    </>
  ),
];

export const PolicyEngineResponsibleAi: React.FC = () => {
  return (
    <section id="responsible-ai" className="py-20 sm:py-24 bg-[#E2DDD3] border-b border-stone-300">
      <div className="max-w-[1344px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header: Heading on left, Link on right */}
        <div className="mb-12 lg:mb-14 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div className="max-w-2xl">
            {/* Eyebrow */}
            <div className="flex items-center gap-2.5 mb-3 text-teal-800 text-xs font-mono uppercase tracking-widest font-normal">
              <div className="w-4 h-px bg-teal-800" />
              <span>RESPONSIBLE AI BOUNDARY</span>
            </div>

            {/* Heading */}
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 tracking-tight leading-[52px]">
              AI assists.{' '}
              <span className="font-['Instrument_Serif'] italic font-normal text-gray-900">
                Accountable people decide.
              </span>
            </h2>
          </div>

          {/* Link */}
          <Link
            href="/governance"
            className="min-h-11 py-2.5 inline-flex items-center gap-2 text-gray-900 hover:text-teal-800 transition-colors text-base font-normal pb-1 shrink-0"
          >
            <span>AI Transparency &amp; Safety</span>
            <svg
              className="w-4 h-4 text-teal-800"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              strokeWidth="2"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </Link>
        </div>

        {/* Photo on LEFT (4 cols) + Comparison Matrix on RIGHT (8 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Photo on the Left (4 cols) */}
          <div className="lg:col-span-4 relative min-h-[380px] lg:min-h-[500px] rounded-3xl overflow-hidden bg-stone-300 shadow-xs">
            <Image
              src="/images/policy-engine/Procurement lead and compliance.png"
              alt="Human accountability in policy review"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 35vw"
            />
            <div className="absolute left-3 bottom-3 bg-white/90 backdrop-blur-xs px-2 pt-[3px] pb-1 rounded-md shadow-sm">
              <span className="text-gray-800 text-xs font-mono leading-4">
                Photograph · Human accountability in policy review
              </span>
            </div>
          </div>

          {/* Right Comparison Matrix (8 cols) */}
          <div className="lg:col-span-8 bg-white rounded-3xl border border-stone-300 shadow-xs overflow-hidden flex flex-col justify-between">
            <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 flex-1">
              {/* AI May Assist With */}
              <div className="px-7 pt-7 pb-10 flex flex-col justify-start gap-1.5">
                <div className="pb-2.5 flex items-center gap-2.5">
                  <svg
                    className="w-4 h-4 text-teal-800 shrink-0"
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M13.25 4.75L6 12 2.75 8.75" />
                  </svg>
                  <h3 className="text-gray-900 text-lg font-semibold leading-7">
                    AI May Assist With
                  </h3>
                </div>

                <div className="flex flex-col">
                  {aiAssists.map((item, idx) => (
                    <div
                      key={idx}
                      className="py-2.5 border-b border-stone-300 last:border-b-0 text-gray-900 text-sm font-normal leading-5"
                    >
                      {item}
                    </div>
                  ))}
                </div>
              </div>

              {/* AI Never Silently Decides */}
              <div className="px-7 pt-7 pb-10 bg-stone-100 md:border-l border-stone-300 flex flex-col justify-start gap-1.5">
                <div className="pb-2.5 flex items-center gap-2.5">
                  <svg
                    className="w-4 h-4 text-orange-800 shrink-0"
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M12 4L4 12M4 4l8 8" />
                  </svg>
                  <h3 className="text-gray-900 text-lg font-semibold leading-7">
                    AI Never Silently Decides
                  </h3>
                </div>

                <div className="flex flex-col">
                  {aiNeverDecides.map((item, idx) => (
                    <div
                      key={idx}
                      className="py-2.5 border-b border-stone-300 last:border-b-0 text-gray-900 text-sm font-normal leading-5"
                    >
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom Statement Bar */}
            <div className="px-7 pt-3.5 pb-4 bg-slate-200 border-t border-stone-300">
              <p className="text-gray-800 text-sm font-normal leading-5">
                Every policy decision affecting an active engagement is deterministic, reproducible, and tied directly to verified
                <br className="hidden sm:inline" />
                inputs and human governance seals.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PolicyEngineResponsibleAi;
