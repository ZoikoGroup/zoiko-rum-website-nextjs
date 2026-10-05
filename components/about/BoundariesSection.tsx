"use client";

import React from "react";
import { Check, X } from "lucide-react";

interface BoundaryRow {
  is: string;
  isNot: string;
}

const boundaryRows: BoundaryRow[] = [
  {
    is: "A global marketplace for professional services.",
    isNot: "A generic job board or casual gig marketplace.",
  },
  {
    is: "A platform for discovering and engaging vetted professionals.",
    isNot: "A guarantee that every professional is suitable for every engagement.",
  },
  {
    is: "Professional engagement infrastructure connecting trust, contracts, controls and records.",
    isNot: "The professional adviser delivering the underlying legal, accounting, tax, investment, medical or other regulated service.",
  },
  {
    is: "A governed environment for important professional engagements.",
    isNot: "A substitute for a buyer’s own legal, regulatory, procurement or professional judgment.",
  },
  {
    is: "A platform designed to make trust signals clearer and engagement evidence stronger.",
    isNot: "A promise that disputes, fraud or professional failure can never occur.",
  },
];

export default function BoundariesSection() {
  return (
    <section className="relative w-full bg-white py-20 lg:py-28 border-t border-b border-zinc-300 text-gray-900">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-0">
        
        {/* Section Header */}
        <div className="mb-14">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-5 h-0.5 bg-teal-700 rounded-full" />
            <span className="text-emerald-800 text-base font-semibold tracking-wide">
              Clear boundaries
            </span>
          </div>
          <h2 className="text-gray-900 text-3xl sm:text-4xl lg:text-[48px] font-bold leading-[1.15] lg:leading-[53px] tracking-tight">
            Clear boundaries: What Zoikorum is — and what it is not.
          </h2>
        </div>

        {/* Comparison Table */}
        <div className="rounded-3xl border border-zinc-300 outline outline-1 outline-offset-[-1px] outline-zinc-300 overflow-hidden shadow-sm bg-white">
          
          {/* Header row */}
          <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-zinc-300 bg-stone-50 border-b border-zinc-300">
            <div className="p-6 flex items-center gap-3">
              <div className="size-6 rounded-full bg-teal-100 flex items-center justify-center text-teal-800">
                <Check className="w-4 h-4 stroke-[2.5]" />
              </div>
              <h3 className="text-teal-900 text-base font-bold leading-7">
                Zoikorum is
              </h3>
            </div>
            <div className="p-6 flex items-center gap-3">
              <div className="size-6 rounded-full bg-amber-100 flex items-center justify-center text-amber-900">
                <X className="w-4 h-4 stroke-[2.5]" />
              </div>
              <h3 className="text-yellow-900 text-base font-bold leading-7">
                Zoikorum is not
              </h3>
            </div>
          </div>

          {/* Data rows */}
          <div className="divide-y divide-zinc-300">
            {boundaryRows.map((row, idx) => (
              <div 
                key={idx} 
                className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-zinc-300 hover:bg-stone-50/50 transition-colors"
              >
                {/* Zoikorum is */}
                <div className="p-6 flex items-start gap-4">
                  <div className="size-4 flex items-center justify-center text-teal-700 flex-shrink-0 mt-1">
                    <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                  </div>
                  <p className="text-gray-900 text-base font-normal leading-6">
                    {row.is}
                  </p>
                </div>

                {/* Zoikorum is not */}
                <div className="p-6 flex items-start gap-4">
                  <div className="size-4 flex items-center justify-center text-yellow-700 flex-shrink-0 mt-1">
                    <X className="w-3.5 h-3.5 stroke-[2.5]" />
                  </div>
                  <p className="text-gray-900 text-base font-normal leading-6">
                    {row.isNot}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
