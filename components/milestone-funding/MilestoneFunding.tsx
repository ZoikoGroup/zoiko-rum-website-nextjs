'use client';

import React from 'react';

const MILESTONES = [
  {
    id: "M1",
    title: "M1 · Discovery · v2",
    amount: "5,000.00 EXA",
    badge: "Funding confirmed",
    badgeStyle: "bg-white text-[#0B6657] border border-emerald-100",
    detail: "Source: provider · confirmed [timestamp]",
    next: "Next: No action",
    image: "/images/fund/1.png",
    alt: "Three people cheering with money falling in a city plaza",
    active: false,
    pin: "bg-[#0B6657] text-white border-[#0B6657]",
  },
  {
    id: "M2",
    title: "M2 · Build · v1",
    amount: "12,000.00 EXA",
    badge: "Processing",
    badgeStyle: "bg-[#FEF3C7] text-[#92400E]",
    detail: "Awaiting source confirmation · [timestamp]",
    next: "Next: Wait — no resubmit",
    image: "/images/fund/2.png",
    alt: "Engineer reviewing code on monitors",
    active: true,
    pin: "bg-white text-[#0B6657] border-[#0B6657]",
  },
  {
    id: "M3",
    title: "M3 · Handover · v1",
    amount: "3,000.00 EXA",
    badge: "Setup required",
    badgeStyle: "bg-white text-gray-700 border border-gray-200",
    detail: "Approval pending · Budget owner",
    next: "Next: Open approval",
    image: "/images/fund/3.png",
    alt: "Handshake over an architectural model",
    active: false,
    pin: "bg-white text-gray-400 border-gray-300",
  },
] as const;

const CHIPS = [
  "Milestone-bound context",
  "Explicit amount/currency",
  "Source-confirmed state",
  "Durable evidence",
] as const;

