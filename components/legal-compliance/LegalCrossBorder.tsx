import React from 'react';
import Image from 'next/image';
import { Check } from 'lucide-react';

const points = [
  'Licensing, standing, privacy, tax, contracting and payment rules can differ materially.',
  'Service geography is shown separately from professional location/work mode.',
  'Unknown, stale or unsupported availability is never implied.',
  'Global marketplace language never implies legal equivalence across markets.',
];

export const LegalCrossBorder: React.FC = () => {
  return (
    <section id="cross-border" className="bg-[#F6F5F2] pt-16 sm:pt-24">
      <div className="max-w-[1344px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl sm:rounded-[32px] overflow-hidden bg-[#10161C]">
          <Image
            src="/images/legal-compliance/office-cross-border.webp"
            alt="An office serving cross-border work"
            fill
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-[#10161C]/80 md:bg-transparent md:bg-linear-to-r md:from-[#10161C]/90 md:via-[#10161C]/70 md:to-[#10161C]/40" />

          <div className="relative p-6 sm:p-10 lg:p-14 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <div className="flex items-center gap-2.5 mb-5 text-[#9ED3C8]">
                <span className="w-4 h-px bg-[#9ED3C8]" />
                <span className="text-xs font-mono uppercase tracking-widest">Cross-border &amp; regulated services</span>
              </div>
              <h2 className="text-white text-[32px] sm:text-4xl lg:text-5xl font-semibold tracking-tight leading-[1.08]">
                Expertise crosses borders. <span className="text-[#9ED3C8]">Rules don&rsquo;t automatically follow.</span>
              </h2>
            </div>
            <ul className="flex flex-col gap-2.5">
              {points.map((p) => (
                <li
                  key={p}
                  className="px-4 py-3 bg-white/[0.06] backdrop-blur-md rounded-xl outline outline-1 outline-offset-[-1px] outline-white/15 flex items-start gap-3 text-white/90 text-sm leading-6"
                >
                  <Check className="w-4 h-4 text-[#9ED3C8] shrink-0 mt-1" />
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LegalCrossBorder;
