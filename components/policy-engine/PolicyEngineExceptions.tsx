import React from 'react';
import Image from 'next/image';

const criteria = [
  {
    title: 'Requester Verification',
    desc: (
      <>
        Must hold valid elevated role
        <br />
        permissions
      </>
    ),
  },
  {
    title: 'Time-Bound Expiry',
    desc: (
      <>
        Automatic re-evaluation after set
        <br />
        period
      </>
    ),
  },
  {
    title: 'Mandatory Justification',
    desc: 'Full operational rationale logged',
  },
  {
    title: 'Executive Sign-off',
    desc: (
      <>
        Requires designated executive
        <br />
        officer seal
      </>
    ),
  },
];

export const PolicyEngineExceptions: React.FC = () => {
  return (
    <section id="exceptions" className="py-24 sm:py-28 bg-white border-t border-b border-stone-300">
      <div className="max-w-[1344px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-14 lg:mb-16 flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6 lg:gap-12">
          <div className="max-w-2xl">
            {/* Eyebrow */}
            <div className="flex items-center gap-2.5 mb-3 text-teal-800 text-xs font-mono uppercase tracking-widest font-semibold">
              <div className="w-4 h-0.5 bg-teal-800" />
              <span>EXCEPTION MANAGEMENT</span>
            </div>

            {/* Heading */}
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 tracking-tight leading-[52px]">
              Exceptions are governed —
              <br />
              <span className="font-['Instrument_Serif'] italic font-normal text-gray-900 block mt-1">
                never invisible.
              </span>
            </h2>
          </div>

          <div className="lg:max-w-md self-start lg:pt-8">
            <p className="text-gray-600 text-base sm:text-lg font-normal leading-7">
              No unrecorded overrides. Every exception is permissioned,
              reasoned, scoped, and stored in the immutable engagement
              history.
            </p>
          </div>
        </div>

        {/* 2-Column Grid: Photo + 4 Verification Blocks on Left, Waiver Card on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column (6 cols) */}
          <div className="lg:col-span-6 flex flex-col gap-4">
            {/* Image */}
            <div className="relative h-64 sm:h-72 rounded-2xl overflow-hidden bg-stone-300 shadow-xs">
              <Image
                src="/images/policy-engine/Compliance and finance lead.png"
                alt="Governed exception review session"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute left-3 bottom-3 bg-white/90 backdrop-blur-xs px-2 pt-[3px] pb-1 rounded-md shadow-sm">
                <span className="text-gray-800 text-xs font-mono leading-4">
                  Photograph · Governed exception review session
                </span>
              </div>
            </div>

            {/* 4 Metadata Cards in 2x2 Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {criteria.map((item) => (
                <div
                  key={item.title}
                  className="px-3.5 py-3 bg-white rounded-xl border border-stone-300 flex flex-col gap-1"
                >
                  <div className="text-gray-900 text-sm font-semibold leading-5">
                    {item.title}
                  </div>
                  <div className="text-gray-600 text-sm font-normal leading-5">
                    {item.desc}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column (6 cols): Waiver Card */}
          <div className="lg:col-span-6 bg-white rounded-2xl border border-stone-300 p-6 sm:p-7 flex flex-col justify-start gap-4 shadow-xs">
            {/* Tag */}
            <div className="px-2 pt-[3px] pb-1 bg-orange-100/80 rounded-md border border-orange-200 inline-flex items-center gap-1.5 self-start">
              <span className="size-1.5 bg-yellow-800 rounded-full" />
              <span className="text-yellow-800 text-xs font-mono leading-4 tracking-tight font-medium">
                Pending Exception Request
              </span>
            </div>

            {/* Title */}
            <h3 className="text-gray-900 text-xl font-semibold leading-8">
              Waiver Request · Accelerated Kickoff
            </h3>

            {/* Description */}
            <p className="text-gray-600 text-sm sm:text-base font-normal leading-6">
              Requesting interim project commencement while secondary professional indemnity certificate
              renewal completes processing with provider.
            </p>

            {/* Inset Box: Authority Route & Scope */}
            <div className="px-3.5 py-3 bg-stone-100 rounded-xl border border-stone-300 flex flex-col gap-1">
              <div className="text-gray-900 text-sm font-bold leading-5">
                Authority Route:{' '}
                <span className="font-normal text-gray-800">
                  General Counsel &amp; Head of Enterprise Risk
                </span>
              </div>
              <div className="text-gray-900 text-sm font-bold leading-5">
                Scope:{' '}
                <span className="font-normal text-gray-800">
                  Restricted to preliminary discovery phase (Milestone 1 only)
                </span>
              </div>
            </div>

            {/* Status Pills */}
            <div className="pt-2 flex flex-wrap items-center gap-2">
              <div className="px-3 py-1.5 bg-slate-200 rounded-md border border-slate-300 inline-flex items-center gap-2">
                <span className="size-1.5 bg-teal-800 rounded-full" />
                <span className="text-teal-800 text-xs font-mono leading-4 tracking-tight font-medium">
                  Approved with Conditions
                </span>
              </div>
              <div className="px-3 py-1.5 bg-gray-900 rounded-md border border-gray-900 inline-flex items-center gap-2">
                <span className="size-1.5 bg-emerald-300 rounded-full" />
                <span className="text-white text-xs font-mono leading-4 tracking-tight font-medium">
                  Logged to Audit Trail
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PolicyEngineExceptions;
