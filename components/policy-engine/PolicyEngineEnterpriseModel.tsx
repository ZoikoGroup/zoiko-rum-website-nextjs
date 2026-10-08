import React from 'react';
import Image from 'next/image';

const modelCards = [
  {
    title: 'Policy Profiles',
    desc: (
      <>
        Bundle engagement
        <br />
        requirements into versioned
        <br />
        operational playbooks.
      </>
    ),
    tag: 'Controlled Profile Registry',
    icon: (
      <svg className="w-4 h-4 text-emerald-300" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M4.67 2h4.66L12 4.67v8.66a.67.67 0 01-.67.67H4.67a.67.67 0 01-.67-.67V2.67c0-.37.3-.67.67-.67z" />
      </svg>
    ),
  },
  {
    title: 'Role & Authority',
    desc: (
      <>
        Enforce strict separation
        <br />
        between author, reviewer,
        <br />
        approver, and auditor.
      </>
    ),
    tag: 'RBAC & IAM Integration',
    icon: (
      <svg className="w-4 h-4 text-emerald-300" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="8" cy="5" r="2.5" />
        <path d="M3 13.5c0-2.5 2.2-4 5-4s5 1.5 5 4" />
      </svg>
    ),
  },
  {
    title: 'Continuous Audit',
    desc: (
      <>
        Export cryptographic
        <br />
        decision packages directly
        <br />
        to GRC systems.
      </>
    ),
    tag: 'SOC2 & ISO Compliance',
    icon: (
      <svg className="w-4 h-4 text-emerald-300" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M8 2l5 2.5v4c0 3.5-2.5 6-5 7.5-2.5-1.5-5-4-5-7.5v-4L8 2z" />
        <path d="M6 8l1.5 1.5L10 6.5" />
      </svg>
    ),
  },
];

export const PolicyEngineEnterpriseModel: React.FC = () => {
  return (
    <section
      id="enterprise-model"
      className="w-full pt-28 pb-36 bg-[#0B1520] bg-gradient-to-b from-white/5 to-white/0 border-b border-neutral-800 text-white"
    >
      <div className="max-w-[1344px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-14 lg:mb-16 flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6 lg:gap-12">
          <div className="max-w-2xl">
            {/* Eyebrow */}
            <div className="flex items-center gap-2.5 mb-3 text-emerald-300 text-xs font-mono uppercase tracking-widest font-normal">
              <div className="w-4 h-px bg-emerald-300" />
              <span>ENTERPRISE OPERATING MODEL</span>
            </div>

            {/* Heading */}
            <h2 className="text-4xl sm:text-5xl font-bold text-white tracking-tight leading-[52px]">
              Separate who writes, reviews,
              <br />
              <span className="font-['Instrument_Serif'] italic font-normal text-white block mt-1">
                publishes and decides.
              </span>
            </h2>
          </div>

          <div className="lg:max-w-md self-start lg:pt-8">
            <p className="text-gray-400 text-base sm:text-lg font-normal leading-7">
              Policy authorship, review, publication, approval, exception
              <br className="hidden sm:inline" />
              authority, and audit access remain strictly partitioned to
              <br className="hidden sm:inline" />
              prevent governance drift.
            </p>
          </div>
        </div>

        {/* Side-by-Side: Photo on Left (5 cols) + 3 Cards on Right (7 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-5 items-stretch">
          {/* Photo on the Left (5 cols) */}
          <div className="lg:col-span-5 relative min-h-[320px] h-80 rounded-[20px] overflow-hidden bg-stone-300 shadow-xl">
            <Image
              src="/images/policy-engine/Enterprise governance.png"
              alt="Enterprise procurement & risk management team"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 42vw"
            />
            <div className="absolute left-3 bottom-3 bg-white/90 backdrop-blur-xs px-2 pt-[3px] pb-1 rounded-md shadow-sm">
              <span className="text-gray-800 text-xs font-mono leading-4">
                Photograph · Enterprise procurement &amp; risk management team
              </span>
            </div>
          </div>

          {/* 3 Pillar Cards on the Right (7 cols) */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-3">
            {modelCards.map((card) => (
              <div
                key={card.title}
                className="p-5 bg-gray-900 rounded-2xl border border-slate-800 flex flex-col justify-between shadow-lg h-80"
              >
                <div className="space-y-3">
                  <div className="flex items-center gap-2.5">
                    {card.icon}
                    <h3 className="text-white text-base font-semibold leading-6">
                      {card.title}
                    </h3>
                  </div>
                  <p className="text-gray-400 text-sm font-normal leading-5">
                    {card.desc}
                  </p>
                </div>

                <div className="text-emerald-200 text-xs font-mono leading-4">
                  {card.tag}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PolicyEngineEnterpriseModel;
