'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import type { Service } from './data';

const cases = [
  ['Can’t find a service', 'Describe the need; routed to relevant paths.'],
  ['Multidisciplinary need', 'Post a requirement instead of one forced label.'],
  ['No live professionals', 'Service context preserved; inventory may vary.'],
  ['Governed program', 'Enterprise Access offered alongside.'],
];

export const BrowseDescribe: React.FC<{ service: Service }> = ({ service }) => {
  const [need, setNeed] = useState('');

  return (
    <section id="post-requirement" className="bg-white border-y border-[#E6E1D8] py-16 sm:py-24 lg:py-28">
      <div className="max-w-[1344px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-6 items-start">
        <div className="relative min-h-80 lg:min-h-[440px] rounded-3xl sm:rounded-[32px] overflow-hidden bg-stone-300 flex items-end">
          <Image src="/images/browse-services/describe-need.webp" alt="A buyer describing a need on a laptop" fill className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw" />
          <div className="absolute inset-0 bg-linear-to-t from-[#10161C]/80 via-[#10161C]/10 to-transparent" />
          <p className="relative p-6 text-white text-xl sm:text-2xl font-medium leading-snug">
            &ldquo;Not seeing the right fit? Describe what you need.&rdquo;
          </p>
        </div>

        <div>
          <div className="flex items-center gap-2.5 mb-4 text-[#0B6E69]">
            <span className="w-4 h-px bg-[#0B6E69]" />
            <span className="text-xs font-mono uppercase tracking-widest">Can&rsquo;t find the right service?</span>
          </div>
          <h2 className="text-[#0F151B] text-[32px] sm:text-4xl lg:text-5xl font-semibold tracking-tight leading-[1.08]">
            Describe it, <span className="text-[#0B6E69]">we&rsquo;ll route it.</span>
          </h2>
          <p className="mt-3 text-[#5A6169] text-base leading-6">
            Use Post a Requirement rather than forcing a weak category match. ZoikoRum can route the requirement to
            relevant marketplace paths.
          </p>

          <label htmlFor="browse-need" className="mt-5 block text-[#0F151B] text-sm font-medium">
            What do you need? <span className="text-[#5A6169] text-xs font-normal">high-level only</span>
          </label>
          <textarea
            id="browse-need"
            value={need}
            onChange={(e) => setNeed(e.target.value)}
            rows={4}
            placeholder="e.g., We need help preparing a finance function for a fundraise."
            className="mt-2 w-full px-4 py-3 bg-white rounded-xl outline outline-1 outline-offset-[-1px] outline-[#D9D2C5] focus:outline-2 focus:outline-[#0B6E69] text-sm text-[#0F151B] placeholder:text-[#6B7280] resize-none"
          />
          <p className="mt-1.5 text-[#5A6169] text-xs">Service context: {service.name} (kept with your requirement)</p>

          <div className="mt-4 flex flex-wrap gap-2.5">
            <Link
              href="/post-a-requirement"
              className="min-h-11 px-5 bg-[#0F151B] hover:bg-[#1E2730] text-white text-base font-medium rounded-[10px] inline-flex items-center transition-colors"
            >
              Post a Requirement
            </Link>
            <Link
              href="/enterprises"
              className="min-h-11 px-5 bg-white hover:bg-stone-50 text-[#0F151B] text-base font-medium rounded-[10px] outline outline-1 outline-offset-[-1px] outline-[#D9D2C5] inline-flex items-center transition-colors"
            >
              Enterprise Access
            </Link>
          </div>

          <dl className="mt-4 border-t border-[#D9D2C5] divide-y divide-[#E6E1D8]">
            {cases.map(([k, v]) => (
              <div key={k} className="py-3 grid grid-cols-1 sm:grid-cols-[200px_1fr] gap-1 sm:gap-4 text-sm">
                <dt className="text-[#0F151B] font-medium">{k}</dt>
                <dd className="text-[#2B333B]">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
};

export default BrowseDescribe;
