import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Check } from 'lucide-react';

export interface CtaLink {
  tag: string;
  label: string;
  href: string;
}

interface CtaBannerProps {
  eyebrow: string;
  /** Plain lead-in before the accent, e.g. "Engage with" */
  title: string;
  /** Accent lines shown in light teal; each entry renders on its own line */
  accentLines: string[];
  body: string;
  links: CtaLink[];
  image: { src: string; alt: string };
  /** Optional check-marked promise pills shown under the card */
  promises?: string[];
  disclaimer: string;
}

export const CtaBanner: React.FC<CtaBannerProps> = ({
  eyebrow,
  title,
  accentLines,
  body,
  links,
  image,
  promises,
  disclaimer,
}) => {
  return (
    <section className="py-20 sm:py-24 bg-[#F6F5F2]">
      <div className="max-w-[1344px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center gap-6">
        {/* Photo-backed CTA card */}
        <div className="relative w-full sm:min-h-[520px] rounded-3xl sm:rounded-[32px] overflow-hidden bg-[#0F151B]">
          <Image src={image.src} alt={image.alt} fill className="object-cover" sizes="100vw" />
          <div className="absolute inset-0 bg-[#0F151B]/80 md:bg-transparent md:bg-linear-to-r md:from-[#0F151B]/90 md:via-[#0F151B]/65 md:to-[#0F151B]/20" />

          <div className="relative p-6 sm:p-14 lg:pt-32 max-w-[700px]">
            <div className="flex items-center gap-2.5 mb-5 text-gray-300">
              <span className="w-4 h-px bg-gray-300" />
              <span className="text-xs font-mono uppercase tracking-widest">{eyebrow}</span>
            </div>
            <h2 className="text-[32px] sm:text-5xl font-semibold text-white tracking-tight leading-[1.08] mb-5">
              {title}{' '}
              {accentLines.map((line, idx) => (
                <React.Fragment key={line}>
                  {idx > 0 && <br />}
                  <span className="text-[#9ED3C8]">{line}</span>
                </React.Fragment>
              ))}
            </h2>
            <p className="text-gray-200 text-base sm:text-lg leading-7 mb-8">{body}</p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {links.map((l) => (
                <Link
                  key={l.label}
                  href={l.href}
                  className="p-4 bg-white/[0.06] hover:bg-white/[0.12] backdrop-blur-sm rounded-2xl outline outline-1 outline-offset-[-1px] outline-white/20 flex flex-col gap-1 group transition-colors"
                >
                  <span className="text-gray-300 text-[11px] font-mono uppercase tracking-wide">{l.tag}</span>
                  <span className="text-white text-base font-medium group-hover:text-[#9ED3C8] transition-colors">
                    {l.label} →
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {promises && promises.length > 0 && (
          <div className="flex flex-wrap justify-center gap-2">
            {promises.map((p) => (
              <span
                key={p}
                className="px-4 py-2 bg-white rounded-full outline outline-1 outline-offset-[-1px] outline-[#E6E1D8] text-[#0F151B] text-sm inline-flex items-center gap-2"
              >
                <Check className="w-4 h-4 text-[#0B6E69]" />
                {p}
              </span>
            ))}
          </div>
        )}

        <p className="max-w-[740px] text-center text-[#5A6169] text-sm leading-6">{disclaimer}</p>
      </div>
    </section>
  );
};

export default CtaBanner;
