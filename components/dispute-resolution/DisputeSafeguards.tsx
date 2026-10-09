import React from 'react';
import Image from 'next/image';
import { Check } from 'lucide-react';
import { SectionHeader } from '@/components/shared/SectionHeader';

const safeguards = [
  { title: 'Symmetric case definition', body: 'Both parties see the same disputed object, version and process label.' },
  { title: 'No accusatory defaults', body: '“Issue,” “response,” “evidence,” “outcome” — never “offender” or “guilty.”' },
  { title: 'Reasoned actions', body: 'Requests, holds, deadlines and outcomes carry a readable basis.' },
  { title: 'Notice and participation', body: 'Each party sees whether action is required, and when — not only by email.' },
  { title: 'Access control', body: 'Evidence is visible only to authorized participants.' },
  { title: 'Record integrity', body: 'Corrections create traceable amendments, not silent deletion.' },
  { title: 'No outcome guarantee', body: 'No promise of success, refund, payment or dispute elimination.' },
];

const PortraitCard: React.FC<{ tag: string; line: string; src: string; alt: string }> = ({ tag, line, src, alt }) => (
  <div className="relative min-h-[340px] sm:min-h-[420px] lg:min-h-full rounded-3xl overflow-hidden bg-stone-300 flex flex-col justify-end">
    <Image src={src} alt={alt} fill className="object-cover" sizes="(max-width: 1024px) 100vw, 30vw" />
    <div className="absolute inset-0 bg-linear-to-t from-[#10161C]/85 via-[#10161C]/10 to-transparent" />
    <div className="relative p-5 sm:p-6">
      <div className="text-white/80 text-[11px] font-mono uppercase tracking-wider mb-1.5">{tag}</div>
      <div className="text-white text-xl font-medium">{line}</div>
    </div>
  </div>
);

export const DisputeSafeguards: React.FC = () => {
  return (
    <section id="safeguards" className="bg-white border-y border-[#E6E1D8] py-16 sm:py-24 lg:py-28">
      <div className="max-w-[1344px] mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Buyer & professional safeguards"
          title="Procedural balance,"
          accent="for both sides."
        />

        <div className="mt-10 sm:mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4">
          <div className="lg:col-span-4">
            <PortraitCard
              tag="Buyer"
              line="Same case. Same object."
              src="/images/dispute-resolution/buyer-reviewing-case.webp"
              alt="A buyer reviewing a case on her laptop"
            />
          </div>

          <div className="md:col-span-2 lg:col-span-4 md:order-last lg:order-none p-5 sm:p-6 bg-white rounded-3xl outline outline-1 outline-offset-[-1px] outline-[#E6E1D8]">
            <div className="text-center text-[#0B6E69] text-[11px] font-mono uppercase tracking-wider mb-2">
              Shared safeguards
            </div>
            <ul className="divide-y divide-[#E6E1D8]">
              {safeguards.map((s) => (
                <li key={s.title} className="py-3.5 flex items-start gap-3">
                  <Check className="w-4 h-4 text-[#0B6E69] shrink-0 mt-0.5" />
                  <div>
                    <div className="text-[#0F151B] text-sm font-medium">{s.title}</div>
                    <div className="text-[#5A6169] text-sm leading-5">{s.body}</div>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <PortraitCard
              tag="Professional"
              line="Same process. Same record."
              src="/images/dispute-resolution/professional-responding-case.webp"
              alt="A professional responding to a case"
            />
          </div>
        </div>

        {/* Responsible AI */}
        <div className="mt-4 p-6 bg-[#E2EFEC] rounded-3xl outline outline-1 outline-offset-[-1px] outline-[#A8D5CC] grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
          <div className="md:col-span-4">
            <div className="flex items-center gap-2.5 text-[#0B6E69] mb-1.5">
              <span className="w-4 h-px bg-[#0B6E69]" />
              <span className="text-xs font-mono uppercase tracking-widest">Responsible AI</span>
            </div>
            <div className="text-[#0F3B38] text-lg sm:text-xl font-semibold">AI can organize. People decide.</div>
          </div>
          <p className="md:col-span-8 text-[#0F3B38] text-sm sm:text-base leading-6">
            AI may help summarize or organize permitted information. Consequential dispute outcomes
            remain subject to defined human or policy authority and appropriate oversight.
          </p>
        </div>
      </div>
    </section>
  );
};

export default DisputeSafeguards;
