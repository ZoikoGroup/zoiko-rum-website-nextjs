import React from 'react';

export const PolicyEngineAuthority: React.FC = () => {
  return (
    <section id="authority" className="py-20 sm:py-24 bg-[#E2DDD3] border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header: Heading on left, Description on right */}
        <div className="mb-14 lg:mb-16 flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6 lg:gap-12">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2.5 mb-3 text-teal-800 text-xs font-mono uppercase tracking-widest font-semibold">
              <div className="w-4 h-0.5 bg-teal-800" />
              <span>AUTHORITY &amp; APPROVALS</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 tracking-tight leading-[1.08]">
              Policy decides an approval is
              <br />
              needed.{' '}
              <span className="font-['Instrument_Serif'] italic font-normal text-gray-900">
                Workflows route it.
              </span>
            </h2>
          </div>

          <div className="lg:max-w-md self-start lg:pt-8">
            <p className="text-gray-600 text-base sm:text-lg font-normal leading-relaxed">
              A clean handoff prevents confusion: Policy Engine declares
              <br className="hidden sm:inline" />
              requirement triggers, while Approval Workflows manages
              <br className="hidden sm:inline" />
              human delegation and execution.
            </p>
          </div>
        </div>

        {/* Two-Box Split with Center Link */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 relative items-stretch">
          {/* Box 1: Policy Engine Owns (White) */}
          <div className="relative p-7 sm:p-8 bg-white rounded-[20px] border border-stone-300 shadow-xs flex flex-col justify-start gap-3">
            <div className="text-teal-800 text-xs font-mono uppercase tracking-wider font-semibold">
              POLICY ENGINE OWNS
            </div>
            <h3 className="text-gray-900 text-xl font-semibold leading-tight">
              Rule Triggers &amp; Conditions
            </h3>
            <p className="text-gray-800 text-base font-normal leading-relaxed">
              Identifies that a transaction crosses $100,000, involves proprietary intellectual property transfer, or touches cross-border data jurisdictions.
            </p>

            {/* Horizontal Arrow Node on Right Edge (— → —) */}
            <div className="hidden lg:flex absolute -right-4 top-1/2 -translate-y-1/2 z-20 items-center">
              <div className="w-3 h-0.5 bg-teal-800" />
              <div className="w-6 h-6 rounded-full bg-stone-100 border border-stone-300 flex items-center justify-center text-teal-800 text-xs shadow-xs">
                <svg className="w-3 h-3 text-teal-800" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </div>
              <div className="w-3 h-0.5 bg-teal-800" />
            </div>
          </div>

          {/* Box 2: Approval Workflows Owns (Dark neutral-900) */}
          <div className="p-7 sm:p-8 bg-neutral-900 rounded-[20px] shadow-lg flex flex-col justify-start gap-3">
            <div className="text-emerald-300 text-xs font-mono uppercase tracking-wider font-semibold">
              APPROVAL WORKFLOWS OWNS
            </div>
            <h3 className="text-white text-xl font-semibold leading-tight">
              Multi-Party Routing &amp; Sign-off
            </h3>
            <p className="text-zinc-200 text-base font-normal leading-relaxed">
              Sequences approver notifications, verifies delegator authority, tracks sign-off timeouts, and records tamper-proof cryptographic audit seals.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PolicyEngineAuthority;