export default function MilestoneFunding() {
  return (
    <section className="relative w-full overflow-hidden bg-[#F7F5F0] font-sans text-[#0E2430] py-16 lg:py-24">
      
      {/* Background Decorative Circles */}
      <div
        className="pointer-events-none absolute left-1/2 top-[-100px] hidden h-[850px] w-[850px] -translate-x-1/2 rounded-full border border-gray-300/40 lg:block"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute left-1/2 top-[-40px] hidden h-[600px] w-[600px] -translate-x-1/2 rounded-full border border-dashed border-gray-300/60 lg:block"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-6 md:px-12 lg:px-20">
        
        {/* Header Block */}
        <div className="mx-auto flex max-w-[800px] flex-col items-center text-center">
          <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-[#0B6657] font-semibold">
            <span className="block h-[2px] w-6 bg-[#0B6657]" />
            Payment protection · Milestone funding
          </p>

          <h1 className="mt-6 text-3xl sm:text-5xl lg:text-[62px] font-bold leading-[1.1] tracking-tight text-[#0E2430]">
            Confirm funding against
            <br />
            <span className="text-[#0B6657]">the milestone it supports.</span>
          </h1>

          <p className="mt-6 max-w-[720px] text-base lg:text-lg leading-relaxed text-gray-600">
            Where milestone funding is supported, ZoikoRum connects the current
            milestone, amount, currency, authority, fee context and
            source-backed funding state — so buyers can see what they are
            funding and professionals can see what funding state is currently
            confirmed.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <button className="inline-flex items-center gap-2 rounded-xl bg-[#0B6657] hover:bg-[#095246] px-6 py-3.5 text-sm font-semibold text-white transition-colors shadow-sm">
              <span>Post a Requirement</span>
              <span>→</span>
            </button>
            <button className="inline-flex items-center rounded-xl border border-gray-300/80 bg-white hover:bg-gray-50 px-6 py-3.5 text-sm font-semibold text-[#0E2430] transition-colors shadow-sm">
              Explore Enterprise
            </button>
            <button className="inline-flex items-center gap-1.5 px-3 py-3.5 text-sm font-semibold text-[#0E2430] hover:text-[#0B6657] transition-colors">
              <span>How Payment Protection Works</span>
              <span className="text-[#0B6657]">→</span>
            </button>
          </div>
        </div>

        {/* Stepped Timeline & Milestone Cards Container */}
        <div className="relative mt-20">
          
          {/* Stepped Horizontal Line Segment Overlay */}
          <div className="absolute top-[28px] left-[15%] right-[15%] hidden lg:block z-0 pointer-events-none">
            {/* Base Gray Line */}
            <div className="w-full h-[2px] bg-gray-300/80" />
            {/* Active Green Line Progress */}
            <div className="absolute top-0 left-0 w-[50%] h-[2px] bg-[#0B6657]" />
            {/* Progress Node Point */}
            <div className="absolute top-1/2 left-[50%] -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-[#0B6657]" />
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start relative z-10">
            
            {/* Card 1 (M1) */}
            <div className="relative flex flex-col pt-6">
              {/* Pin M1 */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 z-20 w-11 h-11 rounded-full bg-[#0B6657] text-white flex items-center justify-center text-xs font-mono font-bold shadow-sm">
                M1
              </div>

              <div className="bg-white rounded-3xl p-4 border border-gray-200/80 shadow-sm mt-5">
                <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden mb-5">
                  <img
                    src={MILESTONES[0].image}
                    alt={MILESTONES[0].alt}
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute left-3 top-3 px-3 py-1 rounded-full text-xs font-semibold bg-white text-[#0B6657] border border-emerald-100 shadow-sm">
                    {MILESTONES[0].badge}
                  </span>
                </div>

                <div className="px-2 pb-3">
                  <h3 className="text-lg font-bold text-[#0E2430]">
                    {MILESTONES[0].title}
                  </h3>
                  <div className="flex items-baseline space-x-2 mt-1">
                    <span className="font-mono text-sm font-bold text-[#0E2430]">
                      {MILESTONES[0].amount}
                    </span>
                    <span className="text-[11px] text-gray-400">
                      illustrative
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 mt-2">
                    {MILESTONES[0].detail}
                  </p>
                  <p className="text-xs font-bold text-[#0B6657] mt-3">
                    {MILESTONES[0].next}
                  </p>
                </div>
              </div>
            </div>

            {/* Card 2 (M2) - Active & Stepped Lower */}
            <div className="relative flex flex-col pt-12 lg:pt-16">
              {/* Pin M2 */}
              <div className="absolute top-6 lg:top-10 left-1/2 -translate-x-1/2 z-20 w-11 h-11 rounded-full bg-white text-[#0B6657] border-2 border-[#0B6657] flex items-center justify-center text-xs font-mono font-bold shadow-sm">
                M2
              </div>

              <div className="bg-white rounded-3xl overflow-hidden border-[2.5px] border-[#0B6657] shadow-xl mt-5">
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <img
                    src={MILESTONES[1].image}
                    alt={MILESTONES[1].alt}
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute left-4 top-4 px-3 py-1 rounded-full text-xs font-semibold bg-[#FEF3C7] text-[#92400E] shadow-sm">
                    {MILESTONES[1].badge}
                  </span>
                </div>

                <div className="p-6">
                  <h3 className="text-lg font-bold text-[#0E2430]">
                    {MILESTONES[1].title}
                  </h3>
                  <div className="flex items-baseline space-x-2 mt-1">
                    <span className="font-mono text-sm font-bold text-[#0E2430]">
                      {MILESTONES[1].amount}
                    </span>
                    <span className="text-[11px] text-gray-400">
                      illustrative
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 mt-2">
                    {MILESTONES[1].detail}
                  </p>
                  <p className="text-xs font-bold text-[#0B6657] mt-3">
                    {MILESTONES[1].next}
                  </p>
                </div>
              </div>
            </div>

            {/* Card 3 (M3) */}
            <div className="relative flex flex-col pt-6">
              {/* Pin M3 */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 z-20 w-11 h-11 rounded-full bg-white text-gray-400 border border-gray-300 flex items-center justify-center text-xs font-mono font-bold shadow-sm">
                M3
              </div>

              <div className="bg-white rounded-3xl overflow-hidden border border-gray-200/80 shadow-sm mt-5">
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <img
                    src={MILESTONES[2].image}
                    alt={MILESTONES[2].alt}
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute left-4 top-4 px-3 py-1 rounded-full text-xs font-semibold bg-white/90 backdrop-blur-xs text-gray-700 border border-gray-200 shadow-sm">
                    {MILESTONES[2].badge}
                  </span>
                </div>

                <div className="p-6">
                  <h3 className="text-lg font-bold text-[#0E2430]">
                    {MILESTONES[2].title}
                  </h3>
                  <div className="flex items-baseline space-x-2 mt-1">
                    <span className="font-mono text-sm font-bold text-[#0E2430]">
                      {MILESTONES[2].amount}
                    </span>
                    <span className="text-[11px] text-gray-400">
                      illustrative
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 mt-2">
                    {MILESTONES[2].detail}
                  </p>
                  <p className="text-xs font-bold text-[#0B6657] mt-3">
                    {MILESTONES[2].next}
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Synthetic Example Callout */}
        <div className="mx-auto mt-14 max-w-[960px] rounded-2xl border border-gray-200/80 bg-white p-5 sm:p-6 shadow-sm flex flex-col sm:flex-row items-start gap-4">
          <span className="shrink-0 rounded-md border border-amber-200/80 bg-[#FEF3C7] px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#92400E]">
            Synthetic example
          </span>
          <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
            <strong className="text-[#0E2430] font-bold">
              M2 · Build · v1 — Processing.
            </strong>{" "}
            An operation exists and the provider flow returned, but the source
            has not confirmed yet. A redirect “success” is never treated as
            funded, and duplicate submission is blocked.
          </p>
        </div>

        {/* Chips List */}
        <ul className="mt-8 flex flex-wrap items-center justify-center gap-3">
          {CHIPS.map((chip) => (
            <li
              key={chip}
              className="inline-flex items-center gap-2 rounded-full border border-gray-200/80 bg-white px-4 py-2 text-xs font-medium text-[#0E2430] shadow-2xs"
            >
              <span
                className="h-2 w-2 rounded-full bg-[#0B6657]"
                aria-hidden="true"
              />
              {chip}
            </li>
          ))}
        </ul>

        {/* Disclaimer Footer */}
        <p className="mx-auto mt-6 max-w-[700px] text-center text-xs text-gray-500 leading-relaxed">
          Funding methods, provider role, fees, timing and availability vary by
          market/program and engagement configuration.
        </p>

      </div>
    </section>
  );
}