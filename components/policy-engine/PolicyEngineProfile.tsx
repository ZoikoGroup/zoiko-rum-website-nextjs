import React from 'react';

export const PolicyEngineProfile: React.FC = () => {
  return (
    <section id="profile" className="py-20 sm:py-24 bg-white border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Row: Heading on left, Description on right */}
        <div className="mb-14 flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
          <div className="max-w-2xl">
            {/* Tag */}
            <div className="flex items-center gap-2 mb-4 text-[#0B6E69] text-xs font-mono tracking-widest uppercase font-semibold">
              <span className="w-4 h-0.5 bg-[#0B6E69]" />
              POLICY PROFILE
            </div>

            {/* Heading */}
            <h2 className="text-4xl sm:text-5xl lg:text-[54px] font-bold text-gray-900 tracking-tight leading-[1.08]">
              One profile. Clear requirements.
              <br />
              <span className="font-['Instrument_Serif'] italic font-normal text-gray-900 block mt-1">
                An explained outcome.
              </span>
            </h2>
          </div>

          {/* Right Description */}
          <div className="lg:max-w-md self-start lg:pt-8">
            <p className="text-gray-600 text-base sm:text-lg font-normal leading-relaxed">
              A policy profile bundles engagement requirements for a defined operating context.
              Every evaluation produces clear next steps and immutable audit records.
            </p>
          </div>
        </div>

        {/* 2-Column Split: Regulated Advisory Profile Card (Left) vs Live Evaluation Trace (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Card: Regulated Advisory Profile (7 cols) */}
          <div className="lg:col-span-7 bg-white rounded-[26px] border border-[#E5E5E0] shadow-[0_20px_50px_rgba(0,0,0,0.06),0_1px_3px_rgba(0,0,0,0.03)] overflow-hidden">
            {/* Header bar */}
            <div className="px-6 sm:px-7 py-4 sm:py-5 bg-[#F8F7F4] border-b border-[#E5E5E0] flex flex-wrap justify-between items-center gap-3">
              <div>
                <h3 className="text-gray-900 text-base sm:text-lg font-bold leading-snug">
                  Regulated Advisory Profile
                </h3>
                <p className="text-gray-500 text-xs font-mono mt-0.5">
                  Owner: Procurement &amp; Enterprise Governance · v4.2
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-mono font-medium bg-[#E1F3F0] text-[#0B6E69] border border-[#BDE3DC]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#0B6E69]" />
                  Published
                </span>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-mono font-medium bg-[#0F172A] text-white">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#34D399]" />
                  Active
                </span>
              </div>
            </div>

            {/* 4-Stat Metric Row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 border-b border-[#E5E5E0] divide-x divide-[#E5E5E0] bg-white">
              <div className="px-5 py-4">
                <div className="text-[10px] font-mono uppercase tracking-wider text-gray-400 font-semibold mb-1">
                  STATUS
                </div>
                <div className="text-sm font-bold text-gray-900">Published</div>
              </div>
              <div className="px-5 py-4">
                <div className="text-[10px] font-mono uppercase tracking-wider text-gray-400 font-semibold mb-1">
                  EFFECTIVE
                </div>
                <div className="text-sm font-bold text-gray-900">Current 2026</div>
              </div>
              <div className="px-5 py-4">
                <div className="text-[10px] font-mono uppercase tracking-wider text-gray-400 font-semibold mb-1">
                  SCOPE
                </div>
                <div className="text-sm font-bold text-gray-900 leading-snug">
                  Cross-Border
                  <br />
                  Advisory
                </div>
              </div>
              <div className="px-5 py-4">
                <div className="text-[10px] font-mono uppercase tracking-wider text-gray-400 font-semibold mb-1">
                  RULES
                </div>
                <div className="text-sm font-bold text-gray-900">8 Active Rules</div>
              </div>
            </div>

            {/* Rule 1: Professional Eligibility & Standing */}
            <div className="p-6 sm:p-7 border-b border-[#E5E5E0] bg-white">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-3.5">
                  {/* Mint Icon Box */}
                  <div className="w-10 h-10 rounded-xl bg-[#E2F5EE] text-[#0B6E69] flex items-center justify-center shrink-0 mt-0.5">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.75}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-gray-900">
                      Professional Eligibility &amp; Standing
                    </h4>
                    <p className="text-xs text-gray-500 mt-0.5">
                      Identity state, primary credentials, jurisdiction license
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-mono font-medium bg-[#E1F3F0] text-[#0B6E69] border border-[#BDE3DC] shrink-0">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#0B6E69]" />
                  Enforced
                </span>
              </div>

              {/* Bullets */}
              <ul className="pl-13 sm:pl-14 pt-3 space-y-2">
                <li className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-700 leading-relaxed">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#0B6E69] shrink-0 mt-1.5" />
                  <span>Verify identity via multi-factor government and registry checks</span>
                </li>
                <li className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-700 leading-relaxed">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#0B6E69] shrink-0 mt-1.5" />
                  <span>Validate practicing certificate with national professional regulator</span>
                </li>
                <li className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-700 leading-relaxed">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#0B6E69] shrink-0 mt-1.5" />
                  <span>Confirm license validity in client operating territory</span>
                </li>
              </ul>
            </div>

            {/* Rule 2: Commercial Authority & Delegation */}
            <div className="p-6 sm:p-7 bg-white">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-3.5">
                  {/* Mint Icon Box */}
                  <div className="w-10 h-10 rounded-xl bg-[#E2F5EE] text-[#0B6E69] flex items-center justify-center shrink-0 mt-0.5">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.75}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-gray-900">
                      Commercial Authority &amp; Delegation
                    </h4>
                    <p className="text-xs text-gray-500 mt-0.5">
                      Spend thresholds, dual sign-off triggers
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-mono font-medium bg-[#FDF3E7] text-[#9A6014] border border-[#F5DCBE] shrink-0">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D97706]" />
                  Approval Required
                </span>
              </div>

              {/* Bullets */}
              <ul className="pl-13 sm:pl-14 pt-3 space-y-2">
                <li className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-700 leading-relaxed">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#0B6E69] shrink-0 mt-1.5" />
                  <span>Contracts over $100k require VP Finance and General Counsel sign-off</span>
                </li>
                <li className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-700 leading-relaxed">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#0B6E69] shrink-0 mt-1.5" />
                  <span>Out-of-cycle scope amendments require re-validation</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Right Card: Live Evaluation Trace (5 cols) */}
          <div className="lg:col-span-5 flex flex-col">
            {/* Tag above card */}
            <div className="flex items-center gap-2 mb-3 text-[#0B6E69] text-xs font-mono tracking-widest uppercase font-semibold">
              <span className="w-4 h-0.5 bg-[#0B6E69]" />
              LIVE EVALUATION TRACE
            </div>

            {/* Dark Card Container */}
            <div className="bg-[#0B1520] rounded-[24px] border border-[#1E293B] p-6 sm:p-7 text-white shadow-xl flex flex-col justify-between">
              {/* 3 Step Items with Cyan Ring */}
              <div className="space-y-6 mb-8">
                {/* Step 1 */}
                <div className="flex items-start gap-3.5">
                  <div className="w-4 h-4 rounded-full border-2 border-[#14B8A6] shrink-0 mt-0.5" />
                  <div className="flex-1">
                    <div className="text-[10px] font-mono text-gray-400 uppercase tracking-wider font-semibold">
                      CONTEXT SNAPSHOT
                    </div>
                    <div className="text-sm text-gray-100 font-normal mt-0.5 leading-snug">
                      Senior Advisory Services · UK &amp; US Jurisdiction · Deal Size: $150,000
                    </div>
                  </div>
                </div>

                {/* Step 2 */}
                <div className="flex items-start gap-3.5">
                  <div className="w-4 h-4 rounded-full border-2 border-[#14B8A6] shrink-0 mt-0.5" />
                  <div className="flex-1">
                    <div className="text-[10px] font-mono text-gray-400 uppercase tracking-wider font-semibold">
                      MATCHED RULES
                    </div>
                    <div className="text-sm text-gray-100 font-normal mt-0.5 leading-snug">
                      Identity ✓ · Regulatory Standing ✓ · Over-$100k Spend Threshold Triggered ✓
                    </div>
                  </div>
                </div>

                {/* Step 3 */}
                <div className="flex items-start gap-3.5">
                  <div className="w-4 h-4 rounded-full border-2 border-[#14B8A6] shrink-0 mt-0.5" />
                  <div className="flex-1">
                    <div className="text-[10px] font-mono text-gray-400 uppercase tracking-wider font-semibold">
                      NEXT ACTION REQUIRED
                    </div>
                    <div className="text-sm text-gray-100 font-normal mt-0.5 leading-snug">
                      Auto-routed to Approval Workflows for dual sign-off by Finance VP and Legal Counsel.
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Evaluation Result Box */}
              <div className="bg-[#111C26] rounded-xl p-4 sm:p-5 flex items-center justify-between gap-4 border border-[#1E293B]">
                <div>
                  <div className="text-white text-base sm:text-lg font-bold leading-tight">
                    Eligible — Dual Approval
                    <br />
                    Required
                  </div>
                </div>
                <div className="bg-[#FDF3E7] text-[#9A6014] rounded-md px-3 py-1.5 text-xs font-mono font-medium flex items-center gap-2 shrink-0 border border-[#F5DCBE]">
                  <span className="w-2 h-2 rounded-full bg-[#D97706]" />
                  <span>Pending Sign-off</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PolicyEngineProfile;
