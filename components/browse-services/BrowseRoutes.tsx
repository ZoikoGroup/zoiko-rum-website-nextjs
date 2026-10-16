import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { SectionHeader } from '@/components/shared/SectionHeader';

const routes = [
  { signal: 'Shared team sourcing or repeat capacity', link: 'For Teams', href: '/teams', img: 'route-teams' },
  { signal: 'Procurement, policy, approval, portfolio or integration needs', link: 'Enterprise Access', href: '/enterprises', img: 'route-enterprise' },
  { signal: 'A single professional-service need', link: 'Stay in Browse Services', href: '#directory', img: 'route-single-need' },
  { signal: 'An unclear need', link: 'Post a Requirement', href: '#post-requirement', img: 'route-unclear-need' },
];

export const BrowseRoutes: React.FC = () => {
  return (
    <section id="teams-enterprise" className="bg-[#F6F5F2] py-16 sm:py-24 lg:py-28">
      <div className="max-w-[1344px] mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader eyebrow="For teams & enterprise" title="The right route" accent="for how you buy." />

        <div className="mt-10 sm:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {routes.map((r) => (
            <div key={r.link} className="bg-white rounded-3xl outline outline-1 outline-offset-[-1px] outline-[#E6E1D8] overflow-hidden flex flex-col">
              <div className="relative h-40 bg-stone-300">
                <Image src={`/images/browse-services/${r.img}.webp`} alt="" fill className="object-cover" sizes="(max-width: 640px) 100vw, 25vw" />
              </div>
              <div className="p-5 flex flex-col flex-1">
                <div className="text-[#6B7280] text-[11px] font-mono uppercase tracking-wider">Signal</div>
                <p className="mt-2 text-[#0F151B] text-base font-medium leading-6 flex-1">{r.signal}</p>
                <Link href={r.href} className="mt-4 inline-flex items-center gap-1.5 text-[#0B6E69] text-sm font-medium hover:underline">
                  {r.link} <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4 p-6 sm:px-8 bg-[#E2EFEC] rounded-3xl outline outline-1 outline-offset-[-1px] outline-[#A8D5CC] grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
          <div className="md:col-span-4">
            <div className="flex items-center gap-2.5 text-[#0F3B38] mb-1.5">
              <span className="w-4 h-px bg-[#0F3B38]" />
              <span className="text-xs font-mono uppercase tracking-widest">Responsible AI</span>
            </div>
            <div className="text-[#0F3B38] text-xl font-semibold">You stay in control.</div>
          </div>
          <p className="md:col-span-8 text-[#0F3B38] text-sm sm:text-base leading-6">
            AI may help interpret a need, suggest relevant service areas and summarize differences. The visitor remains in
            control of the service or professional they choose, and consequential decisions remain subject to appropriate
            human or policy authority.
          </p>
        </div>
      </div>
    </section>
  );
};

export default BrowseRoutes;
