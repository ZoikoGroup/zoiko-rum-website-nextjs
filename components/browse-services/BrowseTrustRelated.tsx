import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import { SectionHeader } from '@/components/shared/SectionHeader';
import { relatedServices, type Service } from './data';

const trustPoints = [
  'A service can be discoverable while individual eligibility varies.',
  'Identity, credential, eligibility, insurance and history are never collapsed into one score.',
  'Reviews and delivery history complement — never replace — verification.',
  'Regulated services carry a note: eligibility may depend on location and service type.',
];

// Service-specific thumbnails from the design; other services fall back to their family photo.
const thumbs: Record<string, string> = {
  'Corporate strategy': 'related-corporate-strategy',
  Software: 'related-software',
  'FP&A': 'related-fpa',
  Accounting: 'related-accounting',
  'Audit support': 'related-audit-support',
  Transactions: 'related-transactions',
};

const serviceThumb = (name: string, fallback: string) =>
  thumbs[name] ? `/images/browse-services/${thumbs[name]}.webp` : fallback;

interface BrowseTrustRelatedProps {
  service: Service;
  onPreview: (name: string) => void;
}

export const BrowseTrustRelated: React.FC<BrowseTrustRelatedProps> = ({ service, onPreview }) => {
  return (
    <section className="bg-[#F6F5F2] py-16 sm:py-24 lg:py-28">
      <div className="max-w-[1344px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Trust & eligibility */}
        <div id="trust" className="scroll-mt-40 bg-[#10161C] rounded-3xl sm:rounded-[32px] overflow-hidden grid grid-cols-1 md:grid-cols-12">
          <div className="relative h-56 md:h-auto md:col-span-5 bg-stone-700">
            <Image src="/images/browse-services/trust-typing.webp" alt="A professional typing at a laptop beside a second monitor" fill className="object-cover" sizes="(max-width: 768px) 100vw, 42vw" />
          </div>
          <div className="md:col-span-7 p-6 sm:p-10">
            <div className="flex items-center gap-2.5 mb-4 text-[#9ED3C8]">
              <span className="w-4 h-px bg-[#9ED3C8]" />
              <span className="text-xs font-mono uppercase tracking-widest">Trust &amp; eligibility</span>
            </div>
            <h2 className="text-white text-[28px] sm:text-4xl font-semibold tracking-tight">
              Trust should be <span className="text-[#9ED3C8]">specific.</span>
            </h2>
            <p className="mt-3 text-white/80 text-sm sm:text-base leading-6">
              Verification and eligibility are shown at the professional or firm level. A service listing does not
              guarantee professional suitability or availability.
            </p>
            <ul className="mt-4 space-y-2">
              {trustPoints.map((t) => (
                <li key={t} className="flex items-start gap-2.5 text-white/85 text-sm leading-5">
                  <Check className="w-4 h-4 text-[#9ED3C8] shrink-0 mt-0.5" />
                  {t}
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
              {['Verification Standards', 'Trust Framework'].map((l) => (
                <Link key={l} href="/security-compliance" className="inline-flex items-center gap-1.5 text-white text-sm font-medium hover:text-[#9ED3C8]">
                  {l} <ArrowRight className="w-4 h-4 text-[#9ED3C8]" />
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Related services */}
        <div id="related" className="scroll-mt-40 mt-16 sm:mt-24">
          <SectionHeader
            eyebrow="Related services"
            title="Adjacent to"
            accent={`${service.name}.`}
            aside="Related does not mean better, required or bundled."
          />
          <div className="mt-8 sm:mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {relatedServices(service).map(({ service: r, relation }) => (
              <button
                key={r.name}
                type="button"
                onClick={() => onPreview(r.name)}
                className="p-2.5 pr-4 bg-white rounded-2xl outline outline-1 outline-offset-[-1px] outline-[#E6E1D8] hover:outline-[#0B6E69] flex items-center gap-4 text-left transition-colors"
              >
                <span className="relative size-16 rounded-xl overflow-hidden bg-stone-300 shrink-0">
                  <Image src={serviceThumb(r.name, r.family.image)} alt="" fill className="object-cover" sizes="64px" />
                </span>
                <span className="min-w-0">
                  <span className="block text-[#0F151B] text-base font-medium">{r.name}</span>
                  <span className="block text-[#5A6169] text-xs">{r.family.name}</span>
                  <span className="block mt-1 text-[#0B6E69] text-[10px] font-mono uppercase tracking-wider">{relation}</span>
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default BrowseTrustRelated;
