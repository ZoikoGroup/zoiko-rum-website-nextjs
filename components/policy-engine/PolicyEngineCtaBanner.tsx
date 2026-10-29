import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

export const PolicyEngineCtaBanner: React.FC = () => {
  return (
    <section className="py-20 sm:py-24 bg-white">
      <div className="max-w-[1344px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-start items-center gap-7">
        {/* Main CTA Card */}
        <div className="w-full bg-neutral-900 rounded-3xl overflow-hidden flex flex-col lg:flex-row items-stretch shadow-2xl">
          {/* Left Text & Navigation (lg:w-1/2) */}
          <div className="lg:w-1/2 p-8 sm:p-12 lg:p-14 flex flex-col justify-between gap-8">
            <div className="space-y-4">
              {/* Eyebrow */}
              <div className="flex items-center gap-2.5 text-teal-800 text-xs font-mono uppercase tracking-widest font-normal">
                <div className="w-4 h-px bg-teal-800" />
                <span>GET STARTED</span>
              </div>

              {/* Heading */}
              <h2 className="text-4xl sm:text-5xl font-bold text-white tracking-tight leading-[52px]">
                Put your engagement
                <br />
                rules{' '}
                <span className="font-['Instrument_Serif'] italic font-normal text-white">
                  to work.
                </span>
              </h2>

              {/* Description */}
              <p className="text-gray-400 text-base sm:text-lg font-normal leading-7 max-w-lg">
                See how policy profiles, explainable decisions, and governed
                <br className="hidden sm:inline" />
                exceptions streamline enterprise services procurement.
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/request-demo"
                className="min-h-11 px-5 bg-white hover:bg-stone-100 rounded-[10px] inline-flex justify-center items-center text-gray-900 text-base font-semibold transition-colors shadow-sm"
              >
                Request Enterprise Demo
              </Link>
              <Link
                href="/request-demo"
                className="min-h-11 px-5 rounded-[10px] border border-gray-700 hover:bg-neutral-800 inline-flex justify-center items-center text-white text-base font-semibold transition-colors"
              >
                Talk to Sales
              </Link>
            </div>

            {/* 3 Audience Cards */}
            <div className="pt-2 border-t border-slate-800/80">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <Link
                  href="/enterprises"
                  className="p-4 bg-gray-900 rounded-2xl border border-slate-800 hover:border-slate-700 transition-colors flex flex-col justify-start items-start gap-1 group"
                >
                  <div className="text-emerald-300 text-xs font-mono uppercase tracking-wide leading-4">
                    ENTERPRISE
                  </div>
                  <div className="text-white text-base font-semibold leading-6 group-hover:text-emerald-300 transition-colors">
                    Procurement
                    <br />
                    Pack →
                  </div>
                </Link>

                <Link
                  href="/clients"
                  className="p-4 bg-gray-900 rounded-2xl border border-slate-800 hover:border-slate-700 transition-colors flex flex-col justify-start items-start gap-1 group"
                >
                  <div className="text-emerald-300 text-xs font-mono uppercase tracking-wide leading-4">
                    BUYERS
                  </div>
                  <div className="text-white text-base font-semibold leading-6 group-hover:text-emerald-300 transition-colors">
                    Find
                    <br />
                    Professionals →
                  </div>
                </Link>

                <Link
                  href="/become-a-professional"
                  className="p-4 bg-gray-900 rounded-2xl border border-slate-800 hover:border-slate-700 transition-colors flex flex-col justify-start items-start gap-1 group"
                >
                  <div className="text-emerald-300 text-xs font-mono uppercase tracking-wide leading-4">
                    PROFESSIONALS
                  </div>
                  <div className="text-white text-base font-semibold leading-6 group-hover:text-emerald-300 transition-colors">
                    Join Network →
                  </div>
                </Link>
              </div>
            </div>
          </div>

          {/* Right Image (lg:w-1/2) */}
          <div className="lg:w-1/2 relative min-h-[460px] bg-stone-300">
            <Image
              src="/images/policy-engine/Enterprise governance.png"
              alt="Executive leadership alignment"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="absolute left-3 bottom-3 bg-white/90 backdrop-blur-xs px-2 pt-[3px] pb-1 rounded-md shadow-sm">
              <span className="text-gray-800 text-xs font-mono leading-4">
                Photograph · Executive leadership alignment
              </span>
            </div>
          </div>
        </div>

        {/* Legal Disclaimer */}
        <div className="max-w-[734px] text-center">
          <p className="text-gray-600 text-sm font-normal leading-5">
            A policy match does not by itself establish legal compliance or universal professional eligibility. ZoikoRum provides
            <br className="hidden sm:inline" />
            marketplace and engagement infrastructure; supported controls vary by organization, service type and jurisdiction.
          </p>
        </div>
      </div>
    </section>
  );
};

export default PolicyEngineCtaBanner;
