import React from 'react';
import Image from 'next/image';

const rows = [
  {
    behavior: 'Identity State',
    allowed: (
      <>
        Require approved KYC/KYB state
        <br />
        prior to engagement
      </>
    ),
    forbidden: 'Fabricate unverified assertions',
  },
  {
    behavior: 'Credential Checks',
    allowed: (
      <>
        Verify regulatory standing via
        <br />
        official issuing boards
      </>
    ),
    forbidden: (
      <>
        Allow self-certified claims
        <br />
        without documentation
      </>
    ),
  },
  {
    behavior: 'Jurisdiction Rules',
    allowed: (
      <>
        Check explicit geographic
        <br />
        practice licensing
      </>
    ),
    forbidden: (
      <>
        Assume universal cross-border
        <br />
        reciprocity
      </>
    ),
  },
];

export const PolicyEngineEligibility: React.FC = () => {
  return (
    <section id="eligibility" className="py-20 sm:py-24 bg-[#E2DDD3] border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Heading + Table (7 cols) */}
          <div className="lg:col-span-7 flex flex-col justify-start">
            {/* Eyebrow */}
            <div className="flex items-center gap-2.5 mb-3 text-teal-800 text-xs font-mono uppercase tracking-widest font-semibold">
              <div className="w-4 h-0.5 bg-teal-800" />
              <span>ELIGIBILITY &amp; VERIFICATION</span>
            </div>

            {/* Heading */}
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 tracking-tight leading-[1.08] mb-10">
              Policy applies requirements.
              <br />
              <span className="font-['Instrument_Serif'] italic font-normal text-gray-900 block mt-1">
                Trust defines “verified.”
              </span>
            </h2>

            {/* Table */}
            <div className="border-t border-stone-300">
              {/* Header */}
              <div className="pt-2 pb-2.5 border-b border-stone-300 flex items-start gap-4 text-xs font-mono uppercase tracking-wide text-zinc-500">
                <div className="w-36 sm:w-44 shrink-0">POLICY BEHAVIOR</div>
                <div className="flex-1">ALLOWED</div>
                <div className="flex-1">FORBIDDEN</div>
              </div>

              {/* Rows */}
              {rows.map((row) => (
                <div
                  key={row.behavior}
                  className="py-4 border-b border-stone-300 flex flex-col sm:flex-row sm:items-start gap-4"
                >
                  <div className="w-36 sm:w-44 shrink-0 text-sm font-semibold text-gray-900">
                    {row.behavior}
                  </div>
                  <div className="flex-1 flex items-start gap-2">
                    <svg
                      className="w-4 h-4 text-teal-800 shrink-0 mt-0.5"
                      viewBox="0 0 16 16"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M13.25 4.75L6 12 2.75 8.75" />
                    </svg>
                    <div className="text-sm text-gray-800 leading-5">
                      {row.allowed}
                    </div>
                  </div>
                  <div className="flex-1 flex items-start gap-2">
                    <svg
                      className="w-4 h-4 text-orange-800 shrink-0 mt-0.5"
                      viewBox="0 0 16 16"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M12 4L4 12M4 4l8 8" />
                    </svg>
                    <div className="text-sm text-gray-600 leading-5">
                      {row.forbidden}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Description + Phone Mockup (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-start lg:pt-8">
            <p className="text-gray-600 text-base sm:text-lg font-normal leading-relaxed mb-8">
              Trust &amp; Verification stays authoritative for identity, credentials,
              <br className="hidden sm:inline" />
              eligibility evidence and professional standing.
            </p>

            {/* Phone Mockup matching exact snippet */}
            <div className="flex justify-center lg:justify-start">
              <div className="w-80 max-w-[340px] p-3 relative bg-gray-900 rounded-[40px] shadow-[0px_40px_70px_-30px_rgba(15,21,27,0.50)] flex flex-col">
                <div className="bg-white rounded-[30px] px-4 pt-6 pb-6 flex flex-col gap-3.5">
                  {/* Phone Speaker Notch */}
                  <div className="flex justify-center">
                    <div className="w-20 h-1.5 bg-stone-200 rounded-[3px]" />
                  </div>

                  {/* Title */}
                  <div className="text-gray-900 text-base font-bold leading-7">
                    Engagement Status
                  </div>

                  {/* Image container */}
                  <div className="relative h-36 bg-stone-300 rounded-2xl overflow-hidden">
                    <Image
                      src="/images/policy-engine/Team aligning.png"
                      alt="Credentials verification"
                      fill
                      className="object-cover"
                      sizes="300px"
                    />
                    <div className="absolute left-3 bottom-2.5 bg-white/90 backdrop-blur-xs px-2 py-0.5 rounded-md shadow-sm">
                      <span className="text-gray-800 text-xs font-mono leading-none">
                        Credentials verification
                      </span>
                    </div>
                  </div>

                  {/* License card */}
                  <div className="p-3.5 bg-stone-100 rounded-xl border border-stone-300 flex flex-col gap-1">
                    <div className="text-gray-900 text-base font-bold leading-6">
                      Regulatory License Verified
                    </div>
                    <div className="text-gray-600 text-xs leading-5">
                      Verified by Solicitors Regulation
                      <br />
                      Authority &amp; Bar Council. Coverage
                      <br />
                      current through 2027.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PolicyEngineEligibility;
