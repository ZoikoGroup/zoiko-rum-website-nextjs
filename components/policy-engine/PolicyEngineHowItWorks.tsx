import React from 'react';
import Image from 'next/image';

const steps = [
  { num: '1', name: 'Scope', desc: 'Define target categories & regions' },
  { num: '2', name: 'Conditions', desc: 'Assert verified facts & attributes' },
  { num: '3', name: 'Outcome', desc: 'Pass, stop, or require action' },
  { num: '4', name: 'Authority', desc: 'Designate governed approvers' },
  { num: '5', name: 'Exceptions', desc: 'Permitted waiver pathways' },
  { num: '6', name: 'Evidence', desc: 'Immutable audit trail recorded' },
];

export const PolicyEngineHowItWorks: React.FC = () => {
  return (
    <section id="how-it-works" className="py-20 sm:py-24 bg-white border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header: Heading on left, Description on right */}
        <div className="mb-14 lg:mb-16 flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6 lg:gap-12">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 mb-3 text-[#0B6E69] text-xs font-mono tracking-widest uppercase font-semibold">
              <span className="w-4 h-0.5 bg-[#0B6E69]" />
              HOW A POLICY WORKS
            </div>
            <h2 className="text-4xl sm:text-5xl lg:text-[54px] font-bold text-gray-900 tracking-tight leading-[1.08]">
              Six parts,{' '}
              <span className="font-['Instrument_Serif'] italic font-normal text-gray-900">
                always in the same order.
              </span>
            </h2>
          </div>

          <div className="lg:max-w-md self-start lg:pt-8">
            <p className="text-gray-600 text-sm sm:text-base font-normal leading-relaxed">
              Scope &rarr; Conditions &rarr; Outcome &rarr; Authority &rarr; Exceptions &rarr; Evidence. Deterministic, transparent, and auditable from end to end.
            </p>
          </div>
        </div>

        {/* 6 Sequential Steps Ribbon */}
        <div className="relative mb-16 sm:mb-20">
          {/* Dashed connecting line behind the squircle boxes */}
          <div className="hidden lg:block absolute top-[41px] left-[8%] right-[8%] border-t border-dashed border-stone-300 z-0" />

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 sm:gap-8 relative z-10">
            {steps.map((step) => (
              <div key={step.num} className="flex flex-col items-center text-center group">
                <div className="w-20 h-20 sm:w-[82px] sm:h-[82px] rounded-2xl sm:rounded-[22px] bg-[#0B6E69] text-white flex items-center justify-center shadow-lg shadow-teal-900/15 mb-3.5 transition-transform duration-200 group-hover:scale-105">
                  <span className="font-['Instrument_Serif'] italic font-normal text-3xl sm:text-4xl text-white select-none leading-none">
                    {step.num}
                  </span>
                </div>
                <div className="text-gray-900 font-bold text-base mb-1 tracking-tight">
                  {step.name}
                </div>
                <p className="text-gray-500 text-xs sm:text-[13px] leading-relaxed max-w-[130px] sm:max-w-[140px]">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Scope Deep Dive Card: Photo on LEFT (38%), 3-column Attributes on RIGHT (62%) */}
        <div className="bg-white rounded-[28px] border border-[#E5E5E0] overflow-hidden shadow-sm flex flex-col lg:flex-row items-stretch">
          {/* Photo on the Left */}
          <div className="w-full lg:w-[38%] relative min-h-[380px] lg:min-h-[440px] bg-stone-200">
            <Image
              src="/images/policy-engine/Procurement lead and compliance.png"
              alt="Institutional governance alignment"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 38vw"
              priority
            />
            <div className="absolute left-3.5 bottom-3.5 bg-white/95 backdrop-blur-xs px-3 py-1.5 rounded-md shadow-xs border border-white/60">
              <span className="text-gray-800 text-xs font-mono leading-none">
                Photograph &middot; Institutional governance alignment
              </span>
            </div>
          </div>

          {/* Content on the Right */}
          <div className="w-full lg:w-[62%] p-8 sm:p-10 lg:p-12 flex flex-col justify-center">
            <h3 className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-gray-900 tracking-tight mb-8 sm:mb-10">
              1. Scope Definition
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
              <div className="pt-4 sm:pt-5 border-t border-[#E5E5E0]">
                <div className="text-stone-400 text-[11px] font-mono uppercase tracking-wider font-semibold mb-2">
                  THE QUESTION
                </div>
                <p className="text-stone-800 text-sm sm:text-[14px] leading-relaxed">
                  Where and when does this engagement policy apply?
                </p>
              </div>

              <div className="pt-4 sm:pt-5 border-t border-[#E5E5E0]">
                <div className="text-stone-400 text-[11px] font-mono uppercase tracking-wider font-semibold mb-2">
                  IN THE PRODUCT
                </div>
                <p className="text-stone-800 text-sm sm:text-[14px] leading-relaxed">
                  Dynamic organizational filters, business units, spend bands, and jurisdiction mappings.
                </p>
              </div>

              <div className="pt-4 sm:pt-5 border-t border-[#E5E5E0]">
                <div className="text-stone-400 text-[11px] font-mono uppercase tracking-wider font-semibold mb-2">
                  THE OUTCOME
                </div>
                <p className="text-stone-800 text-sm sm:text-[14px] leading-relaxed">
                  Unambiguous applicability: only relevant engagements trigger compliance checkpoints.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PolicyEngineHowItWorks;
