import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import type { Service } from './data';

const profiles = [
  { name: 'Example advisor', kind: 'Independent professional', checks: ['Identity verified', 'Credential current'], image: '/images/browse-services/professional-advisor.webp' },
  { name: 'Example specialist firm', kind: 'Firm · multi-market', checks: ['Identity verified', 'Firm registration verified'], image: '/images/browse-services/professional-firm.webp' },
  { name: 'Example consultant', kind: 'Independent professional', checks: ['Identity verified', 'Eligibility shown per market'], image: '/images/browse-services/professional-consultant-hands.webp' },
];

export const BrowseProfessionals: React.FC<{ service: Service }> = ({ service }) => {
  const siblings = service.family.services.filter((s) => s !== service.name);
  // Each example profile lists the selected service plus two neighbours from the same family.
  const tagsFor = (idx: number) => [service.name, siblings[idx % siblings.length], siblings[(idx + 1) % siblings.length]];

  return (
    <section id="professionals" className="bg-white border-y border-[#E6E1D8] py-16 sm:py-24 lg:py-28">
      <div className="max-w-[1344px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        <div className="lg:col-span-4">
          <div className="flex items-center gap-2.5 mb-5 text-[#0B6E69]">
            <span className="w-4 h-px bg-[#0B6E69]" />
            <span className="text-xs font-mono uppercase tracking-widest">Professionals &amp; firms</span>
          </div>
          <h2 className="text-[#0F151B] text-[32px] sm:text-4xl lg:text-5xl font-semibold tracking-tight leading-[1.08]">
            Find professionals <span className="text-[#0B6E69]">for {service.name}.</span>
          </h2>
          <p className="mt-4 text-[#5A6169] text-base leading-7">
            Review relevant live professionals and firms, then inspect profile-specific verification, experience,
            availability and commercial information.
          </p>
          <Link
            href="/find-professionals"
            className="mt-6 min-h-11 px-5 bg-[#0F151B] hover:bg-[#1E2730] text-white text-base font-medium rounded-[10px] inline-flex items-center transition-colors"
          >
            View all professionals for this service
          </Link>
          <span className="mt-3 block w-fit px-1.5 py-0.5 bg-[#FBEFDC] rounded-[5px] outline outline-1 outline-offset-[-1px] outline-[#F0D2A6] text-[#7A4A12] text-[10px] font-mono uppercase tracking-wide">
            Example profiles · production shows live inventory only
          </span>
        </div>

        <div className="lg:col-span-8 flex gap-4 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-2 md:grid md:grid-cols-3 md:overflow-visible">
          {profiles.map((p, idx) => (
            <div
              key={p.name}
              className="snap-start shrink-0 w-[80%] sm:w-[48%] md:w-auto bg-white rounded-3xl outline outline-1 outline-offset-[-1px] outline-[#E6E1D8] overflow-hidden flex flex-col"
            >
              <div className="relative h-48 bg-stone-300">
                <Image src={p.image} alt="" fill className="object-cover" sizes="(max-width: 768px) 80vw, 25vw" />
              </div>
              <div className="p-5 flex flex-col flex-1">
                <h3 className="text-[#0F151B] text-base font-semibold">{p.name}</h3>
                <p className="mt-1 text-[#5A6169] text-sm">{p.kind}</p>
                <ul className="mt-3 space-y-1">
                  {p.checks.map((c) => (
                    <li key={c} className="flex items-center gap-2 text-[#2B333B] text-sm">
                      <Check className="w-4 h-4 text-[#0B6E69] shrink-0" />
                      {c}
                    </li>
                  ))}
                </ul>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {tagsFor(idx).map((t) => (
                    <span key={t} className="px-2.5 py-0.5 rounded-lg outline outline-1 outline-offset-[-1px] outline-[#D9D2C5] text-[#0F151B] text-xs leading-5">
                      {t}
                    </span>
                  ))}
                </div>
                <p className="mt-3 text-[#5A6169] text-sm flex-1">Commercial: Contact for quote</p>
                <Link href="/find-professionals" className="mt-4 inline-flex items-center gap-1.5 text-[#0B6E69] text-sm font-medium hover:underline">
                  View Profile <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BrowseProfessionals;
